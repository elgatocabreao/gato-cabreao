// src/rag/embedder.js
// Usa @xenova/transformers para generar embeddings reales (multilingual-e5-small)
import { pipeline } from '@xenova/transformers';

const EMBEDDING_DIM = 384;
let embedder = null;

async function getEmbedder() {
  if (!embedder) {
    try {
      embedder = await pipeline('feature-extraction', 'Xenova/multilingual-e5-small');
    } catch (err) {
      console.error('Error cargando el modelo de embeddings:', err);
      throw err;
    }
  }
  return embedder;
}

export async function warmupEmbedder() {
  try {
    await getEmbedder();
    console.log('✅ Embedder warmup completado');
  } catch (err) {
    console.warn('⚠️ Warmup falló, se reintentará al primer uso:', err);
  }
}

export async function embedQuery(text) {
  try {
    const pipe = await getEmbedder();
    const result = await pipe(text, { pooling: 'mean', normalize: true });
    const embedding = Array.from(result.data);
    return embedding;
  } catch (err) {
    console.error('Error generando embedding:', err);
    // Devuelve un vector de ceros como fallback (pero con advertencia)
    return new Array(EMBEDDING_DIM).fill(0);
  }
}