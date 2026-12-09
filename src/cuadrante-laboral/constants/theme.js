// constants/theme.js
// Tema dinámico claro/oscuro, con la misma paleta exacta que usa App.jsx (no la de Auth.jsx,
// que es más simple y solo oscura). Así el módulo respeta el toggle 🌙/☀️ que ya tiene la app.

export const R = '#E30613';
export const font = "-apple-system,BlinkMacSystemFont,system-ui,sans-serif";

/**
 * Construye los tokens de color para el tema actual.
 * @param {boolean} temaOscuro
 */
export function construirTema(temaOscuro) {
  const isDark = !!temaOscuro;
  return {
    isDark,

    // FONDO DE PÁGINA: antes #eef1f5 (casi blanco).
    // Ahora un gris-azulado claramente más oscuro, tipo #cfd6de.
    BG: isDark ? '#090909' : '#cfd6de',

    // TARJETAS: se mantienen en blanco puro para que contrasten mucho sobre el fondo.
    BG2: isDark ? 'rgba(18,18,20,0.88)' : '#ffffff',

    // INPUTS / FONDOS INTERNOS: gris muy claro, dentro de las tarjetas blancas.
    // Es más claro que BG para que los inputs no parezcan "pozos".
    BG3: isDark ? 'rgba(32,32,36,0.96)' : '#eef1f5',

    // BORDES: algo más marcados que antes para que se recorten bien sobre el fondo gris.
    BORDER: isDark ? 'rgba(255,255,255,0.10)' : '#b9c1cb',

    TEXT: isDark ? '#f9fafb' : '#111827',
    TEXT2: isDark ? '#d1d5db' : '#5b6472',

    // Sombra: un pelín más intensa porque el fondo es más oscuro y la sombra debe seguir viéndose.
    SHADOW: isDark
      ? '0 14px 38px rgba(0,0,0,0.34)'
      : '0 1px 2px rgba(15,23,42,0.08), 0 12px 28px rgba(15,23,42,0.16)',

    R,
  };
}

// Acentos fijos (no cambian con el tema, igual que en App.jsx los badges de confianza usan tonos fijos).
export const GREEN = '#22c55e';
export const AMBER = '#f5a524';

// Colores de badge por tipo de turno.
export const COLOR_TURNO = {
  M: '#eab308',
  T: '#3b82f6',
  T_ANTICIPADA: '#3b82f6',   // azul, igual que T
  JM: '#b45309',             // ámbar oscuro: se lee como "mañana" pero distinto de M
  JT: '#1d4ed8',             // azul oscuro: se lee como "tarde" pero distinto de T
  N: '#8b5cf6',
  GC: '#6366f1',
  J: '#06b6d4',
  D: '#22c55e',
  V: '#86efac',
  B: '#b8b6b6',
  CAP: '#f97316',
  PS: '#8b5cf6',
  PS_ST: '#8774d1',   // morado más claro que PS, para distinguirlos a simple vista
  PM: '#166534',
  PL: R,
};

export function estiloInput(tema) {
  return {
    width: '100%',
    padding: '10px 12px',
    background: tema.BG3,
    border: `1px solid ${tema.BORDER}`,
    borderRadius: '10px',
    color: tema.TEXT,
    fontSize: '14px',
    boxSizing: 'border-box',
  };
}

export function estiloBotonPrimario(deshabilitado) {
  return {
    padding: '12px',
    background: deshabilitado ? '#555' : R,
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: 700,
    cursor: deshabilitado ? 'not-allowed' : 'pointer',
    opacity: deshabilitado ? 0.6 : 1,
  };
}

export function estiloBotonSecundario(tema) {
  return {
    padding: '12px',
    background: 'transparent',
    color: tema.TEXT2,
    border: `1px solid ${tema.BORDER}`,
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
  };
}