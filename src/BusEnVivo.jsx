// src/BusEnVivo.jsx
// Dos modos:
//  - "Parada": buscador por línea y calle/parada + minutos de llegada y posición GPS de los autobuses.
//  - "Mapa de línea": todos los autobuses de una línea (o de la red) moviéndose en el mapa.
// Requiere: npm i leaflet · Edge Functions `bus-arrivals` y `bus-positions` desplegadas · src/data/redBus.json
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { supabase } from './supabase'; // si exportas por defecto: import supabase from './supabase'
import red from './data/redBus.json';

const ROJO = '#E30613';
const CENTRO = [40.9701, -5.6635];
const REFRESCO_MS = 15000; // llegadas de una parada
const REFRESCO_POS_MS = 6000; // posiciones de la red
const CLAVE_LINEA = 'bus_en_vivo_linea';
const CLAVE_RECIENTES = 'bus_en_vivo_recientes';
const MAX_RESULTADOS = 10;
const MAX_RECIENTES = 4;

// Mapa de fondo. Con clave gratuita de CARTO (VITE_CARTO_KEY en .env) se ve como Google Maps
// (Voyager de día, Dark de noche). Sin clave se usa el mapa estándar de OpenStreetMap.
const CARTO_KEY = import.meta.env.VITE_CARTO_KEY || '';
const urlMapa = (oscuro) =>
  CARTO_KEY
    ? `https://basemaps.cartocdn.com/rastertiles/${oscuro ? 'dark_all' : 'voyager'}/{z}/{x}/{y}{r}.png?key=${CARTO_KEY}`
    : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const ATRIBUCION = CARTO_KEY ? '© OpenStreetMap contributors © CARTO' : '© OpenStreetMap contributors';

// ---------- Catálogo (se construye una sola vez) ----------
const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const porLineaNumerica = (a, b) => a.localeCompare(b, 'es', { numeric: true });

const PARADAS = Object.entries(red.paradas).map(([ref, p]) => ({
  ref,
  n: p.n || `Parada ${ref}`,
  nn: norm(p.n),
  lat: p.lat,
  lon: p.lon,
  l: p.l || [],
}));
const POR_REF = new Map(PARADAS.map((p) => [p.ref, p]));
const LINEAS = Object.keys(red.lineas).sort(porLineaNumerica);

function buscarParadas(texto, linea) {
  const t = norm(texto).trim();
  if (!t) return [];
  const tokens = t.split(/\s+/).filter(Boolean);
  return PARADAS.filter(
    (p) => (!linea || p.l.includes(linea)) && tokens.every((k) => p.nn.includes(k) || p.ref === k),
  )
    .sort(
      (a, b) =>
        (b.ref === t) - (a.ref === t) ||
        b.nn.startsWith(t) - a.nn.startsWith(t) ||
        a.n.localeCompare(b.n, 'es'),
    )
    .slice(0, MAX_RESULTADOS);
}

// ---------- Utilidades de almacenamiento y formato ----------
function leer(clave, defecto = '') {
  try { return localStorage.getItem(clave) ?? defecto; } catch { return defecto; }
}
function guardar(clave, valor) {
  try { localStorage.setItem(clave, valor); } catch { /* sin almacenamiento */ }
}
function leerRecientes() {
  try {
    const r = JSON.parse(leer(CLAVE_RECIENTES, '[]'));
    return Array.isArray(r) ? r.filter((ref) => POR_REF.has(ref)).slice(0, MAX_RECIENTES) : [];
  } catch {
    return [];
  }
}

function minutosHasta(l, ahora) {
  const t = Date.parse(l.llegada);
  return Number.isFinite(t) ? Math.round((t - ahora) / 60000) : l.minutos;
}

function textoMinutos(l, min) {
  if (min == null) return '—';
  if (min <= 1 && l.distanciaM != null && l.distanciaM < 200) return 'Llegando';
  if (min <= 0) return 'Ahora';
  return `${min} min`;
}

function textoRetraso(s) {
  if (s == null) return '';
  const m = Math.round(s / 60);
  if (m === 0) return 'En hora';
  return m > 0 ? `${m} min de retraso` : `${-m} min adelantado`;
}

function textoDistancia(m) {
  if (m == null) return '';
  return m >= 1000 ? `${(m / 1000).toFixed(1).replace('.', ',')} km` : `${Math.round(m)} m`;
}

const textoBus = (b) =>
  `Línea ${b.linea} · coche ${b.vehiculo}` + (b.velocidadKmh != null ? ` · ${Math.round(b.velocidadKmh)} km/h` : '');

// Contenido de globos construido con textContent (nunca HTML de la fuente)
function nodoTexto(texto) {
  const el = document.createElement('div');
  el.textContent = texto;
  return el;
}

function iconoBus(linea) {
  const el = document.createElement('div');
  el.textContent = linea;
  el.style.cssText =
    `background:${ROJO};color:#fff;font:700 13px system-ui,sans-serif;min-width:34px;height:34px;` +
    'border-radius:17px;display:flex;align-items:center;justify-content:center;padding:0 6px;' +
    'border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.45);box-sizing:border-box;';
  return L.divIcon({ html: el, className: '', iconSize: [34, 34], iconAnchor: [17, 17] });
}

// Mantiene los marcadores de autobús: los mueve en su sitio en vez de recrearlos,
// así un globo abierto no se cierra con cada actualización.
function sincronizarBuses(capa, marcadores, lista) {
  const vivos = new Set();
  for (const b of lista) {
    vivos.add(b.vehiculo);
    const existente = marcadores.get(b.vehiculo);
    if (existente) {
      existente.setLatLng([b.lat, b.lon]);
      if (existente._linea !== b.linea) {
        existente.setIcon(iconoBus(b.linea));
        existente._linea = b.linea;
      }
      existente.getPopup()?.setContent(nodoTexto(textoBus(b)));
    } else {
      const nuevo = L.marker([b.lat, b.lon], { icon: iconoBus(b.linea) })
        .bindPopup(nodoTexto(textoBus(b)))
        .addTo(capa);
      nuevo._linea = b.linea;
      marcadores.set(b.vehiculo, nuevo);
    }
  }
  for (const [id, marcador] of marcadores) {
    if (!vivos.has(id)) {
      capa.removeLayer(marcador);
      marcadores.delete(id);
    }
  }
}

// ---------- Componente ----------
export default function BusEnVivo({ temaOscuro = true }) {
  const [modo, setModo] = useState('paradas'); // 'paradas' | 'mapa'
  const [texto, setTexto] = useState('');
  const [linea, setLinea] = useState(() => (LINEAS.includes(leer(CLAVE_LINEA)) ? leer(CLAVE_LINEA) : ''));
  const [parada, setParada] = useState(''); // siempre arranca sin parada: el usuario busca la que quiera
  const [recientes, setRecientes] = useState(leerRecientes);
  const [datos, setDatos] = useState(null);
  const [recibidoEn, setRecibidoEn] = useState(0);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const [pos, setPos] = useState(null);
  const [posRecibidoEn, setPosRecibidoEn] = useState(0);
  const [errorPos, setErrorPos] = useState('');
  const [ahora, setAhora] = useState(Date.now());

  const divMapaRef = useRef(null);
  const mapaRef = useRef(null);
  const tilesRef = useRef(null);
  const capaBusesRef = useRef(null);
  const capaParadaRef = useRef(null);
  const capaLineaRef = useRef(null);
  const marcadoresRef = useRef(new Map());
  const ajustarRef = useRef(true);
  const enVueloRef = useRef(false);
  const enVueloPosRef = useRef(false);
  const alElegirRef = useRef(null);

  const c = temaOscuro
    ? { fondo: '#121212', tarjeta: '#1e1e1e', texto: '#f2f2f2', sub: '#a0a0a0', borde: '#333', ambar: '#f5b942' }
    : { fondo: '#f4f4f4', tarjeta: '#ffffff', texto: '#1a1a1a', sub: '#6b6b6b', borde: '#e2e2e2', ambar: '#b26a00' };

  const meta = POR_REF.get(parada) || null;
  const coordsParada = useMemo(
    () => (meta && meta.lat != null && meta.lon != null ? [meta.lat, meta.lon] : null),
    [meta],
  );
  const resultados = useMemo(() => buscarParadas(texto, linea), [texto, linea]);
  const refNumerica = /^\d{1,5}$/.test(texto.trim()) ? texto.trim() : '';

  // ----- Datos: llegadas de una parada (vía Edge Function, nunca directo a la fuente)
  const cargar = useCallback(async () => {
    if (!parada || enVueloRef.current) return;
    enVueloRef.current = true;
    setCargando(true);
    try {
      const { data, error: err } = await supabase.functions.invoke('bus-arrivals', { body: { stop: parada } });
      if (err) {
        let msg = 'No se pudo consultar la parada';
        try { const b = await err.context.json(); if (b?.error) msg = b.error; } catch { /* sin cuerpo */ }
        setError(msg);
        return;
      }
      setError('');
      setDatos(data);
      setRecibidoEn(Date.now());
    } finally {
      enVueloRef.current = false;
      setCargando(false);
    }
  }, [parada]);

  // ----- Datos: posiciones de todos los autobuses
  const cargarPosiciones = useCallback(async () => {
    if (enVueloPosRef.current) return;
    enVueloPosRef.current = true;
    try {
      const { data, error: err } = await supabase.functions.invoke('bus-positions', { body: {} });
      if (err) {
        let msg = 'No se pudieron consultar los autobuses';
        try { const b = await err.context.json(); if (b?.error) msg = b.error; } catch { /* sin cuerpo */ }
        setErrorPos(msg);
        return;
      }
      setErrorPos('');
      setPos(data);
      setPosRecibidoEn(Date.now());
    } finally {
      enVueloPosRef.current = false;
    }
  }, []);

  // Refresco de la parada elegida (solo en modo parada y con la pantalla visible)
  useEffect(() => {
    if (modo !== 'paradas' || !parada) return undefined;
    setDatos(null);
    setError('');
    ajustarRef.current = true;
    cargar();
    const id = setInterval(() => { if (!document.hidden) cargar(); }, REFRESCO_MS);
    const alVolver = () => { if (!document.hidden) cargar(); };
    document.addEventListener('visibilitychange', alVolver);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', alVolver);
    };
  }, [modo, parada, cargar]);

  // Refresco de posiciones (solo en modo mapa)
  useEffect(() => {
    if (modo !== 'mapa') return undefined;
    ajustarRef.current = true;
    setErrorPos('');
    cargarPosiciones();
    const id = setInterval(() => { if (!document.hidden) cargarPosiciones(); }, REFRESCO_POS_MS);
    const alVolver = () => { if (!document.hidden) cargarPosiciones(); };
    document.addEventListener('visibilitychange', alVolver);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', alVolver);
    };
  }, [modo, cargarPosiciones]);

  // Reloj: los minutos y la antigüedad avanzan cada segundo sin tocar el mapa
  useEffect(() => {
    const id = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  // ----- Mapa (una sola instancia)
  useEffect(() => {
    const mapa = L.map(divMapaRef.current).setView(CENTRO, 13);
    tilesRef.current = L.tileLayer(urlMapa(temaOscuro), {
      maxZoom: CARTO_KEY ? 20 : 19,
      attribution: ATRIBUCION,
    }).addTo(mapa);
    capaLineaRef.current = L.layerGroup().addTo(mapa);
    capaParadaRef.current = L.layerGroup().addTo(mapa);
    capaBusesRef.current = L.layerGroup().addTo(mapa);
    mapaRef.current = mapa;
    const t = setTimeout(() => mapa.invalidateSize(), 250);
    const marcadores = marcadoresRef.current;
    return () => {
      clearTimeout(t);
      marcadores.clear();
      mapa.remove();
      mapaRef.current = null;
      tilesRef.current = null;
      capaBusesRef.current = null;
      capaParadaRef.current = null;
      capaLineaRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Mapa claro u oscuro según el tema de la app
  useEffect(() => {
    tilesRef.current?.setUrl(urlMapa(temaOscuro));
  }, [temaOscuro]);

  // El mapa cambia de altura entre modos
  useEffect(() => {
    const t = setTimeout(() => mapaRef.current?.invalidateSize(), 60);
    return () => clearTimeout(t);
  }, [modo]);

  // ----- Datos derivados
  // Sin depender del reloj: así los marcadores no se recrean cada segundo
  const llegadasBase = useMemo(() => {
    const todas = datos?.llegadas || [];
    return linea ? todas.filter((l) => l.linea === linea) : todas;
  }, [datos, linea]);

  const llegadas = useMemo(
    () => llegadasBase.filter((l) => (minutosHasta(l, ahora) ?? 0) >= -1),
    [llegadasBase, ahora],
  );

  const otrasLineas = useMemo(() => {
    if (!linea || llegadas.length) return [];
    return [...new Set((datos?.llegadas || []).map((l) => l.linea))];
  }, [datos, linea, llegadas]);

  // Autobuses que se dibujan según el modo (un marcador por vehículo)
  const busesFuente = useMemo(() => {
    const origen =
      modo === 'mapa' ? (pos?.buses || []).filter((b) => !linea || b.linea === linea) : llegadasBase;
    const vistos = new Set();
    const out = [];
    for (const b of origen) {
      if (b.lat == null || b.lon == null || vistos.has(b.vehiculo)) continue;
      vistos.add(b.vehiculo);
      out.push({ vehiculo: b.vehiculo, linea: b.linea, lat: b.lat, lon: b.lon, velocidadKmh: b.velocidadKmh });
    }
    return out;
  }, [modo, pos, linea, llegadasBase]);

  const listaBuses = useMemo(
    () => [...busesFuente].sort((a, b) => porLineaNumerica(a.linea, b.linea) || porLineaNumerica(a.vehiculo, b.vehiculo)),
    [busesFuente],
  );

  // ----- Capas del mapa
  // Autobuses: se mueven en su sitio, los globos abiertos se conservan
  useEffect(() => {
    const mapa = mapaRef.current;
    const capa = capaBusesRef.current;
    if (!mapa || !capa) return;
    sincronizarBuses(capa, marcadoresRef.current, busesFuente);

    const puntos = busesFuente.map((b) => [b.lat, b.lon]);
    if (modo === 'paradas' && coordsParada) puntos.push(coordsParada);
    if (puntos.length && ajustarRef.current) {
      mapa.fitBounds(L.latLngBounds(puntos).pad(0.3), { maxZoom: 16 });
      ajustarRef.current = false;
    }
  }, [busesFuente, modo, coordsParada]);

  // Parada elegida: solo cambia cuando cambia la parada
  useEffect(() => {
    const capa = capaParadaRef.current;
    if (!capa) return;
    capa.clearLayers();
    if (modo !== 'paradas' || !coordsParada || !meta) return;
    L.circleMarker(coordsParada, { radius: 9, color: '#fff', weight: 3, fillColor: '#1565c0', fillOpacity: 1 })
      .bindPopup(nodoTexto(`${meta.n} (parada ${meta.ref})`))
      .addTo(capa);
  }, [modo, coordsParada, meta]);

  // Paradas de la línea elegida (modo mapa), con botón para ver sus llegadas
  useEffect(() => {
    const capa = capaLineaRef.current;
    if (!capa) return;
    capa.clearLayers();
    if (modo !== 'mapa' || !linea) return;
    for (const p of PARADAS) {
      if (p.lat == null || p.lon == null || !p.l.includes(linea)) continue;
      const cont = document.createElement('div');
      const nombre = nodoTexto(p.n);
      nombre.style.fontWeight = '600';
      const ref = nodoTexto(`Parada ${p.ref}`);
      const boton = document.createElement('button');
      boton.type = 'button';
      boton.textContent = 'Ver llegadas';
      boton.style.cssText =
        `margin-top:6px;padding:6px 10px;border:none;border-radius:8px;background:${ROJO};color:#fff;font-weight:600;cursor:pointer;`;
      boton.addEventListener('click', () => alElegirRef.current?.(p.ref));
      cont.append(nombre, ref, boton);
      L.circleMarker([p.lat, p.lon], { radius: 5, color: ROJO, weight: 2, fillColor: '#fff', fillOpacity: 1 })
        .bindPopup(cont)
        .addTo(capa);
    }
  }, [modo, linea]);

  // ----- Acciones
  function elegirParada(ref) {
    const nuevos = [ref, ...recientes.filter((r) => r !== ref)].slice(0, MAX_RECIENTES);
    guardar(CLAVE_RECIENTES, JSON.stringify(nuevos));
    setRecientes(nuevos);
    setTexto('');
    setParada(ref);
  }
  alElegirRef.current = (ref) => {
    elegirParada(ref);
    setModo('paradas');
  };

  function quitarReciente(ref) {
    const nuevos = recientes.filter((r) => r !== ref);
    guardar(CLAVE_RECIENTES, JSON.stringify(nuevos));
    setRecientes(nuevos);
  }

  function borrarRecientes() {
    guardar(CLAVE_RECIENTES, '[]');
    setRecientes([]);
  }

  function elegirLinea(valor) {
    guardar(CLAVE_LINEA, valor);
    setLinea(valor);
    ajustarRef.current = true;
  }

  function cambiarModo(nuevo) {
    if (nuevo === modo) return;
    ajustarRef.current = true;
    setModo(nuevo);
  }

  function irAlBus(b) {
    const mapa = mapaRef.current;
    if (!mapa) return;
    divMapaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    mapa.setView([b.lat, b.lon], Math.max(mapa.getZoom(), 15));
    marcadoresRef.current.get(b.vehiculo)?.openPopup();
  }

  // ----- Textos de estado
  const edadS = datos ? Math.max(0, Math.round((datos.antiguedadS || 0) + (ahora - recibidoEn) / 1000)) : null;
  const antiguo = datos && (datos.obsoleto || edadS > 45);
  const edadPosS = pos ? Math.max(0, Math.round((pos.antiguedadS || 0) + (ahora - posRecibidoEn) / 1000)) : null;
  const antiguoPos = pos && (pos.obsoleto || edadPosS > 30);
  const primera = llegadas[0];
  const minPrimera = primera ? minutosHasta(primera, ahora) : null;
  const textoPrimera = primera ? textoMinutos(primera, minPrimera) : '';

  const estiloCampo = {
    padding: '12px 14px', borderRadius: 10, fontSize: 16,
    border: `1px solid ${c.borde}`, background: c.tarjeta, color: c.texto,
  };
  const estiloModo = (activo) => ({
    flex: 1, padding: '10px 12px', border: 'none', fontSize: 14, fontWeight: 600, cursor: 'pointer',
    background: activo ? ROJO : c.tarjeta, color: activo ? '#fff' : c.texto,
  });

  let estadoTexto = '';
  let estadoColor = c.sub;
  if (modo === 'paradas') {
    if (error) { estadoTexto = error; estadoColor = ROJO; }
    else if (!parada) estadoTexto = 'Elige una línea (opcional) y escribe la calle o la parada.';
    else if (cargando && !datos) estadoTexto = 'Consultando…';
    else if (datos && antiguo) { estadoTexto = `Dato de hace ${edadS} s: la fuente no ha respondido, puede no ser fiable.`; estadoColor = c.ambar; }
    else if (datos) estadoTexto = `Actualizado hace ${edadS} s`;
  } else if (errorPos) {
    estadoTexto = errorPos; estadoColor = ROJO;
  } else if (!pos) {
    estadoTexto = 'Consultando…';
  } else if (antiguoPos) {
    estadoTexto = `Dato de hace ${edadPosS} s: la fuente no ha respondido, puede no ser fiable.`; estadoColor = c.ambar;
  } else {
    const n = busesFuente.length;
    estadoTexto =
      n === 0
        ? linea ? `No hay autobuses de la línea ${linea} en servicio ahora mismo.` : 'No hay autobuses en servicio ahora mismo.'
        : `${n} autobús${n === 1 ? '' : 'es'}${linea ? ` de la línea ${linea}` : ' en la red'} · actualizado hace ${edadPosS} s`;
  }

  return (
    <div style={{ background: c.fondo, color: c.texto, padding: 16, fontFamily: 'system-ui, sans-serif' }}>
      {/* Modo */}
      <div style={{ display: 'flex', borderRadius: 10, overflow: 'hidden', border: `1px solid ${c.borde}`, marginBottom: 12 }}>
        <button type="button" onClick={() => cambiarModo('paradas')} style={estiloModo(modo === 'paradas')}>
          Parada
        </button>
        <button type="button" onClick={() => cambiarModo('mapa')} style={estiloModo(modo === 'mapa')}>
          Mapa de línea
        </button>
      </div>

      {/* Búsqueda */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <select
          value={linea}
          onChange={(e) => elegirLinea(e.target.value)}
          aria-label="Línea"
          style={{ ...estiloCampo, ...(modo === 'mapa' ? { flex: 1 } : { width: 118, flex: 'none' }) }}
        >
          <option value="">{modo === 'mapa' ? 'Toda la red' : 'Todas'}</option>
          {LINEAS.map((cod) => (
            <option key={cod} value={cod}>
              Línea {cod}{modo === 'mapa' && red.lineas[cod] ? ` · ${red.lineas[cod]}` : ''}
            </option>
          ))}
        </select>
        {modo === 'paradas' && (
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Calle o parada (ej. Gran Vía)"
            aria-label="Calle o nombre de parada"
            autoComplete="off"
            style={{ ...estiloCampo, flex: 1, minWidth: 0 }}
          />
        )}
      </div>

      {modo === 'paradas' && texto.trim() && (
        <div style={{ display: 'grid', gap: 6, marginBottom: 10 }}>
          {resultados.map((p) => (
            <button
              key={p.ref}
              type="button"
              onClick={() => elegirParada(p.ref)}
              style={{
                textAlign: 'left', padding: '10px 12px', borderRadius: 10, cursor: 'pointer',
                border: `1px solid ${c.borde}`, background: c.tarjeta, color: c.texto,
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 600 }}>{p.n}</div>
              <div style={{ fontSize: 12, color: c.sub }}>
                Parada {p.ref}{p.l.length ? ` · Líneas ${p.l.join(', ')}` : ''}
              </div>
            </button>
          ))}
          {refNumerica && !POR_REF.has(refNumerica) && (
            <button
              type="button"
              onClick={() => { setTexto(''); setParada(refNumerica); }}
              style={{
                textAlign: 'left', padding: '10px 12px', borderRadius: 10, cursor: 'pointer',
                border: `1px dashed ${c.borde}`, background: 'transparent', color: c.texto,
              }}
            >
              Usar la parada nº {refNumerica}
            </button>
          )}
          {resultados.length === 0 && !refNumerica && (
            <p style={{ color: c.sub, fontSize: 14, margin: 0 }}>
              No hay paradas con ese nombre{linea ? ` en la línea ${linea}` : ''}. Prueba con otra palabra de la calle.
            </p>
          )}
        </div>
      )}

      {modo === 'paradas' && !texto.trim() && recientes.length > 0 && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', marginBottom: 10 }}>
          {recientes.map((ref) => (
            <span
              key={ref}
              style={{
                display: 'inline-flex', alignItems: 'center', maxWidth: '100%', borderRadius: 16,
                border: `1px solid ${ref === parada ? ROJO : c.borde}`, background: c.tarjeta, overflow: 'hidden',
              }}
            >
              <button
                type="button"
                onClick={() => elegirParada(ref)}
                style={{
                  padding: '6px 4px 6px 10px', fontSize: 13, cursor: 'pointer', border: 'none',
                  background: 'transparent', color: c.texto, minWidth: 0,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                }}
              >
                {POR_REF.get(ref)?.n}
              </button>
              <button
                type="button"
                onClick={() => quitarReciente(ref)}
                aria-label={`Quitar ${POR_REF.get(ref)?.n || 'parada'} de recientes`}
                style={{
                  padding: '6px 10px 6px 4px', fontSize: 15, lineHeight: 1, cursor: 'pointer', border: 'none',
                  background: 'transparent', color: c.sub,
                }}
              >
                ×
              </button>
            </span>
          ))}
          <button
            type="button"
            onClick={borrarRecientes}
            style={{
              padding: '6px 8px', fontSize: 12, cursor: 'pointer', border: 'none',
              background: 'transparent', color: c.sub, textDecoration: 'underline',
            }}
          >
            Borrar todo
          </button>
        </div>
      )}

      {/* Resumen de la parada elegida */}
      {modo === 'paradas' && meta && (
        <div style={{ margin: '4px 0 10px' }}>
          <div style={{ fontSize: 14, color: c.sub }}>
            {meta.n} · parada {meta.ref}
          </div>
          {datos && primera && (
            <div style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.2 }}>
              Línea {primera.linea}:{' '}
              {textoPrimera === 'Ahora' || textoPrimera === 'Llegando'
                ? textoPrimera.toLowerCase()
                : `llega en ${minPrimera} min`}
            </div>
          )}
          {datos && !primera && (
            <div style={{ fontSize: 16, fontWeight: 600 }}>
              {linea
                ? `Sin previsión de la línea ${linea} ahora mismo${otrasLineas.length ? `. Pasan: ${otrasLineas.join(', ')}` : '.'}`
                : 'Sin autobuses con previsión ahora mismo.'}
            </div>
          )}
        </div>
      )}

      {/* Estado */}
      <div style={{ minHeight: 20, fontSize: 13, marginBottom: 8, color: estadoColor }}>{estadoTexto}</div>

      <div
        ref={divMapaRef}
        style={{
          height: modo === 'mapa' ? 400 : 280, borderRadius: 12, overflow: 'hidden',
          border: `1px solid ${c.borde}`, marginBottom: 12,
        }}
      />

      {/* Modo mapa: lista de coches (toca uno para ir a él) */}
      {modo === 'mapa' && listaBuses.length > 0 && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {listaBuses.map((b) => (
            <button
              key={b.vehiculo}
              type="button"
              onClick={() => irAlBus(b)}
              style={{
                padding: '6px 10px', borderRadius: 16, fontSize: 13, cursor: 'pointer',
                border: `1px solid ${c.borde}`, background: c.tarjeta, color: c.texto,
              }}
            >
              <b style={{ color: ROJO }}>{b.linea}</b> · coche {b.vehiculo}
              {b.velocidadKmh != null ? ` · ${Math.round(b.velocidadKmh)} km/h` : ''}
            </button>
          ))}
        </div>
      )}

      {/* Modo parada: lista de llegadas */}
      {modo === 'paradas' && (
        <div style={{ display: 'grid', gap: 8 }}>
          {llegadas.map((l, i) => (
            <div
              key={`${l.vehiculo}-${l.llegada}-${i}`}
              style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 12,
                background: c.tarjeta, border: `1px solid ${c.borde}`,
              }}
            >
              <div
                style={{
                  background: ROJO, color: '#fff', fontWeight: 700, minWidth: 40, textAlign: 'center',
                  padding: '6px 8px', borderRadius: 8, fontSize: 15,
                }}
              >
                {l.linea}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {l.sentido || l.nombreLinea}
                </div>
                <div style={{ fontSize: 12, color: c.sub }}>
                  {[textoDistancia(l.distanciaM), textoRetraso(l.retrasoS), `coche ${l.vehiculo}`]
                    .filter(Boolean)
                    .join(' · ')}
                </div>
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, whiteSpace: 'nowrap' }}>
                {textoMinutos(l, minutosHasta(l, ahora))}
              </div>
            </div>
          ))}
        </div>
      )}

      <p style={{ color: c.sub, fontSize: 11, marginTop: 14, lineHeight: 1.4 }}>
        Posición GPS publicada por Salamanca de Transportes. Se actualiza cada pocos segundos, pero puede
        retrasarse o fallar: úsala como referencia, no como dato oficial.
      </p>
    </div>
  );
}
