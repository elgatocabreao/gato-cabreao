// utils/pdfToImages.js
// Convierte un PDF (subido por el usuario) en un array de imágenes JPEG (una por página),
// todo en el navegador — nada se sube a un servidor propio, solo se procesa localmente antes
// de mandar cada página a la función serverless que llama a Groq.
//
// Requiere el paquete `pdfjs-dist`: `npm install pdfjs-dist`

import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

// Vite empaqueta el worker con el resto del build (gracias al sufijo ?url), así que no depende
// de ningún CDN externo ni de tener la versión exacta disponible ahí fuera.
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
/**
 * @param {File} archivo - el PDF subido por el usuario
 * @param {number} escala - resolución de renderizado (2 suele ser suficiente para OCR)
 * @returns {Promise<string[]>} un array de data URLs (image/jpeg), una por página, en orden
 */
export async function pdfArchivoAImagenes(archivo, escala = 2) {
  const buffer = await archivo.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  const imagenes = [];

  for (let numPagina = 1; numPagina <= pdf.numPages; numPagina++) {
    const pagina = await pdf.getPage(numPagina);
    const viewport = pagina.getViewport({ scale: escala });

    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const contexto = canvas.getContext('2d');

    await pagina.render({ canvasContext: contexto, viewport }).promise;
    imagenes.push(canvas.toDataURL('image/jpeg', 0.92));
  }

  return imagenes;
}

/**
 * Lee un archivo de imagen (jpg/png/webp) como data URL, para el caso en que el usuario
 * suba directamente una foto en vez de un PDF.
 * @param {File} archivo
 * @returns {Promise<string>}
 */
export function imagenArchivoADataUrl(archivo) {
  return new Promise((resolve, reject) => {
    const lector = new FileReader();
    lector.onload = () => resolve(lector.result);
    lector.onerror = () => reject(new Error('No se pudo leer el archivo de imagen'));
    lector.readAsDataURL(archivo);
  });
}
