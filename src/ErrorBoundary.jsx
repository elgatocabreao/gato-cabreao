import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary capturó un error:', error, errorInfo);
  }

  handleRetry = () => {
    // Recarga completa de la página para forzar la descarga de nuevos chunks
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      // Estilos adaptables al tema oscuro
      const isDark = this.props.temaOscuro !== undefined ? this.props.temaOscuro : true;
      const bg = isDark ? 'rgba(10, 10, 10, 0.95)' : '#ffffff';
      const text = isDark ? '#f9fafb' : '#111827';
      const border = isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb';

      return (
        <div style={{
          padding: '2rem',
          textAlign: 'center',
          background: bg,
          border: '1px solid ' + border,
          borderRadius: '18px',
          maxWidth: '480px',
          margin: '2rem auto',
          boxShadow: isDark ? '0 12px 40px rgba(0,0,0,0.6)' : '0 8px 24px rgba(0,0,0,0.08)',
        }}>
          <div style={{ fontSize: '48px', marginBottom: '8px' }}>⚠️</div>
          <h3 style={{ color: text, marginBottom: '4px' }}>No se pudo cargar este módulo</h3>
          <p style={{ color: isDark ? 'rgba(255,255,255,0.6)' : '#6b7280', fontSize: '14px' }}>
            {this.state.error?.message || 'Error de red o caché'}
          </p>
          <button
            onClick={this.handleRetry}
            style={{
              marginTop: '16px',
              padding: '10px 24px',
              background: '#E30613',
              color: '#fff',
              border: 'none',
              borderRadius: '50px',
              fontSize: '14px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Reintentar (recargar página)
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}