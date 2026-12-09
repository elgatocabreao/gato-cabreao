import { supabase } from '../lib/supabase'

const EDGE_URL = import.meta.env.VITE_SUPABASE_URL + '/functions/v1/ask-groq'

export async function askGroq(prompt) {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) throw new Error('Inicia sesion')

  const res = await fetch(EDGE_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${session.access_token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ prompt })
  })

  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Error desconocido')
  return data.response
}