import { useState } from 'react';
import { supabase } from './supabase';

const R = '#E30613';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [enviandoReset, setEnviandoReset] = useState(false);
  const [solicitudEnviada, setSolicitudEnviada] = useState(() => {
    try {
      return sessionStorage.getItem('cgt_solicitud_enviada') === '1';
    } catch {
      return false;
    }
  });

  const isDark = true; // El login siempre usará modo oscuro

  // Estilo glassmorphism
  const GLASS_BG = isDark
    ? 'rgba(255, 255, 255, 0.06)'
    : 'rgba(255, 255, 255, 0.7)';

  const GLASS_BORDER = isDark
    ? 'rgba(255, 255, 255, 0.12)'
    : 'rgba(255, 255, 255, 0.3)';

  const GLASS_SHADOW = isDark
    ? '0 8px 32px rgba(0, 0, 0, 0.5)'
    : '0 8px 32px rgba(0, 0, 0, 0.08)';

  const GLASS_BLUR = 'blur(20px)';

  const TEXT = '#f9fafb';
  const TEXT2 = 'rgba(255,255,255,0.45)';

  const BG3 = isDark
    ? 'rgba(255,255,255,0.06)'
    : '#f8fafc';

  const BORDER = isDark
    ? 'rgba(255,255,255,0.06)'
    : '#e5e7eb';

  const glassCardStyle = {
    background: GLASS_BG,
    backdropFilter: GLASS_BLUR,
    WebkitBackdropFilter: GLASS_BLUR,
    border: '1px solid ' + GLASS_BORDER,
    borderRadius: '18px',
    boxShadow: GLASS_SHADOW,
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      setMensaje(
        'Escribe tu email arriba y vuelve a pulsar en "¿Olvidaste tu contraseña?".'
      );
      return;
    }

    setEnviandoReset(true);
    setMensaje('');

    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo: window.location.origin,
      }
    );

    setEnviandoReset(false);

    if (error) {
      setMensaje('Error: ' + error.message);
    } else {
      setMensaje(
        'Te hemos enviado un email con instrucciones para restablecer tu contraseña.'
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje('');
    setCargando(true);

    if (isLogin) {
      // ==========================================
      // INICIAR SESIÓN
      // ==========================================

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password,
      });

      if (error) {
        setMensaje('Error: ' + error.message);
        setCargando(false);
        return;
      }

      // Comprobación de que existe usuario
      const userId = data?.user?.id;

      if (!userId) {
        setMensaje('Error: no se pudo verificar la sesión.');
        await supabase.auth.signOut();
        setCargando(false);
        return;
      }

      // Comprobar estado del perfil
      const { data: perfil, error: perfilError } = await supabase
        .from('perfiles')
        .select('estado')
        .eq('id', userId)
        .single();

      if (perfilError || !perfil) {
        setMensaje(
          'Error: no se pudo verificar tu perfil. Contacta con la sección sindical.'
        );

        await supabase.auth.signOut();
        setCargando(false);
        return;
      }

      // Usuario rechazado
      if (perfil.estado === 'rechazado') {
        setMensaje(
          'Tu solicitud de acceso ha sido rechazada. Contacta con la sección sindical.'
        );

        await supabase.auth.signOut();
        setCargando(false);
        return;
      }

      // Usuario pendiente
      if (perfil.estado !== 'activo') {
        setMensaje(
          'Tu solicitud está pendiente de aprobación por el administrador.'
        );

        await supabase.auth.signOut();
        setCargando(false);
        return;
      }

      // ==========================================
      // Usuario activo
      // Se mantiene la sesión.
      // App.jsx recogerá la sesión.
      // ==========================================

    } else {
      // ==========================================
      // SOLICITAR ACCESO / REGISTRO
      // ==========================================

      if (
        !nombre.trim() ||
        !apellidos.trim() ||
        !email.trim() ||
        !password.trim()
      ) {
        setMensaje('Por favor, rellena todos los campos.');
        setCargando(false);
        return;
      }

      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password: password,
        options: {
          data: {
            nombre: nombre.trim(),
            apellidos: apellidos.trim(),
          },
        },
      });

      if (error) {
        setMensaje('Error: ' + error.message);
        setCargando(false);
        return;
      }

      if (data?.user) {
        // Guardamos el flag ANTES de signOut() en sessionStorage,
        // porque signUp() inicia sesión automáticamente y esto puede
        // hacer que App.jsx desmonte este componente antes de que
        // termine el signOut(). Si eso pasa, la nueva instancia de
        // Auth leerá este flag al montarse y mostrará igualmente
        // la pantalla de confirmación.
        try {
          sessionStorage.setItem('cgt_solicitud_enviada', '1');
        } catch (e) {
          // sessionStorage no disponible; seguimos igualmente
        }

        // El trigger de Supabase crea automáticamente
        // el perfil con estado "pendiente".
        //
        // Cerramos la sesión para que el usuario no entre
        // hasta que el administrador lo apruebe.
        await supabase.auth.signOut();

        // Mostramos la pantalla de confirmación.
        setSolicitudEnviada(true);
      }
    }

    setCargando(false);
  };

  // ==========================================
  // PANTALLA: SOLICITUD ENVIADA
  // ==========================================

  if (solicitudEnviada) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'system-ui',
          padding: '1rem',
          background:
            'linear-gradient(180deg,#0a0204 0%,#0d0306 30%,#0f0408 50%,#0d0306 70%,#0a0204 100%)',
        }}
      >
        <div
          style={{
            ...glassCardStyle,
            padding: '2rem',
            maxWidth: '440px',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          {/* Logo */}
          <div
            style={{
              width: '90px',
              height: '90px',
              borderRadius: '50%',
              background: '#ffffff',
              padding: '4px',
              marginBottom: '20px',
              boxShadow: `0 0 20px ${R}60, 0 0 40px ${R}30, 0 0 60px ${R}10`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img
              src="/cgt-loading.png"
              alt="Logo CGT Bus 3D"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                objectFit: 'cover',
              }}
            />
          </div>

          {/* Icono de confirmación */}
          <div
            style={{
              width: '58px',
              height: '58px',
              borderRadius: '50%',
              background: 'rgba(34, 197, 94, 0.15)',
              border: '2px solid rgba(34, 197, 94, 0.5)',
              color: '#22c55e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '30px',
              fontWeight: 700,
              marginBottom: '18px',
            }}
          >
            ✓
          </div>

          <h1
            style={{
              fontWeight: 900,
              fontSize: '24px',
              color: TEXT,
              margin: '0 0 12px 0',
            }}
          >
            Solicitud enviada
          </h1>

          <p
            style={{
              fontSize: '15px',
              color: TEXT,
              lineHeight: '1.6',
              margin: '0 0 10px 0',
            }}
          >
            Hemos recibido correctamente tu solicitud de acceso.
          </p>

          <p
            style={{
              fontSize: '14px',
              color: TEXT2,
              lineHeight: '1.6',
              margin: '0 0 24px 0',
            }}
          >
            Tu cuenta queda pendiente de aprobación.
            <br />
            Un administrador debe aprobarla antes de que puedas
            acceder a la aplicación.
          </p>

          <div
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '20px',
              borderRadius: '10px',
              background: 'rgba(227, 6, 19, 0.08)',
              border: '1px solid rgba(227, 6, 19, 0.18)',
              color: TEXT2,
              fontSize: '13px',
              lineHeight: '1.5',
            }}
          >
            Cuando tu solicitud sea aprobada podrás iniciar sesión
            con el email y contraseña que acabas de registrar.
          </div>

          <button
            type="button"
            onClick={() => {
              try {
                sessionStorage.removeItem('cgt_solicitud_enviada');
              } catch (e) {
                // sessionStorage no disponible; seguimos igualmente
              }
              setSolicitudEnviada(false);
              setIsLogin(true);
              setMensaje('');
              setPassword('');
            }}
            style={{
              width: '100%',
              padding: '12px 20px',
              background: R,
              color: '#ffffff',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '15px',
              fontWeight: 700,
            }}
          >
            Volver al inicio de sesión
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // LOGIN / REGISTRO NORMAL
  // ==========================================

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui',
        padding: '1rem',
        background:
          'linear-gradient(180deg,#0a0204 0%,#0d0306 30%,#0f0408 50%,#0d0306 70%,#0a0204 100%)',
      }}
    >
      <div
        style={{
          ...glassCardStyle,
          padding: '2rem',
          maxWidth: '440px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* LOGO */}
        <div
          style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            background: '#ffffff',
            padding: '4px',
            marginBottom: '16px',
            boxShadow: `0 0 20px ${R}60, 0 0 40px ${R}30, 0 0 60px ${R}10`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src="/cgt-loading.png"
            alt="Logo CGT Bus 3D"
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* TEXTO */}
        <h1
          style={{
            fontWeight: 900,
            fontSize: '22px',
            color: TEXT,
            margin: '0 0 4px 0',
            letterSpacing: '-0.3px',
          }}
        >
          CGT Bus <span style={{ color: R }}>Salamanca</span>
        </h1>

        <p
          style={{
            fontSize: '12px',
            color: TEXT2,
            margin: '0 0 24px 0',
          }}
        >
          Seccion Sindical - Salamanca de Transportes SA
        </p>

        {/* SELECTOR LOGIN / REGISTRO */}
        <div
          style={{
            display: 'flex',
            background: BG3,
            borderRadius: '10px',
            padding: '4px',
            marginBottom: '24px',
            width: '100%',
          }}
        >
          <button
            type="button"
            onClick={() => {
              setIsLogin(true);
              setMensaje('');
            }}
            style={{
              flex: 1,
              padding: '8px',
              border: 'none',
              borderRadius: '8px',
              background: isLogin ? R : 'transparent',
              color: isLogin ? '#ffffff' : TEXT2,
              fontWeight: isLogin ? 700 : 500,
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            Iniciar sesion
          </button>

          <button
            type="button"
            onClick={() => {
              setIsLogin(false);
              setMensaje('');
            }}
            style={{
              flex: 1,
              padding: '8px',
              border: 'none',
              borderRadius: '8px',
              background: !isLogin ? R : 'transparent',
              color: !isLogin ? '#ffffff' : TEXT2,
              fontWeight: !isLogin ? 700 : 500,
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            Solicitar acceso
          </button>
        </div>

        {/* FORMULARIO */}
        <form
          onSubmit={handleSubmit}
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          {!isLogin && (
            <>
              <input
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Nombre"
                style={{
                  width: '100%',
                  padding: '10px',
                  background: BG3,
                  border: '1px solid ' + BORDER,
                  borderRadius: '8px',
                  color: TEXT,
                  fontSize: '14px',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />

              <input
                value={apellidos}
                onChange={(e) => setApellidos(e.target.value)}
                placeholder="Apellidos"
                style={{
                  width: '100%',
                  padding: '10px',
                  background: BG3,
                  border: '1px solid ' + BORDER,
                  borderRadius: '8px',
                  color: TEXT,
                  fontSize: '14px',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
            </>
          )}

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            style={{
              width: '100%',
              padding: '10px',
              background: BG3,
              border: '1px solid ' + BORDER,
              borderRadius: '8px',
              color: TEXT,
              fontSize: '14px',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={
              isLogin
                ? 'Contrasena'
                : 'Contrasena (minimo 6 caracteres)'
            }
            required
            minLength={6}
            style={{
              width: '100%',
              padding: '10px',
              background: BG3,
              border: '1px solid ' + BORDER,
              borderRadius: '8px',
              color: TEXT,
              fontSize: '14px',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />

          {/* RECUPERAR CONTRASEÑA */}
          {isLogin && (
            <div
              onClick={
                enviandoReset ? undefined : handleForgotPassword
              }
              style={{
                textAlign: 'right',
                fontSize: '12px',
                color: TEXT2,
                marginTop: '-4px',
                cursor: enviandoReset ? 'default' : 'pointer',
              }}
            >
              <span>
                {enviandoReset
                  ? 'Enviando...'
                  : '¿Olvidaste tu contraseña?'}
              </span>
            </div>
          )}

          {/* MENSAJE */}
          {mensaje && (
            <div
              style={{
                fontSize: '13px',
                color: mensaje.includes('Error')
                  ? '#ff6b6b'
                  : '#22c55e',
                background: 'rgba(255,255,255,0.05)',
                padding: '8px',
                borderRadius: '8px',
                textAlign: 'center',
              }}
            >
              {mensaje}
            </div>
          )}

          {/* BOTÓN */}
          <button
            type="submit"
            disabled={cargando}
            style={{
              marginTop: '8px',
              width: '100%',
              padding: '12px',
              background: R,
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '15px',
              fontWeight: 700,
              cursor: cargando ? 'default' : 'pointer',
              opacity: cargando ? 0.7 : 1,
            }}
          >
            {cargando
              ? 'Procesando...'
              : isLogin
                ? 'Entrar'
                : 'Solicitar'}
          </button>
        </form>
      </div>
    </div>
  );
}