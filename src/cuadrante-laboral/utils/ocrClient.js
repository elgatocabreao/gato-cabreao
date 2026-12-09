// utils/ocrClient.js
// Llama a la función serverless /api/leer-turno-ocr.js (donde vive la clave de Groq).
// El cliente nunca ve GROQ_API_KEY.

/**
 * @param {string} imagenDataUrl - data URL de una página/imagen (image/jpeg o image/png)
 * @param {string[]} siglasValidas - siglas de turno tal como se muestran en la UI (t.sigla), no los ids internos
 * @returns {Promise<{mes: string, codigos: string[][], dias: string[][]}[]>} un bloque por cada mes detectado en la imagen
 */
export async function leerImagenCuadrante(imagenDataUrl, siglasValidas) {
  const respuesta = await fetch('/api/leer-turno-ocr', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imagenBase64: imagenDataUrl, siglasValidas }),
  });

  const data = await respuesta.json();
  if (!respuesta.ok) {
    throw new Error(data?.error || 'Error leyendo la imagen del cuadrante');
  }
  return data.meses ?? [];
}
