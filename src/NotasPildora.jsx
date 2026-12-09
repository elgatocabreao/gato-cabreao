import { FaStickyNote } from 'react-icons/fa';

const AMARILLO = '#FACC15';
const TEXTO_SOBRE_AMARILLO = '#1a1400';

// Píldora amarilla de "Mis notas" para la pantalla Inicio. Misma forma que la de la nómina
// (azul), para que las dos se vean como hermanas.
export default function NotasPildora({ isDark, TEXT, TEXT2, onClick }) {
  // El amarillo puro no se lee sobre fondo claro: en tema claro la flecha usa un ámbar más oscuro.
  const acento = isDark ? AMARILLO : '#A16207';

  return (
    <button
      onClick={onClick}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: '14px', padding: '16px',
        background: isDark
          ? 'linear-gradient(135deg, rgba(250,204,21,0.25) 0%, rgba(250,204,21,0.10) 100%)'
          : 'linear-gradient(135deg, rgba(250,204,21,0.32) 0%, rgba(250,204,21,0.12) 100%)',
        border: '1.5px solid rgba(250,204,21,0.55)',
        borderRadius: '18px',
        boxShadow: '0 8px 24px rgba(250,204,21,0.20)',
        cursor: 'pointer', textAlign: 'left',
      }}
    >
      <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: AMARILLO, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <FaStickyNote size={20} color={TEXTO_SOBRE_AMARILLO} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '15px', fontWeight: 800, color: TEXT, marginBottom: '2px' }}>Mis notas</div>
        <div style={{ fontSize: '12px', color: TEXT2 }}>Tus recordatorios y las notas de tus días</div>
      </div>
      <span style={{ color: acento, fontSize: '20px', fontWeight: 700 }}>→</span>
    </button>
  );
}
