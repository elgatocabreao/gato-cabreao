import { useMemo } from 'react'
import { FaFileInvoiceDollar, FaGavel, FaInfoCircle } from 'react-icons/fa'
import { construirTema, R } from '../../cuadrante-laboral/constants/theme'
import { TABLAS_SALARIALES } from '../constants/tablasSalariales'

export default function TablasSalariales({ temaOscuro }) {
  const t = useMemo(() => construirTema(temaOscuro), [temaOscuro])
  const { meta, tablas } = TABLAS_SALARIALES
  const azul = '#2f5d9e'

  return (
    <section>
      {/* Cabecera informativa */}
      <div style={{ background: t.BG2, border: `1px solid ${t.BORDER}`, borderRadius: '16px', padding: '18px 20px', marginBottom: '20px', boxShadow: t.SHADOW }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px', flexWrap: 'wrap' }}>
          <FaFileInvoiceDollar size={18} color={R} />
          <div style={{ fontWeight: 800, fontSize: '16px', color: t.TEXT }}>
            Tabla salarial <span style={{ color: R }}>{meta.anyo}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', fontSize: '12px', color: t.TEXT2, marginBottom: '12px' }}>
          <span><strong>{meta.bop}</strong> · publicada el {meta.fechaPublicacion}</span>
          <span>Acta de la Comisión: {meta.fechaActa}</span>
          <span>Código: {meta.codigo}</span>
        </div>
        <div style={{ padding: '10px 14px', borderRadius: '10px', background: t.isDark ? 'rgba(47,93,158,0.18)' : '#eaf1fc', borderLeft: `4px solid ${azul}`, fontSize: '13px', lineHeight: 1.5, color: t.TEXT }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '4px' }}>
            <FaGavel size={12} color={azul} /> Base legal
          </div>
          {meta.baseLegal}. {meta.nota}
        </div>
      </div>

      {/* Tablas */}
      {tablas.map((tabla) => (
        <div key={tabla.id} style={{ marginBottom: '24px' }}>
          <div style={{ marginBottom: '10px' }}>
            <div style={{ fontWeight: 800, fontSize: '15px', color: t.TEXT }}>{tabla.titulo}</div>
            {tabla.descripcion && (
              <div style={{ fontSize: '12.5px', color: t.TEXT2, marginTop: '2px' }}>{tabla.descripcion}</div>
            )}
          </div>
          <div style={{ background: t.BG2, border: `1px solid ${t.BORDER}`, borderRadius: '14px', overflow: 'hidden', boxShadow: t.SHADOW }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px' }}>
                <thead>
                  <tr style={{ background: t.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)' }}>
                    {tabla.columnas.map((col) => (
                      <th
                        key={col.key}
                        style={{
                          textAlign: col.align || 'left',
                          padding: '12px 16px',
                          fontWeight: 700,
                          fontSize: '11px',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          color: t.TEXT2,
                          borderBottom: `1px solid ${t.BORDER}`,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tabla.filas.map((fila, i) => (
                    <tr
                      key={i}
                      style={{
                        borderBottom: i < tabla.filas.length - 1 ? `1px solid ${t.BORDER}` : 'none',
                      }}
                    >
                      {tabla.columnas.map((col) => {
                        const esImporte = col.align === 'right'
                        return (
                          <td
                            key={col.key}
                            style={{
                              textAlign: col.align || 'left',
                              padding: '11px 16px',
                              color: t.TEXT,
                              fontWeight: esImporte ? 700 : 400,
                              fontVariantNumeric: esImporte ? 'tabular-nums' : 'normal',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {fila[col.key]}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ))}

      {/* Pie informativo */}
      <div style={{ marginTop: '24px', padding: '14px 18px', borderRadius: '12px', textAlign: 'center', fontSize: '12.5px', color: t.TEXT2, border: `1px solid ${t.BORDER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
        <FaInfoCircle size={12} style={{ opacity: 0.7, flexShrink: 0 }} />
        Importes según el BOP de Salamanca. Si detectas una discrepancia con tu nómina, consulta con tu representación sindical.
      </div>
    </section>
  )
}