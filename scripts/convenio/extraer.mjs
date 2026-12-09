// Uso: node scripts/convenio/extraer.mjs public/CONVENIO_COLECTIVO_ST_2024-2027.pdf
import fs from 'node:fs'
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs'

const ENTRADA = process.argv[2] || 'public/CONVENIO_COLECTIVO_ST_2024-2027.pdf'
const SALIDA = 'src/convenio-articulos/constants/convenioData.js'

const RE_CAP = /^CAP[ÍI]TULO\s+([IVXLC]+|\d+)\b\.?\s*[-–:.]?\s*(.*)$/i
const RE_ART = /^Art[íi]culo\s+(\d+)(?:\.?\s*(bis|ter))?\s*[.\-–:]*\s*(.*)$/i
const RE_DISP = /^Disposici[óo]n\s+(adicional|transitoria|final|derogatoria)\s*(\S+)?\s*[.\-–:]*\s*(.*)$/i

// ⬅️ NUEVO: reconoce "PRIMERA.- TEXTO", "SEGUNDA.- …", etc. (formato del PDF real)
const RE_DISP_ORD = /^(PRIMERA|SEGUNDA|TERCERA|CUARTA|QUINTA|SEXTA|SÉPTIMA|SEPTIMA|OCTAVA|NOVENA|DÉCIMA|DECIMA)\s*[.\-–:]+\s*(.*)$/i
const ORD_NUM = {
  primera: 1, segunda: 2, tercera: 3, cuarta: 4, quinta: 5,
  sexta: 6, 'séptima': 7, septima: 7, octava: 8, novena: 9,
  'décima': 10, decima: 10
}

const RE_ANEXO = /^ANEXO\b/
const ROMANOS = { I: 1, V: 5, X: 10, L: 50, C: 100 }

const aNumero = (s) =>
  /^\d+$/.test(s)
    ? Number(s)
    : [...s.toUpperCase()].reduce(
        (t, ch, i, a) => (ROMANOS[ch] < (ROMANOS[a[i + 1]] || 0) ? t - ROMANOS[ch] : t + ROMANOS[ch]),
        0
      )

const limpiarTitulo = (t) => t.replace(/[.\s·…]{3,}\d*\s*$/, '').replace(/[.\s]+$/, '').trim()
const empiezaBien = (rest) => rest === '' || /^[A-ZÁÉÍÓÚÑ¿"«(]/.test(rest)

async function leerLineas() {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(ENTRADA)) }).promise
  const paginas = []
  for (let p = 1; p <= doc.numPages; p++) {
    const { items } = await (await doc.getPage(p)).getTextContent()
    const lineas = []
    let y = null, finX = 0, actual = ''
    for (const it of items) {
      if (!it.str) continue
      const yy = it.transform[5], xx = it.transform[4]
      if (y !== null && Math.abs(yy - y) > 2) { lineas.push(actual); actual = ''; finX = 0 }
      if (actual && xx - finX > 1) actual += ' '
      actual += it.str
      y = yy; finX = xx + it.width
    }
    if (actual) lineas.push(actual)
    paginas.push(lineas.map((l) => l.normalize('NFC').replace(/\s+/g, ' ').trim()).filter(Boolean))
  }
  const freq = new Map()
  for (const pg of paginas) for (const l of new Set(pg)) {
    const k = l.replace(/\d+/g, '#'); freq.set(k, (freq.get(k) || 0) + 1)
  }
  const umbral = Math.max(3, paginas.length * 0.4)
  const esPagina = /^(p[áa]gina\s*)?\d+(\s*(de|\/)\s*\d+)?$/i
  return paginas.flat().filter((l) => !esPagina.test(l) && !(l.length >= 8 && freq.get(l.replace(/\d+/g, '#')) >= umbral))
}

function aParrafos(lineas, largoTipico) {
  const out = []
  let cur = '', ultima = 0
  for (const l of lineas) {
    const marcador = /^(\d+[.)]|[a-zñ]\)|[-•–·])\s/.test(l)
    const finParrafo = cur && ultima < largoTipico * 0.7 && /[.:;]$/.test(cur) && /^[A-ZÁÉÍÓÚÑ¿]/.test(l)
    if (!cur) cur = l
    else if (marcador || finParrafo) { out.push(cur); cur = l }
    else cur += (cur.endsWith('-') ? '' : ' ') + l
    ultima = l.length
  }
  if (cur) out.push(cur)
  return out.join('\n\n')
}

const lineas = await leerLineas()
const largos = lineas.map((l) => l.length).sort((a, b) => a - b)
const largoTipico = largos[Math.floor(largos.length * 0.9)] || 100

const capitulos = new Map()
const articulos = new Map()

// ⬅️ MODIFICADO: añadido flag enDisposiciones
let capActual = null, actual = null, enDisposiciones = false

for (let i = 0; i < lineas.length; i++) {
  const l = lineas[i]
  let m
  if ((m = l.match(RE_CAP)) && empiezaBien(m[2].trim())) {
    let titulo = limpiarTitulo(m[2])
    const sig = lineas[i + 1]
    if (!titulo && sig && sig === sig.toUpperCase() && sig.length < 120 && !RE_ART.test(sig)) { titulo = limpiarTitulo(sig); i++ }
    capActual = String(aNumero(m[1]))
    if (titulo || !capitulos.has(capActual)) capitulos.set(capActual, titulo)
    enDisposiciones = false
    actual = null
  } else if ((m = l.match(RE_ART)) && empiezaBien(m[3].trim())) {
    let titulo = limpiarTitulo(m[3])
    const sig = lineas[i + 1]
    if (!titulo && sig && sig.length < 100 && !/[.:;]$/.test(sig) && !RE_ART.test(sig) && !RE_CAP.test(sig)) { titulo = limpiarTitulo(sig); i++ }
    const sufijo = m[2] ? m[2].toLowerCase() : ''
    const id = `art-${m[1]}${sufijo ? '-' + sufijo : ''}`
    actual = { id, num: Number(m[1]), sufijo, etiqueta: `Artículo ${m[1]}${sufijo ? ' ' + sufijo : ''}`, titulo, cap: capActual, lineas: [] }
    const previo = articulos.get(id)
    articulos.set(id, previo ? { ...actual, _previo: previo } : actual)
  } else if (/^DISPOSICIONES\s+(ADICIONALES|TRANSITORIAS|FINALES|DEROGATORIAS)/i.test(l)) {
    // ⬅️ NUEVO: cabecera de sección de disposiciones
    enDisposiciones = true
    actual = null
  } else if (enDisposiciones && (m = l.match(RE_DISP_ORD))) {
    // ⬅️ NUEVO: "PRIMERA.- TEXTO", "SEGUNDA.- …", etc.
    const ord = m[1].toLowerCase()
    const ordNorm = ord === 'septima' ? 'séptima' : ord === 'decima' ? 'décima' : ord
    const id = `disp-adicional-${ordNorm}`
    actual = { id, num: 9999, sufijo: ordNorm, etiqueta: `Disposición adicional ${ordNorm}`, titulo: limpiarTitulo(m[2]), cap: 'disp', lineas: [] }
    const previo = articulos.get(id)
    articulos.set(id, previo ? { ...actual, _previo: previo } : actual)
  } else if (RE_ANEXO.test(l)) {
    enDisposiciones = false
    actual = null
  } else if ((m = l.match(RE_DISP)) && empiezaBien(m[3].trim())) {
    const tipo = m[1].toLowerCase(), ord = (m[2] || '').replace(/[.\-–:]+$/, '').toLowerCase()
    const id = `disp-${tipo}-${ord || 'unica'}`
    actual = { id, num: 9999, sufijo: ord, etiqueta: `Disposición ${tipo}${ord ? ' ' + ord : ''}`, titulo: limpiarTitulo(m[3]), cap: 'disp', lineas: [] }
    const previo = articulos.get(id)
    articulos.set(id, previo ? { ...actual, _previo: previo } : actual)
  } else if (actual) {
    actual.lineas.push(l)
  }
}

const finales = [...articulos.values()].map((a) => {
  let mejor = a
  for (let p = a._previo; p; p = p._previo) if (p.lineas.join(' ').length > mejor.lineas.join(' ').length) mejor = p
  return mejor
})

const porCap = new Map()
for (const a of finales) {
  const texto = aParrafos(a.lineas, largoTipico)
  if (!porCap.has(a.cap)) porCap.set(a.cap, [])
  // ⬅️ MODIFICADO: ordenar disposiciones por ordinal (primera, segunda…), no alfabéticamente
  porCap.get(a.cap).push({
    id: a.id,
    num: String(a.num === 9999 ? '' : a.num) + (a.sufijo && a.num !== 9999 ? ' ' + a.sufijo : ''),
    etiqueta: a.etiqueta,
    titulo: a.titulo,
    texto,
    _o: a.cap === 'disp' ? [9999, ORD_NUM[a.sufijo] || 99] : [a.num, a.sufijo]
  })
}
if (porCap.has('disp')) capitulos.set('disp', 'Disposiciones')

const salida = [...porCap.entries()]
  .sort(([a], [b]) => (a === 'disp') - (b === 'disp') || Number(a) - Number(b))
  .map(([num, arts]) => ({
    id: `cap-${num}`,
    num: num === 'disp' ? 'Disp.' : num,
    titulo: capitulos.get(num) || '',
    articulos: arts.sort((x, y) => x._o[0] - y._o[0] || String(x._o[1]).localeCompare(String(y._o[1]))).map(({ _o, ...r }) => r)
  }))

fs.mkdirSync('src/convenio-articulos/constants', { recursive: true })
fs.writeFileSync(
  SALIDA,
  `// GENERADO por scripts/convenio/extraer.mjs. Texto literal del convenio.\n// Revisar a mano tras generar; no meter aquí notas ni ejemplos (van en convenioNotas.js).\nexport const CAPITULOS = ${JSON.stringify(salida, null, 2)}\n`
)

const todos = salida.flatMap((c) => c.articulos)
console.log(`Capítulos: ${salida.length} | Artículos/disposiciones: ${todos.length}`)
const nums = todos.filter((a) => a.id.startsWith('art-') && !a.id.includes('bis') && !a.id.includes('ter')).map((a) => Number(a.num))
const max = Math.max(...nums), faltan = []
for (let n = 1; n <= max; n++) if (!nums.includes(n)) faltan.push(n)
console.log('Artículos que faltan en la numeración:', faltan.length ? faltan.join(', ') : 'ninguno')
console.log('Artículos con texto muy corto (revisar):', todos.filter((a) => a.texto.length < 40).map((a) => a.etiqueta).join(', ') || 'ninguno')
console.log('Capítulos sin título:', salida.filter((c) => !c.titulo).map((c) => c.num).join(', ') || 'ninguno')
