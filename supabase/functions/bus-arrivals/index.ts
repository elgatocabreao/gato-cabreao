// supabase/functions/bus-arrivals/index.ts
// Consulta llegadas y posición GPS de los autobuses de una parada, con caché compartida
// y un límite global de consultas a la fuente (la web de Salamanca de Transportes).
import { createClient } from "npm:@supabase/supabase-js@2";

const FUENTE = "https://salamancadetransportes.com/api/siri/arrivals";
const TTL_MS = 12_000; // una parada se vuelve a pedir a la fuente como mucho cada 12 s
const ESPERA_ENTRE_CONSULTAS_MS = 2_000; // 1 consulta cada 2 s en toda la app
const BLOQUEO_429_S = 45;
const BLOQUEO_DESAFIO_S = 300; // Cloudflare pone su página de verificación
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

// "-PT1M", "PT30S", "PT1H2M" -> segundos (con signo)
function duracionASegundos(d?: string): number | null {
  if (!d) return null;
  const m = d.match(/^(-)?P(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/);
  if (!m) return null;
  const s = Number(m[2] || 0) * 3600 + Number(m[3] || 0) * 60 + Number(m[4] || 0);
  return m[1] ? -s : s;
}

const num = (v: unknown): number | null => {
  const n = parseFloat(String(v ?? ""));
  return Number.isFinite(n) ? n : null;
};

// Normaliza las filas de la fuente y descarta la fila repetida de las cabeceras
// (mismo vehículo y misma línea en el mismo minuto = misma expedición contada dos veces).
function normalizar(filas: any[], ahoraMs: number) {
  const vistos = new Set<string>();
  const out: any[] = [];
  for (const f of filas) {
    const llegadaMs = Date.parse(f.expectedArrival);
    const minutos = Number.isFinite(llegadaMs) ? Math.round((llegadaMs - ahoraMs) / 60_000) : null;
    const clave = `${f.vehicleId}|${f.lineCode}|${minutos}`;
    if (vistos.has(clave)) continue;
    vistos.add(clave);
    out.push({
      linea: String(f.lineCode ?? ""),
      nombreLinea: f.lineName ?? "",
      sentido: f.directionName ?? "",
      vehiculo: String(f.vehicleId ?? ""),
      lat: num(f.latitude),
      lon: num(f.longitude),
      rumbo: num(f.bearing),
      velocidadKmh: num(f.speed),
      distanciaM: num(f.distance),
      llegada: f.expectedArrival ?? null,
      programada: f.aimedArrival ?? null,
      retrasoS: duracionASegundos(f.delay),
      minutos,
    });
  }
  out.sort((a, b) => Date.parse(a.llegada) - Date.parse(b.llegada));
  return out;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "Método no permitido" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const authHeader = req.headers.get("Authorization") ?? "";

  // 1) Solo usuarios con sesión y aprobados
  const userClient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: u } = await userClient.auth.getUser();
  if (!u?.user) return json({ error: "No autenticado" }, 401);
  const { data: aprobado } = await userClient.rpc("is_user_approved");
  if (aprobado !== true) return json({ error: "Cuenta no aprobada" }, 403);

  // 2) Validar parada
  let parada = "";
  try {
    parada = String((await req.json())?.stop ?? "").trim();
  } catch (_) { /* cuerpo vacío */ }
  if (!/^\d{1,5}$/.test(parada)) return json({ error: "Parada no válida" }, 400);

  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  const { data: cache } = await admin
    .from("bus_paradas_cache")
    .select("payload, fetched_at")
    .eq("parada", parada)
    .maybeSingle();

  const respuestaCache = (obsoleto: boolean, motivo?: string) => {
    const edadS = Math.round((Date.now() - Date.parse(cache!.fetched_at)) / 1000);
    return json({ ok: true, parada, obsoleto, motivo, antiguedadS: edadS, llegadas: cache!.payload });
  };

  // 3) Caché fresca: no se toca la fuente
  if (cache && Date.now() - Date.parse(cache.fetched_at) < TTL_MS) return respuestaCache(false);

  // 4) Limitador global: si no toca consultar ahora, se sirve lo último que hay
  const { data: puede } = await admin.rpc("bus_reservar_consulta", {
    p_espera_ms: ESPERA_ENTRE_CONSULTAS_MS,
  });
  if (puede !== true) {
    return cache ? respuestaCache(true, "limite") : json({ error: "Fuente ocupada, reintenta en unos segundos" }, 503);
  }

  // 5) Consulta a la fuente
  const bloquear = (segundos: number) =>
    admin
      .from("bus_fuente_estado")
      .update({ bloqueado_hasta: new Date(Date.now() + segundos * 1000).toISOString() })
      .eq("id", 1);

  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 8_000);
    const r = await fetch(`${FUENTE}?stop=${parada}`, {
      headers: { "User-Agent": UA, Accept: "application/json" },
      signal: ctrl.signal,
    });
    clearTimeout(t);

    const tipo = r.headers.get("content-type") ?? "";
    if (r.status === 429) {
      await bloquear(BLOQUEO_429_S);
      return cache ? respuestaCache(true, "fuente-limita") : json({ error: "La fuente está limitando" }, 503);
    }
    if (r.status === 403 || !tipo.includes("json")) {
      await bloquear(BLOQUEO_DESAFIO_S); // verificación de Cloudflare: no insistir
      return cache ? respuestaCache(true, "fuente-bloquea") : json({ error: "La fuente ha bloqueado la consulta" }, 503);
    }
    if (!r.ok) return cache ? respuestaCache(true, `fuente-${r.status}`) : json({ error: `Fuente: ${r.status}` }, 502);

    const cuerpo = await r.json();
    const llegadas = normalizar(Array.isArray(cuerpo?.data) ? cuerpo.data : [], Date.now());

    await admin
      .from("bus_paradas_cache")
      .upsert({ parada, payload: llegadas, fetched_at: new Date().toISOString() });

    return json({ ok: true, parada, obsoleto: false, antiguedadS: 0, llegadas });
  } catch (e) {
    console.error("bus-arrivals", e);
    return cache ? respuestaCache(true, "sin-conexion") : json({ error: "Sin conexión con la fuente" }, 502);
  }
});
