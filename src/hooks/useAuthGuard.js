import { useEffect, useState } from 'react'
import { supabase } from "../supabase.js";

export function useAuthGuard() {
  const [status, setStatus] = useState('loading') // 'loading' | 'approved' | 'pending' | 'revoked' | 'unauthenticated'
  const [isAdmin, setIsAdmin] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        setStatus('unauthenticated')
        return
      }

      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)

      const { data: perfil, error } = await supabase
        .from('perfiles')
        .select('estado, es_admin')
        .eq('id', user.id)
        .single()

      if (error || !perfil) {
        setStatus('unauthenticated')
        return
      }

      setIsAdmin(perfil.es_admin === true)

      if (perfil.es_admin === true || perfil.estado === 'activo') {
        setStatus('approved')
      } else if (perfil.estado === 'pendiente') {
        setStatus('pending')
      } else {
        setStatus('revoked')
      }
    }

    checkAuth()

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        setStatus('unauthenticated')
        setUser(null)
      }
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  return { status, isAdmin, user }
}