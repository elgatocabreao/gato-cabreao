// src/libro-horarios/utils/avisosError.js
//
// Envío de avisos de error en los horarios con soporte offline (cola en localStorage).
// Si el conductor está sin cobertura (en túnel, cocheras, etc.), el reporte se encola
// localmente y se envía de forma transparente en cuanto vuelve la conexión.

import { supabase } from '../../supabase';

const STORAGE_KEY = 'cola_errores_libro_horarios';

function leerCola() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function guardarCola(cola) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cola));
  } catch (err) {
    console.error('Error guardando cola offline de errores:', err);
  }
}

/**
 * Intenta sincronizar todos los reportes pendientes guardados en localStorage.
 */
export async function sincronizarColaErrores() {
  if (typeof navigator !== 'undefined' && !navigator.onLine) return { enviados: 0 };
  const cola = leerCola();
  if (cola.length === 0) return { enviados: 0 };

  const pendientes = [];
  let enviados = 0;

  for (const item of cola) {
    try {
      const payload = { ...item, enviado_offline: true };
      const { error } = await supabase.from('errores_libro_horarios').insert(payload);
      if (error) {
        pendientes.push(item);
      } else {
        enviados++;
      }
    } catch {
      pendientes.push(item);
    }
  }

  guardarCola(pendientes);
  return { enviados, restantes: pendientes.length };
}

// Sincronizar automáticamente en cuanto se recupere la conexión a internet
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    sincronizarColaErrores().catch(() => {});
  });
}

/**
 * Función principal usada por AvisarError.jsx:
 * @param {object} datos - { linea, dia, servicio, orden, vista, sc, tipo, dato, mensaje }
 * @returns {Promise<{ estado: 'enviado' | 'pendiente', error?: string }>}
 */
export async function enviarAviso(datos) {
  const { data: authData } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }));
  const userId = authData?.user?.id ?? null;

  const fila = {
    user_id: userId,
    linea: datos.linea ? String(datos.linea) : null,
    dia: datos.dia ? String(datos.dia) : null,
    servicio: datos.servicio ? String(datos.servicio) : null,
    orden: datos.orden != null ? Number(datos.orden) : null,
    vista: ['horarios', 'recorrido', 'especial'].includes(datos.vista) ? datos.vista : null,
    sc: datos.sc ? String(datos.sc) : null,
    tipo: datos.tipo,
    dato: datos.dato || null,
    mensaje: datos.mensaje,
    ocurrido_en: new Date().toISOString(),
    version_app: import.meta.env.VITE_APP_VERSION || '2.0.95',
    enviado_offline: false,
  };

  // Si no hay conexión o no hay usuario autenticado activo
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    const cola = leerCola();
    cola.push(fila);
    guardarCola(cola);
    return { estado: 'pendiente' };
  }

  try {
    const { error } = await supabase.from('errores_libro_horarios').insert(fila);
    if (error) {
      // Guardar en cola si falla por cualquier razón
      const cola = leerCola();
      cola.push(fila);
      guardarCola(cola);
      return { estado: 'pendiente', error: error.message };
    }
    return { estado: 'enviado' };
  } catch (err) {
    const cola = leerCola();
    cola.push(fila);
    guardarCola(cola);
    return { estado: 'pendiente', error: err?.message };
  }
}

// Alias por compatibilidad
export const enviarAvisoError = enviarAviso;
