# Cuadrante Laboral Anual — Modelo de datos

## 1. Alcance confirmado

- 4 pestañas: **Calendario**, **Informes**, **Turnos** (catálogo), **Más/Preferencias**.
- La pestaña "Calendario" actual de la app se sustituye íntegramente por este módulo.
- Cada día del cuadrante tiene un **turno oficial** (el del contrato/cuadrante base) y, opcionalmente, un **turno real** distinto por permuta/cambio con un compañero.
- **Regla de oro**: los informes de horas SIEMPRE computan sobre `turnoOficialId`. `turnoRealId` es solo informativo (se pinta como badge secundario en el calendario), nunca entra en el cálculo de horas.
- Subida de foto/PDF del cuadrante → OCR con Groq/Gemini Vision → JSON con `{fecha, sigla}[]` → se resuelve `sigla → turnoId` contra el catálogo de la categoría activa → se escribe en `turnos` (Supabase).
- La categoría profesional se elige de antemano porque cambia los cómputos por defecto (duración de turno, plus de festivo, etc. según convenio).

## 2. Entidades y estado en React

```ts
// ─────────────────────────────────────────────────────────
// 2.1 Categoría profesional (define cómputos por defecto)
// ─────────────────────────────────────────────────────────
type Categoria = {
  id: string;              // 'auxiliar', 'oficial-1', ...
  nombre: string;
  minutosJornadaAnual?: number;   // opcional, para control de cómputo anual
  plusFestivoMinutos?: number;    // minutos extra que el convenio reconoce en festivo
};

// ─────────────────────────────────────────────────────────
// 2.2 Plantilla de turno (catálogo, pestaña "Turnos")
// ─────────────────────────────────────────────────────────
type TurnoPlantilla = {
  id: string;               // uuid o slug estable, ej. 'M', 'T', 'N', 'CAP'
  sigla: string;            // lo que se ve en la celda: 'M', 'T', 'N', 'PS'...
  nombre: string;           // 'Mañana', 'Tarde', 'Noche', 'Permuta Salida'...
  colorHex: string;         // '#5B8DEF' — color base (el tema Vibrante/Pastel deriva de aquí)
  todoElDia: boolean;       // true = Vacaciones/Descanso/Libranza (sin horario)
  horaInicio: string | null;  // '06:50' — null si todoElDia
  horaFin: string | null;     // '15:15' — null si todoElDia
  duracionMinutos: number;    // calculada de horaInicio/horaFin, o fija si todoElDia=false pero cruza medianoche
  categoriaId: string | null; // si el turno solo existe para una categoría concreta
};

// ─────────────────────────────────────────────────────────
// 2.3 Día del cuadrante (tabla Supabase `turnos`)
// ─────────────────────────────────────────────────────────
type DiaCuadrante = {
  id: string;                 // uuid (pk)
  user_id: string;            // fk auth.users
  fecha: string;               // 'YYYY-MM-DD' (unique junto a user_id)
  turnoOficialId: string;      // fk TurnoPlantilla.id — SIEMPRE usado en Informes
  turnoRealId: string | null;  // fk TurnoPlantilla.id — solo si hay permuta/cambio real
  horaInicioManual: string | null;   // override manual si el usuario edita horas puntuales
  horaFinManual: string | null;
  duracionManualMinutos: number | null; // si se rellena, prevalece sobre la plantilla
  notas: string | null;
  origen: 'manual' | 'ocr' | 'importado';
};

// ─────────────────────────────────────────────────────────
// 2.4 Preferencias de UI (pestaña "Más")
// ─────────────────────────────────────────────────────────
type Preferencias = {
  tema: 'vibrante' | 'pastel';
  celdaLinea1: 'titulo' | 'inicio' | 'fin' | 'duracion' | 'icono';
  celdaLinea2: 'ninguno' | 'inicio' | 'fin' | 'duracion' | 'notas';
  destacadoHoy: 'grande' | 'pequeno';
  categoriaActivaId: string;
};

// ─────────────────────────────────────────────────────────
// 2.5 Estado global sugerido (Zustand / Context)
// ─────────────────────────────────────────────────────────
type CuadranteState = {
  categorias: Categoria[];
  turnosPlantillas: Record<string, TurnoPlantilla>; // indexado por id, acceso O(1) en la rejilla
  diasPorFecha: Record<string, DiaCuadrante>;        // indexado por 'YYYY-MM-DD'
  preferencias: Preferencias;
};
```

## 3. Tabla Supabase `turnos`

Ver `supabase/schema.sql`. Puntos clave:
- Índice compuesto `(user_id, fecha)` único → un día = una fila.
- `turno_oficial_id` y `turno_real_id` son FK a una tabla `turnos_plantilla` (catálogo, también por `user_id` para que cada delegación/usuario tenga sus siglas).
- RLS: cada usuario solo lee/escribe sus propias filas (`auth.uid() = user_id`).

## 4. Motor de cómputo por convenio (`utils/convenioHorarios.js`)

La duración de un turno **ya no es un valor fijo de plantilla**: depende de la categoría profesional activa, el tipo de turno y si el día es laborable / sábado / domingo-festivo. Un festivo entre semana se trata igual que un domingo a efectos de horario.

| Categoría | Turnos | Regla |
|---|---|---|
| Agente único/a y Taller | M, T, T* (retirada anticipada) | M: 06:50-15:15 (L-V) · 07:50-15:15 (Sáb) · 09:00-15:15 (Dom/Fest). T: 15:05-23:30 todos los días (15:05-22:20 si hay retirada anticipada de autobuses) |
| Movilidad y control | M, T | M: 06:45-15:20 (L-V) · 07:45-15:20 (Sáb) · 08:55-15:20 (Dom/Fest). T: 15:00-23:35 todos los días |
| Guarda de noche | N | 22:20-07:00 todos los días → 8h40 |
| Guarda-conductor/a | GC | 22:30-05:30 todos los días → 7h |
| Aux. venta (local ininterrumpido 8-21h) | M, T | M: 07:45-14:50 (L-V no festivo) · 08:15-14:50 (Sáb no festivo). T: 14:15-21:20 (L-V no festivo). Sin cómputo definido en domingo/festivo |
| Aux. venta (local interrumpido) — solo personal nuevo/temporal/parcial | J | 09:50-14:00 y 17:00-20:20 (L-V no festivo) → 7h30 |
| Oficina / Administrativo/a | M | 08:00-15:30 (L-V no festivo) → 7h30 |

Turnos universales (cualquier categoría): **D** (Descanso, todo el día, 0 min), **B** (Baja, ver más abajo), **CAP** (Capacitación, sin horario definido por convenio — duración manual).

**Jornada anual de convenio: 1.780 horas efectivas.** Se usa solo como referencia informativa en Informes (barra de progreso), no altera ningún cálculo.

**Plus festivo = remuneración económica, no tiempo.** No se computa como minutos en ningún sitio; `diasFestivosTrabajados` solo cuenta el número de días para que la UI pueda mostrarlo si hace falta.

**Turno "B" (baja):** no tiene horario de reloj: son minutos fijos por tramo del año, calculados por `minutosBaja(fecha)`:
- 1 enero - 30 abril: 5h34 (5h30 en año bisiesto)
- 1 mayo - 31 agosto: 5h28
- 1 septiembre - 31 diciembre: 5h32

**Días sin cómputo definido:** si el convenio no cubre una combinación (p. ej. un aux. de venta con turno de mañana en domingo), `calcularHorarioTurno()` devuelve `null` y `calcularHorasPorRango()` lo aparta en `diasSinComputoDefinido` en vez de sumarlo como 0 silenciosamente — así el usuario los revisa a mano en vez de que el informe cuadre mal sin avisar.

## 5. Flujo OCR (subida de foto/PDF)

1. Usuario sube imagen/PDF del cuadrante ya con su **categoría activa** seleccionada.
2. Cliente convierte a base64 y llama a Groq/Gemini Vision con un prompt que fuerza salida **solo JSON**:
   `[{ "fecha": "2026-08-01", "sigla": "M" }, { "fecha": "2026-08-02", "sigla": "T" }, ...]`
3. Se resuelve cada `sigla` contra `turnosPlantillas` de la categoría activa (si no existe, se pide al usuario que la cree en "Turnos" antes de continuar).
4. Se hace un `upsert` masivo en `turnos` sobre `(user_id, fecha)`, escribiendo siempre en `turno_oficial_id` (el OCR nunca toca `turno_real_id`, que es exclusivo de permutas manuales).

## 6. Integración con tu app (a partir de Auth.jsx y App.jsx)

- Tu `App.jsx` soporta **tema claro/oscuro** (`temaOscuro`) con una paleta propia (distinta de la de `Auth.jsx`, que es fija oscura). Todo el módulo usa ahora `constants/theme.js` → `construirTema(temaOscuro)`, que replica exactamente los tokens de `App.jsx` (`BG`, `BG2`, `BG3`, `BORDER`, `TEXT`, `TEXT2`, `SHADOW`), así que respeta el botón 🌙/☀️ que ya tienes.
- Tu pestaña "calendario" actual renderiza `<Calendario perfil={perfil} temaOscuro={temaOscuro} />`. `components/CuadranteLaboral.jsx` tiene **exactamente la misma firma de props** (`perfil`, `temaOscuro`; usa `perfil.id` como id de usuario, igual que hace `perfiles` en Supabase), así que sustituirlo es un cambio de dos líneas en `App.jsx`:
  ```jsx
  // antes
  import Calendario from './Calendario';
  // ...
  {tab === 'calendario' && <Calendario perfil={perfil} temaOscuro={temaOscuro} />}

  // después (coloca la carpeta cuadrante-laboral/ dentro de src/)
  import CuadranteLaboral from './cuadrante-laboral/components/CuadranteLaboral';
  // ...
  {tab === 'calendario' && <CuadranteLaboral perfil={perfil} temaOscuro={temaOscuro} />}
  ```
- **`CuadranteLaboral.jsx` NO trae su propio nav inferior fijo** — tu `App.jsx` ya tiene uno (con 7 pestañas, incluida "Calendario"). En su lugar, el módulo pinta un sub-nav normal (no fijo) arriba del contenido, con las 4 secciones Calendario/Informes/Turnos/Más, igual de estilo que el selector Iniciar sesión/Solicitar acceso de `Auth.jsx`. El contenedor usa `maxWidth: 760px` y `paddingBottom: 130px`, igual que el resto de tus pestañas (`convenio`, `horarios`, `nomina`), para no quedar tapado por tu nav inferior real.
- **Ruta de `supabase.js`**: en `CuadranteLaboral.jsx` importo `from '../../supabase'`, asumiendo que copias toda la carpeta `cuadrante-laboral/` dentro de `src/` (quedando en `src/cuadrante-laboral/components/CuadranteLaboral.jsx`, dos niveles por debajo de `src/supabase.js`). Si la colocas en otro sitio, ajusta esa ruta.
- Ejecuta `supabase/schema.sql` en tu proyecto antes de usarlo en producción (tablas `turnos` y `preferencias_cuadrante` con RLS; `turnos_plantilla` puedes omitirla, ya no se usa porque el catálogo de turnos ahora es dinámico por convenio).

## 7. Subida de foto/PDF (OCR con Groq Vision)

**Formato soportado**: hojas de cuadrante donde cada mes trae DOS mini-calendarios apilados de 7 columnas (Lu-Do) — arriba las siglas de turno por celda, abajo los números de día — alineados por la misma fila/columna (como las hojas anuales "Grupo Ruiz / Salamanca de Transportes"). En vez de pedirle al modelo de visión que haga el cruce fila↔columna mentalmente (la parte donde más falla un LLM), le pedimos que **transcriba las dos rejillas tal cual las ve** como matrices, y el cruce se hace después en JS de forma determinista (`utils/dualGridParser.js` → `combinarRejillasMes`). Validé esa lógica de cruce contra tu foto de ejemplo antes de entregarla.

- **`api/leer-turno-ocr.js`** (raíz del proyecto, no dentro de `src/`): función serverless de Vercel. Recibe una imagen en base64 + las siglas válidas de la categoría activa, llama a Groq (`qwen/qwen3.6-27b`, su modelo de visión vigente a fecha de julio 2026, con `response_format: json_object`) y devuelve `{meses: [{mes, codigos, dias}]}` — un bloque por cada mes que el modelo detecte en la imagen (una sola foto con los 12 meses, como la tuya, se procesa en una sola llamada). La API key vive solo en el servidor.
  - Groq renueva su catálogo de modelos con frecuencia. Si `qwen/qwen3.6-27b` deja de estar disponible, comprueba https://console.groq.com/docs/vision y cambia `MODEL_VISION` en ese archivo.
- **`utils/dualGridParser.js`**: `indiceDeMes()` reconoce el nombre del mes (tolera variaciones de acentos/mayúsculas) y `procesarMesesDetectados()` cruza las rejillas de cada mes con el año elegido por el usuario, devolviendo pares `{fecha, siglaDetectada}`.
- **`utils/pdfToImages.js`**: convierte un PDF subido en un array de imágenes (una por página) en el navegador, usando `pdfjs-dist` (`npm install pdfjs-dist`). Si el usuario sube una foto normal (jpg/png), se lee directamente como data URL.
- **`utils/ocrClient.js`**: llama a `/api/leer-turno-ocr` desde el cliente.
- **`components/SubirCuadrante.jsx`**: UI de importación — el usuario confirma el año, sube el archivo (una foto con los 12 meses o un PDF de varias páginas), ve una vista previa **editable** (fecha + turno detectado, con desplegable de corrección) antes de guardar nada, y solo al confirmar se hace el upsert masivo en Supabase. Los días con una sigla no reconocida se marcan en ámbar; los bloques de mes cuyo nombre no se reconoce se listan aparte y no se incluyen.
- Se accede desde la pestaña "Turnos" → botón "📷 Importar cuadrante desde foto/PDF".
- El import por OCR solo escribe `turno_oficial_id`: si un día ya tenía una permuta (`turno_real_id`) o notas cargadas manualmente, no se borran.
- Catálogo de turnos actualizado con **V (Vacaciones)**, visto en tu cuadrante de ejemplo — se computa como 0 horas (todo el día), igual que D (Descanso), y no entra en el desglose de Informes.
- Límites de Groq a tener en cuenta: máximo 20 MB por imagen. El tier gratuito permite 30 peticiones/minuto y 14.400/día, de sobra para procesar un cuadrante anual página a página.

### Variables de entorno necesarias en Vercel
- `GROQ_API_KEY` (ya la tienes configurada) — úsala tal cual, sin prefijo `VITE_`, para que solo la vea la función serverless.

## 8. Paso a paso — lo que tienes que hacer tú (yo no puedo hacerlo por ti)

1. **Colocar los archivos en tu repo**: descomprime el zip. La carpeta `cuadrante-laboral/` va dentro de `src/` (quedando `src/cuadrante-laboral/...`); la carpeta `api/` va en la **raíz del proyecto**, al mismo nivel que `src/` (no dentro de `src/`), porque así es como Vercel detecta las funciones serverless.
2. **Instalar la dependencia que falta**: `npm install pdfjs-dist` (para convertir PDFs a imágenes en el navegador). Todo lo demás usa solo React y `@supabase/supabase-js`, que ya tienes.
3. **Ejecutar el SQL**: abre tu proyecto en supabase.com → SQL Editor → pega y ejecuta `cuadrante-laboral/supabase/schema.sql`. Crea las tablas `turnos` y `preferencias_cuadrante` con RLS (puedes omitir `turnos_plantilla`, ya no se usa).
4. **Enganchar el componente en `App.jsx`**: cambia el import de `./Calendario` por `./cuadrante-laboral/components/CuadranteLaboral` y usa `<CuadranteLaboral perfil={perfil} temaOscuro={temaOscuro} />` donde antes estaba `<Calendario ... />` (pestaña `tab === 'calendario'`). Si quieres conservar el `Calendario.jsx` viejo por si acaso, no borres el archivo, simplemente deja de importarlo.
5. **Confirmar la ruta de `supabase.js`**: si al arrancar el proyecto ves un error de import en `CuadranteLaboral.jsx`, ajusta la ruta `'../../supabase'` de la primera línea según dónde hayas colocado la carpeta.
6. **Hacer commit y push a GitHub** (Vercel despliega automáticamente desde ahí, según me dijiste).
7. **Probar en Vercel con tu foto real**: entra con un usuario de prueba, ve a Turnos → "Importar cuadrante desde foto/PDF", confirma el año 2026 y sube la foto. Revisa la vista previa antes de guardar — así verificamos si Groq transcribe bien las dos rejillas de tu formato concreto.
8. **Si la transcripción falla o va mal en algunos meses**: mándame una captura de qué ha detectado mal (o pega el JSON de error si lo ves en la consola del navegador) y ajusto el prompt de `api/leer-turno-ocr.js` con ese caso real. Esta parte necesita ida y vuelta contigo porque yo no puedo ejecutar la llamada real a Groq ni ver cómo responde con tu clave y tu imagen.
9. **Revisar la interpretación de "5,34 horas" del turno B (baja)**: la implementé como horas decimales (5h20 aprox.), derivándolo de que el resto de cifras del convenio (7,08h, 6,58h, 7,5h) coinciden exactamente con restar horas de reloj. Si tu convenio usa otra notación para esa cifra en concreto, dímelo y la corrijo.

