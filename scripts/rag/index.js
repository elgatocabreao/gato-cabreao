// scripts/rag/index.js
//
// Indexa rag-data/processed/chunks.json en Supabase con embeddings.
// Usa @xenova/transformers en local (sin APIs de pago).
// Modelo: Xenova/multilingual-e5-small (dim 384, multilingüe ES).
//
// Uso:
//   node scripts/rag/index.js
//
// Requiere en .env:
//   SUPABASE_URL=...
//   SUPABASE_SERVICE_ROLE_KEY=...   (NO la anon key, hace falta para insertar)

import 'dotenv/config';
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';
import { pipeline } from '@xenova/transformers';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CHUNKS_PATH = resolve(__dirname, '../../rag-data/processed/chunks.json');
const MODEL = 'Xenova/multilingual-e5-small';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('Faltan variables SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en .env');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: { persistSession: false }
});

// e5 espera el prefijo "passage: " para textos a indexar y "query: " para queries
function asPassage(text) {
  return `passage: ${text}`;
}

async function main() {
  console.log('Cargando chunks...');
  const chunks = JSON.parse(readFileSync(CHUNKS_PATH, 'utf8'));
  console.log(`  ${chunks.length} chunks encontrados.`);

  console.log(`Cargando modelo de embeddings (${MODEL})...`);
  const embedder = await pipeline('feature-extraction', MODEL, { quantized: true });

  console.log('Generando embeddings...');
  const rows = [];
  for (let i = 0; i < chunks.length; i++) {
    const c = chunks[i];
    const out = await embedder(asPassage(c.texto), { pooling: 'mean', normalize: true });
    const embedding = Array.from(out.data);

    rows.push({
      id: c.id,
      tipo: c.tipo ?? null,
      titulo: c.titulo ?? null,
      tema: c.tema ?? null,
      subtema: c.subtema ?? null,
      organo: c.organo ?? null,
      vigente: c.vigente ?? true,
      referencia: c.referencia ?? null,
      url: c.url ?? null,
      texto: c.texto,
      embedding
    });

    if ((i + 1) % 10 === 0 || i === chunks.length - 1) {
      console.log(`  ${i + 1}/${chunks.length}`);
    }
  }

  console.log('Subiendo a Supabase (upsert por id)...');
  const BATCH = 50;
  for (let i = 0; i < rows.length; i += BATCH) {
    const slice = rows.slice(i, i + BATCH);
    const { error } = await supabase
      .from('rag_chunks')
      .upsert(slice, { onConflict: 'id' });
    if (error) {
      console.error('Error subiendo lote:', error);
      process.exit(1);
    }
    console.log(`  subidos ${Math.min(i + BATCH, rows.length)}/${rows.length}`);
  }

  console.log('Listo. Indexación completada.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
