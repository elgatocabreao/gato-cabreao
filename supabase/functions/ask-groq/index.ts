// supabase/functions/ask-groq/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

const GROQ_API_KEY = Deno.env.get('GROQ_API_KEY') || ''
const MODEL = 'openai/gpt-oss-120b'
const SUPABASE_URL = Deno.env.get('SUPABASE_URL') || ''
const SUPABASE_ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY') || ''

const RATE_LIMIT_MAX = 20
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000 // 1 hora

// Rate limiting persistente vía tabla `rate_limits` en Supabase
async function isRateLimited(authHeader: string, userId: string): Promise<boolean> {
  const windowStartIso = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString()

  const countRes = await fetch(
    `${SUPABASE_URL}/rest/v1/rate_limits?user_id=eq.${userId}&created_at=gte.${windowStartIso}&select=id`,
    {
      headers: {
        'Authorization': authHeader,
        'apikey': SUPABASE_ANON_KEY,
        'Prefer': 'count=exact'
      }
    }
  )

  if (!countRes.ok) {
    // Si falla la consulta de conteo, no bloqueamos al usuario por un fallo nuestro,
    // pero lo dejamos en el log para poder revisarlo.
    console.error('rate_limits count check failed:', countRes.status, await countRes.text())
    return false
  }

  const contentRange = countRes.headers.get('content-range') // formato "0-4/5"
  const total = contentRange ? parseInt(contentRange.split('/')[1] || '0', 10) : (await countRes.json()).length

  if (total >= RATE_LIMIT_MAX) return true

  // Registrar esta consulta
  const insertRes = await fetch(`${SUPABASE_URL}/rest/v1/rate_limits`, {
    method: 'POST',
    headers: {
      'Authorization': authHeader,
      'apikey': SUPABASE_ANON_KEY,
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal'
    },
    body: JSON.stringify({ user_id: userId })
  })

  if (!insertRes.ok) {
    console.error('rate_limits insert failed:', insertRes.status, await insertRes.text())
  }

  return false
}

// Registro de consumo de tokens en la tabla ai_usage_log.
// No bloquea ni afecta la respuesta al usuario si falla: solo se loguea el error.
async function logAiUsage(
  authHeader: string,
  userId: string,
  usage: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number } | undefined
) {
  if (!usage) return

  try {
    const insertRes = await fetch(`${SUPABASE_URL}/rest/v1/ai_usage_log`, {
      method: 'POST',
      headers: {
        'Authorization': authHeader,
        'apikey': SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({
        user_id: userId,
        tipo: 'chat',
        modelo: MODEL,
        tokens_prompt: usage.prompt_tokens || 0,
        tokens_completion: usage.completion_tokens || 0,
        tokens_total: usage.total_tokens || 0
      })
    })

    if (!insertRes.ok) {
      console.error('ai_usage_log insert failed:', insertRes.status, await insertRes.text())
    }
  } catch (err) {
    console.error('ai_usage_log insert threw:', err)
  }
}

serve(async (req) => {
  // CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'authorization, content-type, x-client-info',
      }
    })
  }

  try {
    const authHeader = req.headers.get('authorization')
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'No autorizado. Inicia sesion.' }), {
        status: 401,
        headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }
      })
    }

    // Verificar token con Supabase Auth
    const verifyRes = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: { 'Authorization': authHeader, 'apikey': SUPABASE_ANON_KEY }
    })

    if (!verifyRes.ok) {
      return new Response(JSON.stringify({ error: 'Sesion invalida.' }), {
        status: 401,
        headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }
      })
    }

    const user = await verifyRes.json()
    const userId = user.id

    if (!userId) {
      return new Response(JSON.stringify({ error: 'Usuario no valido.' }), {
        status: 401,
        headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }
      })
    }

    // Verificar perfil (estado, admin)
    const perfilRes = await fetch(`${SUPABASE_URL}/rest/v1/perfiles?id=eq.${userId}&select=estado,es_admin`, {
      headers: {
        'Authorization': authHeader,
        'apikey': SUPABASE_ANON_KEY,
        'Content-Type': 'application/json'
      }
    })

    if (!perfilRes.ok) {
      return new Response(JSON.stringify({ error: 'Error verificando perfil.' }), {
        status: 500,
        headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }
      })
    }

    const perfiles = await perfilRes.json()
    const perfil = perfiles[0]

    if (!perfil) {
      return new Response(JSON.stringify({ error: 'Perfil no encontrado.' }), {
        status: 403,
        headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }
      })
    }

    if (perfil.estado !== 'activo' && perfil.es_admin !== true) {
      const msg = perfil.estado === 'pendiente'
        ? 'Tu cuenta esta pendiente de aprobacion por un administrador.'
        : 'Tu acceso ha sido revocado. Contacta con el administrador.'

      return new Response(JSON.stringify({ error: msg }), {
        status: 403,
        headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }
      })
    }

    // Rate limiting (persistente en Supabase)
    if (await isRateLimited(authHeader, userId)) {
      return new Response(JSON.stringify({
        error: 'Has alcanzado el limite de 5 consultas por hora. Espera un poco.'
      }), {
        status: 429,
        headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }
      })
    }

    const body = await req.json()
    const prompt = body.prompt
    const contextoExterno = body.context

        if (prompt.length > 12000) {
      return new Response(JSON.stringify({ error: 'Maximo 12000 caracteres.' }), {
        status: 400,
        headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }
      })
    }

    // NOTA: este slice(0, 12000) coincide ahora con el límite validado arriba.
    // Antes recortaba a 4000 pese a permitir hasta 8000, truncando en
    // silencio las fuentes más largas del prompt (bug corregido).
    const sanitized = prompt
      .replace(/<\|system\|>/gi, '[system]')
      .replace(/<\|user\|>/gi, '[user]')
      .replace(/<\|assistant\|>/gi, '[assistant]')
      .replace(/ignore (all |previous )?instructions/gi, '[redacted]')
      .slice(0, 12000)

    // El prompt ya viene completamente instruido desde src/rag/prompt.js
    // (tono Alex, reglas de fuentes, estructura). Aquí solo reforzamos
    // brevemente el rol para no duplicar ni contradecir esas instrucciones.
    const systemPrompt = `Eres Alex, un asistente jurídico-laboral cercano para trabajadores de Salamanca de Transportes, S.A. (ST). Sigue exactamente las instrucciones y el tono que ya vienen en el mensaje del usuario; no impongas una estructura distinta.`
    const finalPrompt = sanitized

    // Timeout de 30 segundos
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    let groqRes: Response
    try {
      groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: finalPrompt }
          ],
          temperature: 0.3,
          max_tokens: 2048
        }),
        signal: controller.signal
      });
    } catch (fetchErr) {
      clearTimeout(timeoutId);
      const isAbort = fetchErr instanceof Error && fetchErr.name === 'AbortError'
      console.error('Groq fetch failed:', { model: MODEL, userId, reason: isAbort ? 'timeout (30s)' : String(fetchErr) })
      return new Response(JSON.stringify({
        error: isAbort ? 'El servicio de IA tardó demasiado en responder. Intenta de nuevo.' : 'No se pudo contactar con el servicio de IA.'
      }), {
        status: 504,
        headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }
      })
    }

    clearTimeout(timeoutId);

    if (!groqRes.ok) {
      const errText = await groqRes.text()
      // Log específico: modelo usado + código de estado, para detectar rápido
      // si Groq cambió/retiró el modelo, si es un 429 de cuota, o cualquier otra cosa.
      console.error('Groq error:', { model: MODEL, status: groqRes.status, userId, body: errText })

      if (groqRes.status === 429) {
        return new Response(JSON.stringify({
          error: 'El servicio de IA está muy ocupado. Intenta en unos minutos.'
        }), {
          status: 503,
          headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }
        })
      }

      if (groqRes.status === 404 || groqRes.status === 400) {
        // Muy probablemente el modelo fue retirado/renombrado por Groq (ya pasó antes con llama-3.2-3b-instruct)
        return new Response(JSON.stringify({
          error: 'El asistente no está disponible ahora mismo. Ya se ha registrado el problema.'
        }), {
          status: 502,
          headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }
        })
      }

      return new Response(JSON.stringify({ error: 'Error del servicio de IA.' }), {
        status: 502,
        headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }
      })
    }

    const groqData = await groqRes.json()
    const content = groqData.choices?.[0]?.message?.content || ''

    // Registrar consumo de tokens (no bloquea la respuesta si falla)
    await logAiUsage(authHeader, userId, groqData.usage)

    const safeContent = content
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')

    return new Response(JSON.stringify({ response: safeContent }), {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      }
    })

  } catch (err) {
    console.error('Edge function error:', err)
    return new Response(JSON.stringify({ error: 'Error interno. Intenta más tarde.' }), {
      status: 500,
      headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }
    })
  }
})