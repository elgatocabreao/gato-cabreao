import { jsPDF } from 'jspdf';
import { esFestivo, nombreFestivo, listarFestivosDelAnio } from '../constants/holidays';
import { calcularHorasPorRango, formatearHM } from './hoursCalculator';

const DIAS_SEMANA = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];
const NOMBRES_MES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

function hexRgb(hex) {
  const limpio = (hex || '#3b82f6').replace('#', '');
  return [parseInt(limpio.substring(0, 2), 16), parseInt(limpio.substring(2, 4), 16), parseInt(limpio.substring(4, 6), 16)];
}

function toYMD(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

// ─────────────────────────────────────────────────────────
// Grid mensual (7 columnas L-D), pensado para un único mes.
// catalogoTurnos: objeto { id: { id, sigla, nombre, colorHex } } — igual que construirCatalogoTurnos.
// diasPorFecha: { 'YYYY-MM-DD': { turnoOficialId, turnoRealId, notas } }
// ─────────────────────────────────────────────────────────
export function exportarCalendarioPDF(year, month, diasPorFecha, catalogoTurnos, nombreUsuario) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });

  doc.setFontSize(16);
  doc.setTextColor(20, 20, 20);
  doc.text(`Cuadrante laboral — ${NOMBRES_MES[month]} ${year}`, 40, 40);
  doc.setFontSize(10);
  doc.setTextColor(90, 90, 90);
  if (nombreUsuario) doc.text(nombreUsuario, 40, 58);

  const origenX = 40;
  const origenY = 80;
  const anchoCelda = 105;
  const altoCelda = 70;

  DIAS_SEMANA.forEach((nombreDia, i) => {
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    doc.text(nombreDia, origenX + i * anchoCelda + 6, origenY - 6);
  });

  const primerDia = new Date(year, month, 1);
  const primerDiaSemana = (primerDia.getDay() + 6) % 7; // L=0..D=6
  const diasEnMes = new Date(year, month + 1, 0).getDate();

  let ultimaFila = 0;
  for (let d = 1; d <= diasEnMes; d++) {
    const indiceGlobal = primerDiaSemana + (d - 1);
    const fila = Math.floor(indiceGlobal / 7);
    const columna = indiceGlobal % 7;
    ultimaFila = fila;

    const x = origenX + columna * anchoCelda;
    const y = origenY + fila * altoCelda;
    const fechaStr = toYMD(year, month, d);

    doc.setDrawColor(220, 220, 220);
    doc.rect(x, y, anchoCelda, altoCelda);

    doc.setFontSize(10);
    doc.setTextColor(esFestivo(fechaStr) ? 200 : 40, esFestivo(fechaStr) ? 40 : 40, esFestivo(fechaStr) ? 40 : 40);
    doc.text(String(d), x + 6, y + 14);

    const registro = diasPorFecha[fechaStr];
    if (registro?.turnoOficialId) {
      const turno = catalogoTurnos[registro.turnoOficialId];
      if (turno) {
        const [r, g, b] = hexRgb(turno.colorHex);
        doc.setFillColor(r, g, b);
        doc.roundedRect(x + 6, y + 22, anchoCelda - 12, 18, 3, 3, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(9);
        doc.text(turno.sigla, x + 10, y + 34);
      }
    }
    if (registro?.turnoRealId && registro.turnoRealId !== registro.turnoOficialId) {
      const turnoReal = catalogoTurnos[registro.turnoRealId];
      if (turnoReal) {
        doc.setTextColor(140, 140, 140);
        doc.setFontSize(8);
        doc.text(`→ ${turnoReal.sigla}`, x + 6, y + 50);
      }
    }
    if (registro?.notas) {
      doc.setFontSize(8);
      doc.setTextColor(140, 140, 140);
      doc.text('📝', x + anchoCelda - 16, y + 14);
    }
  }

  // Leyenda de festivos del mes
  const festivosDelMes = listarFestivosDelAnio(year).filter((f) => f.fecha.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`));
  let yTexto = origenY + (ultimaFila + 1) * altoCelda + 24;
  if (festivosDelMes.length > 0) {
    doc.setFontSize(9);
    doc.setTextColor(90, 90, 90);
    doc.text('Festivos: ' + festivosDelMes.map((f) => `${f.fecha.split('-')[2]} (${f.nombre})`).join(' · '), origenX, yTexto);
    yTexto += 18;
  }

  // Resumen de días por tipo de turno del mes
  const totalPorTurno = new Map();
  Object.entries(diasPorFecha).forEach(([fechaStr, registro]) => {
    if (!fechaStr.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`)) return;
    const turno = catalogoTurnos[registro.turnoOficialId];
    if (!turno) return;
    totalPorTurno.set(turno.sigla, (totalPorTurno.get(turno.sigla) || 0) + 1);
  });
  if (totalPorTurno.size > 0) {
    doc.setFontSize(9);
    doc.setTextColor(20, 20, 20);
    doc.text('Resumen: ' + Array.from(totalPorTurno.entries()).map(([sigla, n]) => `${sigla} x${n}`).join('  ·  '), origenX, yTexto);
  }

  doc.save(`cuadrante-${year}-${String(month + 1).padStart(2, '0')}.pdf`);
}

// ─────────────────────────────────────────────────────────
// Exportación combinada para mes: página 1 calendario, página 2 informe.
// ─────────────────────────────────────────────────────────
export function exportarMesPDF(year, month, diasPorFecha, catalogoTurnos, nombreUsuario, categoriaId) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
  // Página 1: calendario del mes (misma lógica que exportarCalendarioPDF, pero sin save)
  doc.setFontSize(16);
  doc.setTextColor(20, 20, 20);
  doc.text(`Cuadrante laboral — ${NOMBRES_MES[month]} ${year}`, 40, 40);
  doc.setFontSize(10);
  doc.setTextColor(90, 90, 90);
  if (nombreUsuario) doc.text(nombreUsuario, 40, 58);
  // Logo CGT arriba a la derecha
  try { doc.addImage('/logo_cgt_gato_v2.png', 'PNG', 370, 13, 40, 40); } catch (e) { /* imagen opcional */ }

  const origenX = 40, origenY = 80, anchoCelda = 105, altoCelda = 70;
  DIAS_SEMANA.forEach((nombreDia, i) => {
    doc.setFontSize(9); doc.setTextColor(120, 120, 120);
    doc.text(nombreDia, origenX + i * anchoCelda + 6, origenY - 6);
  });
  const primerDia = new Date(year, month, 1);
  const primerDiaSemana = (primerDia.getDay() + 6) % 7;
  const diasEnMes = new Date(year, month + 1, 0).getDate();
  let ultimaFila = 0;
  for (let d = 1; d <= diasEnMes; d++) {
    const indiceGlobal = primerDiaSemana + (d - 1);
    const fila = Math.floor(indiceGlobal / 7);
    const columna = indiceGlobal % 7;
    ultimaFila = fila;
    const x = origenX + columna * anchoCelda;
    const y = origenY + fila * altoCelda;
    const fechaStr = toYMD(year, month, d);
    doc.setDrawColor(220, 220, 220);
    doc.rect(x, y, anchoCelda, altoCelda);
    doc.setFontSize(10);
    doc.setTextColor(esFestivo(fechaStr) ? 200 : 40, esFestivo(fechaStr) ? 40 : 40, esFestivo(fechaStr) ? 40 : 40);
    doc.text(String(d), x + 6, y + 14);
    const registro = diasPorFecha[fechaStr];
    if (registro?.turnoOficialId) {
      const turno = catalogoTurnos[registro.turnoOficialId];
      if (turno) {
        const [r,g,b] = hexRgb(turno.colorHex);
        doc.setFillColor(r,g,b);
        doc.roundedRect(x + 6, y + 22, anchoCelda - 12, 18, 3, 3, 'F');
        doc.setTextColor(255,255,255); doc.setFontSize(9);
        const siglaMes = turno.sigla || '';
        const anchoAproxMes = siglaMes.length * 3.0;
        doc.text(siglaMes, x + 6 + (anchoCelda - 12) / 2 - anchoAproxMes / 2 - 5, y + 34);
      }
    }
    if (registro?.turnoRealId && registro.turnoRealId !== registro.turnoOficialId) {
      const turnoReal = catalogoTurnos[registro.turnoRealId];
      if (turnoReal) { doc.setTextColor(140,140,140); doc.setFontSize(8); doc.text(`→ ${turnoReal.sigla}`, x + 6, y + 50); }
    }
    if (registro?.notas) { doc.setFontSize(8); doc.setTextColor(140,140,140); doc.text('📝', x + anchoCelda - 16, y + 14); }
  }
  const festivosDelMes = listarFestivosDelAnio(year).filter((f) => f.fecha.startsWith(`${year}-${String(month+1).padStart(2,'0')}`));
  let yTexto = origenY + (ultimaFila + 1) * altoCelda + 24;
  if (festivosDelMes.length > 0) {
    doc.setFontSize(9); doc.setTextColor(90,90,90);
    doc.text('Festivos: ' + festivosDelMes.map((f) => `${f.fecha.split('-')[2]} (${f.nombre})`).join(' · '), origenX, yTexto);
    yTexto += 18;
  }
  const totalPorTurno = new Map();
  Object.entries(diasPorFecha).forEach(([fechaStr, registro]) => {
    if (!fechaStr.startsWith(`${year}-${String(month+1).padStart(2,'0')}`)) return;
    const turno = catalogoTurnos[registro.turnoOficialId];
    if (turno) totalPorTurno.set(turno.sigla, (totalPorTurno.get(turno.sigla) || 0) + 1);
  });
  if (totalPorTurno.size > 0) {
    doc.setFontSize(9); doc.setTextColor(20,20,20);
    doc.text('Resumen: ' + Array.from(totalPorTurno.entries()).map(([sigla, n]) => `${sigla} x${n}`).join('  ·  '), origenX, yTexto);
  }

  // Página 2: informe del mes (idéntico estilo al de rango de fechas)
  doc.addPage('a4', 'portrait');
  const rangoInicio = `${year}-${String(month+1).padStart(2,'0')}-01`;
  const rangoFin = `${year}-${String(month+1).padStart(2,'0')}-${String(new Date(year, month+1, 0).getDate()).padStart(2,'0')}`;
  const resumen = calcularHorasPorRango(diasPorFecha, catalogoTurnos, categoriaId, rangoInicio, rangoFin);
  const tituloMes = `Informe de horas — ${NOMBRES_MES[month]} ${year}`;
  dibujarInformeEnDoc(doc, resumen, rangoInicio, rangoFin, nombreUsuario, tituloMes, catalogoTurnos);

  doc.save(`cuadrante-mes-${year}-${String(month+1).padStart(2,'0')}.pdf`);
}

// ─────────────────────────────────────────────────────────
// Función compartida para dibujar la página de informe de horas
// con estilo profesional, idéntico tanto para mes como para rango.
// ─────────────────────────────────────────────────────────
function dibujarInformeEnDoc(doc, resumen, fechaInicio, fechaFin, nombreUsuario, tituloCustom, catalogoTurnos) {
  // Encabezado con banner de color + fecha junto al título
  doc.setFillColor(20, 30, 70);
  doc.rect(40, 28, 520, 36, 'F');

  const fmtInf = (s) => { const [y,m,d] = s.split('-'); return `${d}/${m}/${y}`; };
  let tituloInf = tituloCustom;
  if (!tituloInf) {
    const inicioY = parseInt(fechaInicio.split('-')[0]);
    const finY = parseInt(fechaFin.split('-')[0]);
    const esAnioCompletoInf = fechaInicio === `${inicioY}-01-01` && fechaFin === `${finY}-12-31` && inicioY === finY;
    tituloInf = esAnioCompletoInf ? `Informe de horas — año ${inicioY}` : `Informe de horas — de ${fmtInf(fechaInicio)} a ${fmtInf(fechaFin)}`;
  }

  doc.setFontSize(14);
  doc.setTextColor(255, 255, 255);
  doc.text(tituloInf, 50, 48);

  if (nombreUsuario) {
    doc.setFontSize(9);
    doc.setTextColor(200, 215, 245);
    const anchoNombre = doc.getTextWidth(nombreUsuario);
    doc.text(nombreUsuario, 545 - anchoNombre, 48);
  }

  // Resumen total en caja destacada
  doc.setFillColor(245, 248, 252);
  doc.roundedRect(40, 78, 520, 36, 4, 4, 'F');
  doc.setDrawColor(20, 30, 70);
  doc.setLineWidth(1);
  doc.roundedRect(40, 78, 520, 36, 4, 4, 'D');
  doc.setFontSize(13);
  doc.setTextColor(20, 30, 70);
  doc.text(`Total: ${formatearHM(resumen.totalMinutos)}`, 50, 98);
  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.text(`Días festivos trabajados: ${resumen.diasFestivosTrabajados}`, 250, 98);

  // Barra visual proporcional a la jornada anual (1.780h = 106.800 min)
  const totalJornada = 1780 * 60;
  const pct = Math.min(100, Math.round((resumen.totalMinutos / totalJornada) * 100));
  doc.setFillColor(230, 230, 230);
  doc.roundedRect(50, 120, 400, 8, 4, 4, 'F');
  doc.setFillColor(20, 30, 70);
  doc.roundedRect(50, 120, 400 * (pct / 100), 8, 4, 4, 'F');
  doc.setFontSize(7);
  doc.setTextColor(100, 100, 100);
  doc.text(`${pct}% de la jornada anual (1.780 h)`, 460, 126);

  // Desglose con cabecera de color
  let y = 140;
  doc.setFillColor(20, 30, 70);
  doc.rect(40, y, 520, 22, 'F');
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.text('Desglose por tipo de turno', 50, y + 14);
  y += 28;

  // Encabezados columna
  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.setFillColor(240, 240, 240);
  doc.rect(40, y - 6, 520, 14, 'F');
  doc.text('Sigla', 46, y + 6);
  doc.text('Nombre', 110, y + 6);
  doc.text('Días', 310, y + 6);
  doc.text('Horas', 390, y + 6);
  doc.setDrawColor(200, 200, 200);
  doc.line(40, y + 8, 560, y + 8);
  y += 14;

  // Filas con colores alternos + punto de color del turno
  resumen.desglose.forEach((item, i) => {
    if (i % 2 === 0) {
      doc.setFillColor(250, 250, 250);
      doc.rect(40, y - 4, 520, 16, 'F');
    }
    const turnoMeta = (catalogoTurnos && catalogoTurnos[item.turnoId]) || {};
    const hexC = turnoMeta.colorHex || item.colorHex || '#6B7280';
    const limpio = hexC.replace('#', '');
    const tr = parseInt(limpio.substring(0, 2), 16);
    const tg = parseInt(limpio.substring(2, 4), 16);
    const tb = parseInt(limpio.substring(4, 6), 16);
    doc.setFillColor(tr, tg, tb);
    doc.circle(42, y + 8, 3.5, 'F');
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(9);
    doc.text(item.sigla, 54, y + 8);
    doc.text(item.nombre, 110, y + 8);
    doc.text(String(item.dias), 310, y + 8);
    doc.text(formatearHM(item.minutos), 390, y + 8);
    y += 16;
  });

  if (resumen.diasSinComputoDefinido.length > 0) {
    y += 10;
    doc.setFillColor(255, 245, 230);
    doc.roundedRect(40, y, 520, 28, 4, 4, 'F');
    doc.setDrawColor(200, 130, 30);
    doc.setLineWidth(0.5);
    doc.roundedRect(40, y, 520, 28, 4, 4, 'D');
    doc.setFontSize(9);
    doc.setTextColor(200, 130, 30);
    doc.text(`${resumen.diasSinComputoDefinido.length} día(s) sin cómputo definido por convenio (revisar manualmente):`, 50, y + 12);
    doc.setFontSize(8);
    doc.setTextColor(150, 100, 30);
    doc.text(resumen.diasSinComputoDefinido.join(', '), 50, y + 22, { maxWidth: 480 });
  }
}

// ─────────────────────────────────────────────────────────
// Exportación combinada rango: página 1 cuadrante anual compacto, página 2 informe.
// ─────────────────────────────────────────────────────────
export function exportarRangoPDF(fechaInicio, fechaFin, diasPorFecha, catalogoTurnos, nombreUsuario, categoriaId) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });

  // ── Título inteligente ──
  const inicioY = parseInt(fechaInicio.split('-')[0]);
  const finY = parseInt(fechaFin.split('-')[0]);
  const esAnioCompleto = fechaInicio === `${inicioY}-01-01` && fechaFin === `${finY}-12-31` && inicioY === finY;
  let titulo;
  if (esAnioCompleto) {
    titulo = `Cuadrante laboral — año ${inicioY}`;
  } else {
    const fmt = (s) => { const [y,m,d] = s.split('-'); return `${d}/${m}/${y}`; };
    titulo = `Cuadrante laboral — de ${fmt(fechaInicio)} a ${fmt(fechaFin)}`;
  }

  doc.setFontSize(15); doc.setTextColor(20, 20, 20);
  doc.text(titulo, 40, 28);
  if (nombreUsuario) { doc.setFontSize(9); doc.setTextColor(90,90,90); doc.text(nombreUsuario, 40, 44); }
  try { doc.addImage('/logo_cgt_gato_v2.png', 'PNG', 490, 13, 40, 40); } catch (e) { /* opcional */ }

  // ── Lista de meses ──
  const meses = [];
  const cursor = new Date(fechaInicio + 'T00:00:00');
  const limite = new Date(fechaFin + 'T00:00:00');
  while (cursor <= limite) {
    meses.push({ y: cursor.getFullYear(), m: cursor.getMonth() });
    cursor.setMonth(cursor.getMonth() + 1);
    if (cursor.getFullYear() > finY + 1) break;
  }

  // ── Grid: 3 columnas × 4 filas (12 meses máx.) ──
  const cols = 3, filas = Math.ceil(meses.length / cols);
  const cellW = 150, cellH = 138;
  const gapX = 20, gapY = 20;
  const originX = 35, originY = 60;

  meses.forEach(({ y, m }, idx) => {
    const fila = Math.floor(idx / cols);
    const col = idx % cols;
    const x = originX + col * (cellW + gapX);
    const yPos = originY + fila * (cellH + gapY);

    // Fondo del mes
    doc.setFillColor(248, 248, 248);
    doc.rect(x, yPos, cellW, cellH, 'F');
    doc.setDrawColor(220, 220, 220); doc.setLineWidth(0.5);
    doc.rect(x, yPos, cellW, cellH, 'D');

    // Nombre del mes
    doc.setFontSize(9); doc.setTextColor(40, 40, 40);
    doc.text(`${NOMBRES_MES[m]} ${y}`, x + 8, yPos + 16);

    // Días de semana
    const dn = ['L','M','X','J','V','S','D'];
    doc.setFontSize(6); doc.setTextColor(140,140,140);
    dn.forEach((d, i) => { doc.text(d, x + 8 + i * (cellW - 16) / 7, yPos + 30); });

    // Grid de días
    const primerDia = new Date(y, m, 1);
    const primerDiaSemana = (primerDia.getDay() + 6) % 7;
    const diasEnMes = new Date(y, m + 1, 0).getDate();
    const wCell = (cellW - 16) / 7;
    const hCell = 16;
    for (let d = 1; d <= diasEnMes; d++) {
      const ig = primerDiaSemana + (d - 1);
      const fc = Math.floor(ig / 7);
      const cc = ig % 7;
      const cx = x + 8 + cc * wCell;
      const cy = yPos + 36 + fc * hCell;
      doc.setFontSize(6); doc.setTextColor(90,90,90);
      doc.text(String(d), cx, cy + 1); // día arriba pequeño y claro
      const fechaStr = toYMD(y, m, d);
      const reg = diasPorFecha[fechaStr];
      if (reg?.turnoOficialId) {
        const turno = catalogoTurnos[reg.turnoOficialId];
        if (turno) {
          const [r,g,b] = hexRgb(turno.colorHex);
          // bloque de turno más abajo, claramente separado
          doc.setFillColor(r, g, b);
          doc.roundedRect(cx - 3, cy + 3, wCell - 6, 7, 2, 2, 'F');
          doc.setTextColor(255,255,255); doc.setFontSize(6);
          const sigla = turno.sigla || '';
          const anchoAprox = sigla.length * 2.0;
          doc.text(sigla, cx + (wCell - 6) / 2 - anchoAprox / 2 - 4, cy + 9);
        }
      }
    }
  });

  // ── Página 2: informe de rango ──
  doc.addPage('a4', 'portrait');
  const resumen = calcularHorasPorRango(diasPorFecha, catalogoTurnos, categoriaId, fechaInicio, fechaFin);
  dibujarInformeEnDoc(doc, resumen, fechaInicio, fechaFin, nombreUsuario, null, catalogoTurnos);

  doc.save(`cuadrante-rango-${fechaInicio}_${fechaFin}.pdf`);
}

// ─────────────────────────────────────────────────────────
// Informe de un rango de fechas cualquiera (usado desde Informes).
// Reutiliza dibujarInformeEnDoc para mantener idéntico estilo visual profesional.
// ─────────────────────────────────────────────────────────
export function exportarInformePDF(fechaInicio, fechaFin, diasPorFecha, catalogoTurnos, categoriaId, nombreUsuario) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const resumen = calcularHorasPorRango(diasPorFecha, catalogoTurnos, categoriaId, fechaInicio, fechaFin);
  dibujarInformeEnDoc(doc, resumen, fechaInicio, fechaFin, nombreUsuario, null, catalogoTurnos);
  doc.save(`informe-${fechaInicio}_${fechaFin}.pdf`);
}
