import { useAuthGuard } from "../hooks/useAuthGuard.js";

export function ProtectedRoute({ children }) {
  const { status } = useAuthGuard()

  if (status === 'loading') {
    return <div style={{ padding: 40, textAlign: 'center' }}>Cargando...</div>
  }

  if (status === 'unauthenticated') {
    return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        <h2>No has iniciado sesión</h2>
        <p>Por favor, inicia sesión para acceder a la aplicación.</p>
      </div>
    )
  }

  if (status === 'pending') {
    return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        <h2>Cuenta pendiente de aprobación</h2>
        <p>Tu solicitud está siendo revisada por un administrador. Te notificaremos cuando sea aprobada.</p>
      </div>
    )
  }

  if (status === 'revoked') {
    return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        <h2>Acceso revocado</h2>
        <p>Tu acceso a la aplicación ha sido desactivado. Contacta con el administrador si crees que es un error.</p>
      </div>
    )
  }

  return children
}