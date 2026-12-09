// supabase/functions/bus-positions/index.ts
// Posición GPS de TODOS los autobuses en una sola consulta, con caché compartida y el mismo
// limitador global que bus-arrivals (tabla bus_paradas_cache y función bus_reservar_consulta).
// No requiere cambios de SQL.
import { createClient } from "npm:@supabase/supabase-js@2";

const FUENTE = "https://salamancadetransportes.com/api/siri/positions";
const CLAVE_CACHE = "__positions__";
const TTL_MS = 5_000; // la fuente se actualiza cada ~5 s: toda la app consulta como mucho una vez cada 5 s
const ESPERA_ENTRE_CONSULTAS_MS = 2_000;
const BLOQUEO_429_S = 45;
const BLOQUEO_DESAFIO_S = 300;
const UA =
  "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });

const num = (v: unknown): number | null => {
  const n = parseFloat(String(v ?? ""));
  return Number.isFinite(n) ? n : null;
};

function normalizar(filas: any[]) {
  const vistos = new Set<string>();
  const out: any[] = [];
  for (const f of filas) {
    const id = String(f.vehicleId ?? "");
    const lat = num(f.latitude);
    const lon = num(f.longitude);
    if (!id || lat == null || lon == null || vistos.has(id)) continue;
    vistos.add(id);
    out.push({
      vehiculo: id,
      linea: String(f.lineCode ?? ""),
      nombreLinea: f.lineName ?? "",
      lat,
      lon,
      rumbo: num(f.bearing),
      velocidadKmh: num(f.speed),
    });
  }
  return out;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "Método no permitido" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;

  // 1) Solo usuarios con sesión y aprobados
  const userClient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
  });
  const { data: u } = await userClient.auth.getUser();
  if (!u?.user) return json({ error: "No autenticado" }, 401);
  const { data: aprobado } = await userClient.rpc("is_user_approved");
  if (aprobado !== true) return json({ error: "Cuenta no aprobada" }, 403);

  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  const { data: cache } = await admin
    .from("bus_paradas_cache")
    .select("payload, fetched_at")
    .eq("parada", CLAVE_CACHE)
    .maybeSingle();

  const respuestaCache = (obsoleto: boolean, motivo?: string) =>
    json({
      ok: true,
      obsoleto,
      motivo,
      antiguedadS: Math.round((Date.now() - Date.parse(cache!.fetched_at)) / 1000),
      buses: cache!.payload,
    });

  // 2) Caché fresca: no se toca la fuente
  if (cache && Date.now() - Date.parse(cache.fetched_at) < TTL_MS) return respuestaCache(false);

  // 3) Limitador global
  const { data: puede } = await admin.rpc("bus_reservar_consulta", { p_espera_ms: ESPERA_ENTRE_CONSULTAS_MS });
  if (puede !== true) {
    return cache ? respuestaCache(true, "limite") : json({ error: "Fuente ocupada, reintenta en unos segundos" }, 503);
  }

  const bloquear = (segundos: number) =>
    admin
      .from("bus_fuente_estado")
      .update({ bloqueado_hasta: new Date(Date.now() + segundos * 1000).toISOString() })
      .eq("id", 1);

  // 4) Consulta a la fuente
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 8_000);
    const r = await fetch(FUENTE, { headers: { "User-Agent": UA, Accept: "application/json" }, signal: ctrl.signal });
    clearTimeout(t);

    const tipo = r.headers.get("content-type") ?? "";
    if (r.status === 429) {
      await bloquear(BLOQUEO_429_S);
      return cache ? respuestaCache(true, "fuente-limita") : json({ error: "La fuente está limitando" }, 503);
    }
    if (r.status === 403 || !tipo.includes("json")) {
      await bloquear(BLOQUEO_DESAFIO_S);
      return cache ? respuestaCache(true, "fuente-bloquea") : json({ error: "La fuente ha bloqueado la consulta" }, 503);
    }
    if (!r.ok) return cache ? respuestaCache(true, `fuente-${r.status}`) : json({ error: `Fuente: ${r.status}` }, 502);

    const cuerpo = await r.json();
    const buses = normalizar(Array.isArray(cuerpo?.data) ? cuerpo.data : []);

    await admin
      .from("bus_paradas_cache")
      .upsert({ parada: CLAVE_CACHE, payload: buses, fetched_at: new Date().toISOString() });

    return json({ ok: true, obsoleto: false, antiguedadS: 0, buses });
  } catch (e) {
    console.error("bus-positions", e);
    return cache ? respuestaCache(true, "sin-conexion") : json({ error: "Sin conexión con la fuente" }, 502);
  }
});