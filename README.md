# El Gato Cabreao

> **English summary:** A web app for a trade union section at a public bus company (Salamanca, Spain). It gives workers a mobile-first dashboard with their collective agreement, shift/schedule books, an AI legal assistant (RAG) over the collective agreement text, and an admin panel for the union delegates. Built with React 19 + Vite and Supabase (Auth, Postgres with RLS, Edge Functions), deployed on Vercel. See installation steps below to adapt it to your own union section or company.

---

## Qué es y qué problema resuelve

**El Gato Cabreao** es una aplicación web pensada para que los trabajadores de una empresa (en origen, Salamanca de Transportes S.A.) tengan en el móvil, en un solo sitio, toda la información que normalmente está dispersa en PDFs, tablones físicos o grupos de WhatsApp:

- El convenio colectivo, consultable artículo a artículo.
- Los horarios y cuadrantes de servicio.
- Un asistente que responde dudas laborales basándose **únicamente** en el texto del convenio.
- Avisos y comunicados de la sección sindical.
- Un canal de contacto directo con los delegados.

El objetivo es reducir la asimetría de información entre la empresa y la plantilla, y dar autonomía a los trabajadores para conocer sus derechos.

## Funciones principales

- **Autenticación de usuarios** (Supabase Auth) para acceder al contenido.
- **Navegador del convenio colectivo** (`src/convenio-articulos`): búsqueda y consulta artículo a artículo.
- **Asistente jurídico con IA (RAG)** (`src/rag`, Edge Function `ask-groq`): responde preguntas sobre el convenio citando el artículo correspondiente, usando búsqueda semántica sobre fragmentos indexados del texto (no un LLM genérico sin contexto).
- **Cuadrante laboral** (`src/cuadrante-laboral`): gestión y consulta de turnos, con soporte de reconocimiento óptico (OCR) para digitalizar cuadrantes en papel/imagen.
- **Libro de horarios** (`src/libro-horarios`): consulta de horarios de las líneas de servicio, por día y variante.
- **Panel de administración** (`src/Admin.jsx`): gestión de usuarios, avisos y contenido para los delegados sindicales.
- **Formulario de contacto** vía EmailJS, para que cualquier trabajador escriba directamente a la sección sindical.

## Descripción de pantallas

> _Añade aquí capturas de pantalla reales (`docs/screenshots/`) de tu despliegue. Se incluyen placeholders de referencia:_

| Pantalla | Descripción |
|---|---|
| **Inicio / Tablón** | Resumen de avisos, accesos rápidos y estado de sesión. |
| **Convenio** | Buscador y lector de artículos del convenio colectivo. |
| **Asistente IA** | Chat que responde preguntas citando el artículo del convenio. |
| **Horarios** | Consulta de líneas, turnos y relevos por día de la semana. |
| **Cuadrante laboral** | Vista de turnos propios, con opción de importar desde foto/OCR. |
| **Panel admin** | Gestión de avisos y usuarios (solo delegados). |

## Stack técnico

- **Frontend:** React 19 + Vite.
- **Backend:** Supabase (PostgreSQL con Row Level Security, Auth, Edge Functions en Deno).
- **IA / RAG:** Embeddings locales con `@xenova/transformers` (modelo `multilingual-e5-small`, gratuito y sin API de pago) + modelo de generación vía Groq Cloud (modelo `openai/gpt-oss-120b` en el momento de escribir esto).
- **Email:** EmailJS para el formulario de contacto, sin backend propio de correo.
- **Despliegue:** Vercel (frontend) + Supabase Cloud (backend), conectados a GitHub para despliegue continuo.

## Requisitos

- Node.js 20+ y `npm`.
- Una cuenta gratuita de [Supabase](https://supabase.com) (para Auth, Postgres y Edge Functions).
- Una cuenta gratuita de [Groq Cloud](https://console.groq.com) (para el modelo del asistente IA).
- Una cuenta gratuita de [EmailJS](https://www.emailjs.com) (opcional, solo si quieres el formulario de contacto funcional).
- La [CLI de Supabase](https://supabase.com/docs/guides/cli) instalada (`npm install -g supabase` o `brew install supabase/tap/supabase`).

## Instalación paso a paso

### 1. Clonar e instalar dependencias

```bash
git clone https://github.com/<tu-usuario>/<tu-repo>.git
cd <tu-repo>
npm install
```

### 2. Crear el proyecto en Supabase

1. Crea un proyecto nuevo en [supabase.com](https://supabase.com).
2. Copia la **Project URL** y la clave **anon/public** desde *Settings → API*.
3. Copia también la clave **service_role** (solo se usa en local/servidor, nunca en el cliente).

### 3. Ejecutar las migraciones SQL

Los esquemas SQL base están en `supabase/*.sql` y en `src/cuadrante-laboral/supabase/*.sql`. Aplícalos desde el **SQL Editor** del panel de Supabase, o con la CLI:

```bash
supabase link --project-ref <tu-project-ref>
supabase db push
```

> Revisa cada archivo `.sql` antes de aplicarlo: están pensados como punto de partida, puede que necesites adaptarlos a tu propio modelo de datos (nombres de turnos, líneas, etc).

### 4. Configurar variables de entorno

Copia `.env.example` a `.env` y `.env.local`, y rellena los valores:

```bash
cp .env.example .env.local
```

- `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`: del paso 2, variables de cliente (van también en Vercel).
- `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY`: solo para scripts locales (indexación RAG). **Nunca las subas a Vercel ni al cliente.**
- `VITE_EMAILJS_*`: credenciales de tu cuenta de EmailJS (opcional).
- `GROQ_API_KEY`: tu clave de Groq Cloud, se configura como *secret* de la Edge Function, no como variable de Vite.

### 5. Desplegar las Edge Functions

```bash
supabase functions deploy ask-groq
supabase functions deploy bus-positions
supabase functions deploy bus-arrivals
supabase secrets set GROQ_API_KEY=tu_clave_aqui
```

### 6. Indexar el asistente RAG

El asistente responde basándose en fragmentos (`chunks`) de tu propio convenio colectivo. Debes generar tu propio `rag-data/processed/chunks.json` a partir de tu convenio (puedes usar `scripts/convenio/extraer.mjs` como punto de partida) y luego indexarlo:

```bash
node scripts/rag/index.js
```

Esto genera los embeddings localmente (gratis, sin llamadas a APIs de pago) y los guarda en la tabla `rag_chunks` de Supabase.

### 7. Arrancar en local

```bash
npm run dev
```

### 8. Desplegar en Vercel

Conecta el repositorio a Vercel, configura las variables `VITE_*` en *Settings → Environment Variables*, y despliega. Las Edge Functions de Supabase se despliegan de forma independiente (paso 5), no a través de Vercel.

## Adaptarlo a otro convenio o sección sindical

Este proyecto se construyó para una sección sindical y una empresa concretas, pero estos módulos están pensados para ser reemplazados:

- **`public/` (PDFs del convenio, horarios, rutas):** sustituye por los documentos de tu propio convenio. Consulta `public/README-DOCUMENTOS.md`.
- **`src/convenio-articulos/constants/`:** regenera con `scripts/convenio/extraer.mjs` apuntando a tu PDF.
- **`src/libro-horarios/`:** sustituye `constants/lineas/*.js` por los horarios reales de tu empresa (el formato de ejemplo incluido sirve de plantilla).
- **`src/rutasBusData.js`:** sustituye por las rutas reales de transporte de personal, si tu empresa las tiene.
- **`src/rag/faq.js` y `rag-data/processed/chunks.json`:** regenera con el contenido de tu propio convenio y revisa que no incluya datos internos no verificables.
- **Branding:** logos en `public/` y colores en los componentes (busca variables como `const R = '#E30613'`).

## ⚠️ Aviso importante sobre el asistente jurídico (IA)

El asistente de preguntas y respuestas **no es asesoramiento legal** y no sustituye a un abogado, graduado social o delegado sindical. Es una herramienta de apoyo que busca en el texto del convenio cargado y genera una respuesta basada en esos fragmentos, pero puede cometer errores de interpretación.

**Toda respuesta debe contrastarse con el texto oficial del convenio colectivo y, ante dudas con impacto real (sanciones, despidos, reclamaciones), consultar siempre con el delegado sindical o un profesional legal.**

## Cómo contribuir

Lee [CONTRIBUTING.md](./CONTRIBUTING.md).

## Seguridad

Si encuentras una vulnerabilidad, consulta [SECURITY.md](./SECURITY.md) antes de abrir un issue público.

## Licencia

Distribuido bajo licencia [MIT](./LICENSE).
