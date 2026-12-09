// Categorías con sistema de elección de línea/vacaciones por grupo-letra-orden.
// Usado por CuadranteLaboral.jsx (para mostrar ControlLineasVacaciones) e
// InformesView.jsx (para mostrar el histórico). Único punto de mantenimiento:
// cuando el sistema de fin de semana/festivo esté listo, añadir su id aquí.
//
// 'agente-unico' es el id real que usan los cuadrantes en Supabase para
// "Agente único/a oficial 1ª" (ver CATEGORIAS en convenioHorarios.js).
export const CATEGORIAS_CON_ELECCIONES = new Set(['agente-unico']);