import { useState } from 'react';

// Paleta consistente con el resto de la app (App.jsx / Mas.jsx)
const R = '#E30613';
const BG = '#0a0204';
const BG_CARD = 'rgba(255,255,255,0.04)';
const BG_ROW = 'rgba(255,255,255,0.06)';
const BORDER = 'rgba(255,255,255,0.08)';
const TEXT = '#f9fafb';
const TEXT_SECUNDARIO = 'rgba(255,255,255,0.5)';
const TEXT_TITULO_SECCION = 'rgba(255,255,255,0.35)';

const styles = {
  contenedor: {
    minHeight: '100vh',
    background: 'linear-gradient(180deg,#0a0204 0%,#0d0306 30%,#0f0408 50%,#0d0306 70%,#0a0204 100%)',
    padding: '20px 16px 100px',
    boxSizing: 'border-box',
  },
  encabezado: {
    fontSize: '22px',
    fontWeight: 900,
    color: TEXT,
    letterSpacing: '-0.5px',
    margin: '4px 0 24px',
  },
  tituloSeccion: {
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '0.08em',
    color: TEXT_TITULO_SECCION,
    margin: '0 0 8px 4px',
    textTransform: 'uppercase',
  },
  grupo: {
    background: BG_CARD,
    borderRadius: '14px',
    border: `1px solid ${BORDER}`,
    overflow: 'hidden',
    marginBottom: '26px',
  },
  fila: {
    display: 'flex',
    alignItems: 'center',
    padding: '14px 16px',
    borderBottom: `1px solid ${BORDER}`,
    cursor: 'default',
  },
  filaClicable: {
    cursor: 'pointer',
  },
  icono: {
    width: '30px',
    height: '30px',
    borderRadius: '8px',
    background: BG_ROW,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '15px',
    marginRight: '12px',
    flexShrink: 0,
  },
  textoFilaWrap: {
    flex: 1,
    minWidth: 0,
  },
  label: {
    fontSize: '15px',
    color: TEXT,
    fontWeight: 500,
  },
  sublabel: {
    fontSize: '12px',
    color: TEXT_SECUNDARIO,
    marginTop: '2px',
  },
  valorDerecha: {
    fontSize: '14px',
    color: TEXT_SECUNDARIO,
    marginRight: '6px',
  },
  flecha: {
    fontSize: '16px',
    color: 'rgba(255,255,255,0.3)',
  },
};

function Switch({ activo, onToggle }) {
  return (
    <button
      onClick={onToggle}
      style={{
        width: '46px',
        height: '27px',
        borderRadius: '999px',
        border: 'none',
        padding: '3px',
        background: activo ? R : 'rgba(255,255,255,0.14)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: activo ? 'flex-end' : 'flex-start',
        cursor: 'pointer',
        transition: 'background 0.2s ease',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: '21px',
          height: '21px',
          borderRadius: '50%',
          background: '#fff',
          boxShadow: '0 1px 3px rgba(0,0,0,0.4)',
        }}
      />
    </button>
  );
}

function Fila({ icono, label, sublabel, valorDerecha, conFlecha, ultimaFila, onClick, children }) {
  return (
    <div
      onClick={onClick}
      style={{
        ...styles.fila,
        ...(onClick ? styles.filaClicable : {}),
        ...(ultimaFila ? { borderBottom: 'none' } : {}),
      }}
    >
      <div style={styles.icono}>{icono}</div>
      <div style={styles.textoFilaWrap}>
        <div style={styles.label}>{label}</div>
        {sublabel && <div style={styles.sublabel}>{sublabel}</div>}
      </div>
      {valorDerecha && <div style={styles.valorDerecha}>{valorDerecha}</div>}
      {conFlecha && <div style={styles.flecha}>›</div>}
      {children}
    </div>
  );
}

function Seccion({ titulo, children }) {
  return (
    <div>
      <div style={styles.tituloSeccion}>{titulo}</div>
      <div style={styles.grupo}>{children}</div>
    </div>
  );
}

export default function Configuracion() {
  const [alertasAvisos, setAlertasAvisos] = useState(true);
  const [recordatorioTurnos, setRecordatorioTurnos] = useState(false);

  return (
    <div style={styles.contenedor}>
      <h1 style={styles.encabezado}>Configuración</h1>

      <Seccion titulo="Notificaciones">
        <Fila icono="📢" label="Alertas de Avisos y Huelgas">
          <Switch activo={alertasAvisos} onToggle={() => setAlertasAvisos((v) => !v)} />
        </Fila>
        <Fila icono="⏰" label="Recordatorio de Turnos" ultimaFila>
          <Switch activo={recordatorioTurnos} onToggle={() => setRecordatorioTurnos((v) => !v)} />
        </Fila>
      </Seccion>

      <Seccion titulo="Pantalla">
        <Fila icono="🌓" label="Tema" valorDerecha="Sistema" conFlecha onClick={() => {}} />
        <Fila icono="🔤" label="Tamaño de fuente" sublabel="Mediano" ultimaFila />
      </Seccion>

      <Seccion titulo="Seguridad">
        <Fila icono="🔒" label="Cambiar contraseña" conFlecha ultimaFila onClick={() => {}} />
      </Seccion>

      <Seccion titulo="Aplicación">
        <Fila icono="🗑️" label="Borrar datos de caché" conFlecha ultimaFila onClick={() => {}} />
      </Seccion>
    </div>
  );
}
