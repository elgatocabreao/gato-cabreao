#!/usr/bin/env node
// tools/generar-red-bus.mjs
// Genera src/data/redBus.json (líneas, paradas, coordenadas y líneas que pasan por cada parada)
// a partir de los dos recursos que usa la propia web de Salamanca de Transportes:
//   /api/siri/stops  -> [{ stopRef, stopName, longitude, latitude, lineRefs: [...] }]
//   /api/siri/lines  -> [{ lineRef, lineName, directions: [...] }]
//
// Uso:
//   node tools/generar-red-bus.mjs                                  descarga los dos recursos (2 peticiones, 3 s entre ellas)
//   node tools/generar-red-bus.mjs --stops stops.json --lines lines.json   usa copias guardadas, sin red

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

const BASE = 'https://salamancadetransportes.com/api/siri';
const SALIDA = 'src/data/redBus.json';
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

const args = process.argv.slice(2);
const valorDe = (flag) => {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : null;
};

function fallar(msg) {
  console.error(`\n✖ ${msg}\n`);
  process.exit(1);
}

async function obtener(nombre) {
  const archivo = valorDe(`--${nombre}`);
  if (archivo) return JSON.parse(await readFile(archivo, 'utf8'));

  const r = await fetch(`${BASE}/${nombre}`, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
  const tipo = r.headers.get('content-type') ?? '';
  if (!r.ok || !tipo.includes('json')) {
    fallar(
      `${BASE}/${nombre} respondió ${r.status} (${tipo || 'sin tipo'}). Si es un 403, es la verificación de ` +
        'Cloudflare: espera unos 5 minutos, o guarda los dos recursos con curl y usa --stops y --lines.',
    );
  }
  return r.json();
}

const orden = (a, b) => a.localeCompare(b, 'es', { numeric: true });
const numero = (v) => {
  const n = parseFloat(String(v ?? ''));
  return Number.isFinite(n) ? +n.toFixed(6) : null;
};

const stops = await obtener('stops');
const sinPausa = valorDe('--stops') && valorDe('--lines');
if (!sinPausa) await new Promise((r) => setTimeout(r, 3000)); // respeta el límite por IP de la fuente
const lines = await obtener('lines');

const listaStops = Array.isArray(stops?.data) ? stops.data : null;
const listaLines = Array.isArray(lines?.data) ? lines.data : null;
if (!listaStops) fallar('stops no trae la lista { data: [...] } que se esperaba.');
if (!listaLines) fallar('lines no trae la lista { data: [...] } que se esperaba.');

// Líneas
const lineas = {};
for (const l of listaLines) {
  if (l?.lineRef == null) continue;
  lineas[String(l.lineRef)] = String(l.lineName ?? '').trim();
}

// Paradas (lineRefs viene repetido por sentido: se quedan los códigos únicos)
const paradas = {};
let sinCoords = 0;
for (const s of listaStops) {
  if (s?.stopRef == null) continue;
  const ref = String(s.stopRef).trim();
  const lat = numero(s.latitude);
  const lon = numero(s.longitude);
  const l = [...new Set((s.lineRefs ?? []).map(String))].sort(orden);

  const previa = paradas[ref];
  paradas[ref] = {
    n: String(s.stopName ?? previa?.n ?? '').trim(),
    lat: lat ?? previa?.lat ?? null,
    lon: lon ?? previa?.lon ?? null,
    l: [...new Set([...(previa?.l ?? []), ...l])].sort(orden),
  };
  for (const cod of l) if (!(cod in lineas)) lineas[cod] = '';
}
for (const p of Object.values(paradas)) if (p.lat == null) sinCoords++;

const total = Object.keys(paradas).length;
if (total < 100) fallar(`Solo ${total} paradas: demasiado pocas para toda la red. Revisa las respuestas de la fuente.`);

const salida = {
  generado: new Date().toISOString().slice(0, 10),
  lineas: Object.fromEntries(Object.keys(lineas).sort(orden).map((k) => [k, lineas[k]])),
  paradas: Object.fromEntries(Object.keys(paradas).sort(orden).map((k) => [k, paradas[k]])),
};

await mkdir(dirname(SALIDA), { recursive: true });
await writeFile(SALIDA, JSON.stringify(salida));

console.log(`✔ ${SALIDA}: ${Object.keys(salida.lineas).length} líneas y ${total} paradas.`);
if (sinCoords) console.log(`  ${sinCoords} paradas sin coordenadas (no saldrán en el mapa).`);
