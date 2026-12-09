import { useState, useEffect, useRef } from 'react';
import { supabase } from './supabase';
import {
  FaInfoCircle, FaUserFriends,
  FaBullhorn, FaClock,
  FaMoon, FaFont,
  FaLock,
  FaTrashAlt, FaSignOutAlt, FaTimes,
  FaUpload, FaCogs, FaUserCircle, FaChevronRight,
  FaUserEdit
} from 'react-icons/fa';

const ToggleSwitch = ({ active, onChange, offColor }) => (
  <div
    onClick={onChange}
    style={{
      width: '44px', height: '24px', borderRadius: '50px',
      background: active ? '#E30613' : offColor,
      cursor: 'pointer', position: 'relative', transition: 'all 0.2s ease',
      flexShrink: 0
    }}
  >
    <div style={{
      width: '18px', height: '18px', borderRadius: '50px',
      background: '#ffffff', position: 'absolute', top: '3px',
      left: active ? '23px' : '3px', transition: 'all 0.2s ease',
      boxShadow: '0 1px 3px rgba(0,0,0,0.3)'
    }} />
  </div>
);

const ChevronRight = ({ color }) => (
  <FaChevronRight style={{ color, marginLeft: 'auto', flexShrink: 0 }} />
);

export default function Ajustes({ perfil, temaOscuro, setTemaOscuro, onChangePassword, onCerrarSesion, version, onAdmin, onNavigate }) {
  const isDark = temaOscuro;

  const TEXT = isDark ? '#f9fafb' : '#111827';
  const TEXT2 = isDark ? 'rgba(255,255,255,0.45)' : '#6b7280';
  const TEXT3 = isDark ? 'rgba(255,255,255,0.25)' : '#9ca3af';
  const GLASS_BG = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.7)';
  const GLASS_BORDER = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.3)';
  const GLASS_SHADOW = isDark ? '0 4px 16px rgba(0, 0, 0, 0.4)' : '0 4px 16px rgba(0, 0, 0, 0.05)';
  const GLASS_BLUR = 'blur(20px)';
  const BORDER = isDark ? 'rgba(255,255,255,0.06)' : '#e5e7eb';
  const R = '#E30613';

  const ICON_BG = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)';
  const ICON_BG_RED = isDark ? 'rgba(227,6,19,0.15)' : 'rgba(227,6,19,0.10)';
  const BTN_BG = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.06)';
  const TOGGLE_OFF = isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.18)';
  const CHEVRON_COLOR = isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)';

  const esAdmin = perfil?.es_admin === true;

  const [alertasOn, setAlertasOn] = useState(() => localStorage.getItem('cgt_alertas') === 'true');
  const [recordatoriosOn, setRecordatoriosOn] = useState(() => localStorage.getItem('cgt_recordatorios') === 'true');
  const [cargandoAvatar, setCargandoAvatar] = useState(false);
  const [mostrarSelectorAvatar, setMostrarSelectorAvatar] = useState(false);
  const [mostrarQuienesSomos, setMostrarQuienesSomos] = useState(false);
  const [mostrarAfiliados, setMostrarAfiliados] = useState(false);

  const [mostrarCambiarNombre, setMostrarCambiarNombre] = useState(false);
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [guardandoNombre, setGuardandoNombre] = useState(false);

  const inputArchivoRef = useRef(null);

  const [fuenteTam, setFuenteTam] = useState(() => {
    const saved = localStorage.getItem('cgt_font_size');
    return saved ? parseInt(saved, 10) : 16;
  });

  useEffect(() => {
    document.documentElement.style.fontSize = fuenteTam + 'px';
    localStorage.setItem('cgt_font_size', String(fuenteTam));
  }, [fuenteTam]);

  const ajustarFuente = (delta) => {
    setFuenteTam(prev => {
      const nuevo = Math.min(22, Math.max(12, prev + delta));
      return nuevo;
    });
  };

  const [temaSeleccionado, setTemaSeleccionado] = useState(() => {
    const saved = localStorage.getItem('cgt_theme_mode');
    if (saved) return saved;
    return temaOscuro ? 'oscuro' : 'claro';
  });

  useEffect(() => {
    if (temaSeleccionado !== 'sistema') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (e) => setTemaOscuro(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [temaSeleccionado, setTemaOscuro]);

  const cambiarTema = (nuevoTema) => {
    setTemaSeleccionado(nuevoTema);
    localStorage.setItem('cgt_theme_mode', nuevoTema);

    if (nuevoTema === 'sistema') {
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      setTemaOscuro(media.matches);
    } else {
      setTemaOscuro(nuevoTema === 'oscuro');
    }
  };

  const limpiarCache = () => {
    if (window.confirm('¿Estás seguro de que quieres borrar todos los datos guardados de la aplicación? Se recargará la página.')) {
      localStorage.clear();
      sessionStorage.clear();
      window.location.reload();
    }
  };

  const handleAvatarClick = () => setMostrarSelectorAvatar(true);

  const extensionDesdeBlob = (blob, fallback = 'jpg') => {
    const tipo = blob.type || '';
    if (tipo.includes('png')) return 'png';
    if (tipo.includes('webp')) return 'webp';
    if (tipo.includes('svg')) return 'svg';
    if (tipo.includes('jpeg') || tipo.includes('jpg')) return 'jpg';
    return fallback;
  };

  const subirAvatarBlob = async (blob) => {
    setCargandoAvatar(true);
    setMostrarSelectorAvatar(false);
    try {
      const extension = extensionDesdeBlob(blob);
      const nombreArchivo = `${perfil.id}-avatar-${Date.now()}.${extension}`;
      const { error: uploadError } = await supabase.storage.from('avatars').upload(nombreArchivo, blob, { cacheControl: '3600', upsert: true, contentType: blob.type || undefined });
      if (uploadError) throw uploadError;
      const { data: urlData } = supabase.storage.from('avatars').getPublicUrl(nombreArchivo);
      const avatarUrl = urlData.publicUrl;
      const { error: updateError } = await supabase.from('perfiles').update({ avatar_url: avatarUrl }).eq('id', perfil.id);
      if (updateError) throw updateError;
      alert('¡Avatar actualizado con éxito! La página se recargará.');
      window.location.reload();
    } catch (error) {
      alert('Error al actualizar el avatar: ' + error.message);
    } finally {
      setCargandoAvatar(false);
    }
  };

  const subirAvatarPorUrl = async (url) => {
    setCargandoAvatar(true);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('No se pudo cargar la imagen del avatar');
      const blob = await response.blob();
      await subirAvatarBlob(blob);
    } catch (error) {
      setCargandoAvatar(false);
      alert('Error al actualizar el avatar: ' + error.message);
    }
  };

  const handleArchivoPersonalizado = async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecciona un archivo de imagen válido.');
      return;
    }
    const MAX_MB = 5;
    if (file.size > MAX_MB * 1024 * 1024) {
      alert(`La imagen no puede superar los ${MAX_MB} MB.`);
      return;
    }
    setMostrarSelectorAvatar(false);
    await subirAvatarBlob(file);
  };

  const solicitarPermisoNotificaciones = () => {
    if (!('Notification' in window)) {
      alert('Este navegador no soporta notificaciones de escritorio.');
      return;
    }
    if (Notification.permission !== 'granted' && Notification.permission !== 'denied') {
      Notification.requestPermission().then(perm => {
        if (perm === 'granted') console.log('Permiso de notificaciones concedido.');
      });
    }
  };

  const abrirCambiarNombre = () => {
    setNuevoNombre(perfil?.nombre_saludo || '');
    setMostrarCambiarNombre(true);
  };

  const guardarNombre = async () => {
    const limpio = (nuevoNombre || '').trim();
    if (!limpio) {
      alert('El nombre no puede estar vacío.');
      return;
    }
    if (limpio === (perfil?.nombre_saludo || '')) {
      setMostrarCambiarNombre(false);
      return;
    }

    setGuardandoNombre(true);
    try {
      const { error } = await supabase
        .from('perfiles')
        .update({ nombre_saludo: limpio })
        .eq('id', perfil.id);
      if (error) throw error;

      alert('Nombre actualizado. La página se recargará.');
      window.location.reload();
    } catch (e) {
      alert('Error al actualizar el nombre: ' + (e.message || 'desconocido'));
    } finally {
      setGuardandoNombre(false);
    }
  };

  const glassCardStyle = {
    background: GLASS_BG,
    backdropFilter: GLASS_BLUR,
    WebkitBackdropFilter: GLASS_BLUR,
    border: '1px solid ' + GLASS_BORDER,
    borderRadius: '18px',
    boxShadow: GLASS_SHADOW,
  };

  const seccionTitulo = (texto) => (
    <div style={{ fontSize: '11px', color: TEXT3, fontWeight: 700, letterSpacing: '0.08em', marginBottom: '12px', textTransform: 'uppercase' }}>{texto}</div>
  );

  const AVATAR_PREDETERMINADOS = [
    { seed: 'Bob Esponja', url: '/avatars/bob-esponja.png' },
    { seed: 'Patricio', url: '/avatars/patricio.png' },
    { seed: 'Calamardo', url: '/avatars/calamardo.png' },
    { seed: 'Don Cangrejo', url: '/avatars/don-cangrejo.png' },
    { seed: 'Arenita', url: '/avatars/arenita.png' },
    { seed: 'Gary', url: '/avatars/gary.png' },
  ];

  const FilaOpcion = ({ icono, label, sublabel, valorDerecha, onClick, children, peligro, colorIcono, fondoRojo, ultimo }) => {
    const usarRojo = peligro || colorIcono === R;
    const bgIcono = usarRojo ? ICON_BG_RED : ICON_BG;
    const colorIco = peligro ? R : (colorIcono || TEXT2);
    const colorLabel = peligro ? R : TEXT;

    const bgFila = fondoRojo
      ? (isDark ? 'rgba(227,6,19,0.18)' : 'rgba(227,6,19,0.10)')
      : 'transparent';

    return (
      <div
        onClick={onClick}
        style={{
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          cursor: onClick ? 'pointer' : 'default',
          borderBottom: ultimo ? 'none' : '1px solid ' + BORDER,
          background: bgFila,
        }}
      >
        <div style={{
          width: '32px', height: '32px', borderRadius: '50%',
          background: bgIcono,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '18px', flexShrink: 0, color: colorIco
        }}>
          {icono}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '14px', fontWeight: 600, color: colorLabel }}>{label}</div>
          {sublabel && <div style={{ fontSize: '12px', color: TEXT2, marginTop: '2px' }}>{sublabel}</div>}
        </div>
        {valorDerecha && <div style={{ fontSize: '13px', color: TEXT2, marginRight: '4px' }}>{valorDerecha}</div>}
        {children}
        {onClick && <ChevronRight color={CHEVRON_COLOR} />}
      </div>
    );
  };

  const FilaPreferencia = ({ icono, label, sublabel, children, ultimo }) => (
    <div style={{
      padding: '14px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      borderBottom: ultimo ? 'none' : '1px solid ' + BORDER,
    }}>
      <div style={{
        width: '32px', height: '32px', borderRadius: '50%',
        background: ICON_BG,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '18px', flexShrink: 0, color: TEXT2
      }}>
        {icono}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '14px', fontWeight: 600, color: TEXT }}>{label}</div>
        {sublabel && <div style={{ fontSize: '12px', color: TEXT2, marginTop: '2px' }}>{sublabel}</div>}
      </div>
      {children}
    </div>
  );

  return (
    <div style={{ padding: '1.25rem', paddingBottom: '130px', maxWidth: '760px', margin: '0 auto', animation: 'fadein 0.3s ease' }}>
      <div style={{ fontWeight: 900, fontSize: '24px', color: TEXT, marginBottom: '24px', textAlign: 'center' }}>
        Ajustes
      </div>

      <div style={{ marginBottom: '24px' }}>
        {seccionTitulo('MI CUENTA')}
        <div style={{ ...glassCardStyle, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <FilaOpcion
            icono={<FaUserCircle />}
            label="Foto de perfil"
            sublabel={cargandoAvatar ? 'Subiendo...' : 'Toca para cambiar'}
            onClick={handleAvatarClick}
            ultimo={false}
          />
          <FilaOpcion
            icono={<FaUserEdit />}
            label="Cambiar nombre de usuario"
            sublabel={perfil?.nombre_saludo ? `Actual: ${perfil.nombre_saludo}` : 'Sin definir'}
            onClick={abrirCambiarNombre}
            ultimo={false}
          />
          <FilaOpcion
            icono={<FaLock />}
            label="Cambiar contraseña"
            onClick={onChangePassword}
            ultimo={true}
          />
        </div>
      </div>

      {esAdmin && (
        <div style={{ marginBottom: '24px' }}>
          {seccionTitulo('ADMINISTRACIÓN')}
          <div style={{ ...glassCardStyle, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <FilaOpcion
              icono={<FaCogs />}
              label="Panel de Administración"
              onClick={onAdmin}
              fondoRojo={true}
              ultimo={true}
            />
          </div>
        </div>
      )}

      {/* Sección HERRAMIENTAS eliminada a petición: Acción Sindical y Calcula tu nómina */}

      <div style={{ marginBottom: '24px' }}>
        {seccionTitulo('PREFERENCIAS')}
        <div style={{ ...glassCardStyle, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <FilaPreferencia icono={<FaMoon />} label="Tema" ultimo={false}>
            <select
              value={temaSeleccionado}
              onChange={(e) => cambiarTema(e.target.value)}
              style={{
                background: 'transparent', border: 'none', color: TEXT2,
                fontSize: '13px', fontWeight: 500, outline: 'none',
                cursor: 'pointer', textAlign: 'right', appearance: 'none'
              }}
            >
              <option value="claro">Claro</option>
              <option value="oscuro">Oscuro</option>
              <option value="sistema">Sistema</option>
            </select>
          </FilaPreferencia>

          <FilaPreferencia
            icono={<FaFont />}
            label="Tamaño de fuente"
            sublabel={`${fuenteTam}px`}
            ultimo={false}
          >
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                onClick={() => ajustarFuente(-1)}
                style={{
                  width: '28px', height: '28px', borderRadius: '50%',
                  background: BTN_BG, border: 'none',
                  color: TEXT, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '16px', cursor: 'pointer'
                }}
              >
                −
              </button>
              <span style={{ width: '20px', textAlign: 'center', fontSize: '13px', color: TEXT2 }}>{fuenteTam}</span>
              <button
                onClick={() => ajustarFuente(1)}
                style={{
                  width: '28px', height: '28px', borderRadius: '50%',
                  background: BTN_BG, border: 'none',
                  color: TEXT, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '16px', cursor: 'pointer'
                }}
              >
                +
              </button>
            </div>
          </FilaPreferencia>

          <FilaPreferencia icono={<FaBullhorn />} label="Alertas de Avisos y Huelgas" ultimo={false}>
            <ToggleSwitch
              active={alertasOn}
              offColor={TOGGLE_OFF}
              onChange={() => {
                const nuevoEstado = !alertasOn;
                setAlertasOn(nuevoEstado);
                localStorage.setItem('cgt_alertas', String(nuevoEstado));
                if (nuevoEstado) solicitarPermisoNotificaciones();
              }}
            />
          </FilaPreferencia>

          <FilaPreferencia icono={<FaClock />} label="Recordatorio de Turnos" ultimo={true}>
            <ToggleSwitch
              active={recordatoriosOn}
              offColor={TOGGLE_OFF}
              onChange={() => {
                const nuevoEstado = !recordatoriosOn;
                setRecordatoriosOn(nuevoEstado);
                localStorage.setItem('cgt_recordatorios', String(nuevoEstado));
                if (nuevoEstado) solicitarPermisoNotificaciones();
              }}
            />
          </FilaPreferencia>
        </div>
      </div>

      <div style={{ marginBottom: '24px' }}>
        {seccionTitulo('INFORMACIÓN')}
        <div style={{ ...glassCardStyle, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <FilaOpcion
            icono={<FaInfoCircle />}
            label="Quiénes somos"
            onClick={() => setMostrarQuienesSomos(true)}
            ultimo={false}
          />
          <FilaOpcion
            icono={<FaUserFriends />}
            label="Afiliados"
            onClick={() => setMostrarAfiliados(true)}
            ultimo={true}
          />
        </div>
      </div>

      <div style={{ marginBottom: '24px' }}>
        {seccionTitulo('APLICACIÓN')}
        <div style={{ ...glassCardStyle, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <FilaOpcion
            icono={<FaTrashAlt />}
            label="Borrar datos de caché"
            onClick={limpiarCache}
            ultimo={false}
          />
          <div style={{
            padding: '14px 16px',
            borderTop: '1px solid ' + BORDER,
            textAlign: 'center',
            fontSize: '12px',
            color: TEXT2,
            lineHeight: 1.6,
          }}>
            <div>Versión {version}</div>
            <div>© 2026 VICTOR MARCOS · Sección Sindical CGT - Salamanca de Transportes</div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '24px' }}>
        {seccionTitulo('CUENTA')}
        <div style={{ ...glassCardStyle, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <FilaOpcion
            icono={<FaSignOutAlt />}
            label="Cerrar sesión"
            peligro={true}
            onClick={onCerrarSesion}
            ultimo={true}
          />
        </div>
      </div>

      {mostrarSelectorAvatar && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.7)', zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '1rem', backdropFilter: 'blur(8px)'
        }}>
          <div style={{ ...glassCardStyle, padding: '1.5rem', maxWidth: '400px', width: '100%', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ fontWeight: 700, fontSize: '18px', color: TEXT }}>Elige tu avatar</div>
              <button onClick={() => setMostrarSelectorAvatar(false)} style={{ background: 'transparent', border: 'none', color: TEXT2, fontSize: '20px', cursor: 'pointer' }}><FaTimes /></button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '18px' }}>
              {AVATAR_PREDETERMINADOS.map((item, index) => (
                <div
                  key={index}
                  onClick={() => subirAvatarPorUrl(item.url)}
                  title={item.seed}
                  style={{
                    background: '#1a1a1a', borderRadius: '50%', padding: '4px', cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center',
                    height: '80px', width: '80px', margin: '0 auto', overflow: 'hidden'
                  }}
                >
                  <img src={item.url} alt={`Avatar ${item.seed}`} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '4px 0 16px' }}>
              <div style={{ flex: 1, height: '1px', background: BORDER }} />
              <span style={{ fontSize: '11px', color: TEXT3, fontWeight: 700, letterSpacing: '0.05em' }}>O</span>
              <div style={{ flex: 1, height: '1px', background: BORDER }} />
            </div>
            <input ref={inputArchivoRef} type="file" accept="image/*" onChange={handleArchivoPersonalizado} style={{ display: 'none' }} />
            <button onClick={() => inputArchivoRef.current && inputArchivoRef.current.click()} style={{ width: '100%', padding: '12px 16px', borderRadius: '14px', border: '1px solid ' + GLASS_BORDER, background: BTN_BG, color: TEXT, fontWeight: 600, fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              <FaUpload /> Subir tu propia foto
            </button>
          </div>
        </div>
      )}

      {mostrarCambiarNombre && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.7)', zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '1rem', backdropFilter: 'blur(8px)'
        }}>
          <div style={{ ...glassCardStyle, padding: '1.5rem', maxWidth: '400px', width: '100%', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ fontWeight: 700, fontSize: '18px', color: TEXT }}>Cambiar nombre</div>
              <button onClick={() => setMostrarCambiarNombre(false)} style={{ background: 'transparent', border: 'none', color: TEXT2, fontSize: '20px', cursor: 'pointer' }}><FaTimes /></button>
            </div>

            <label style={{ display: 'block', fontSize: '12px', color: TEXT2, marginBottom: '6px' }}>
              Nuevo nombre de usuario
            </label>
            <input
              type="text"
              value={nuevoNombre}
              onChange={(e) => setNuevoNombre(e.target.value)}
              placeholder="Escribe tu nombre"
              autoFocus
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '12px',
                background: BTN_BG,
                border: '1px solid ' + GLASS_BORDER,
                color: TEXT,
                fontSize: '15px',
                outline: 'none',
                marginBottom: '16px',
                boxSizing: 'border-box'
              }}
            />

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setMostrarCambiarNombre(false)}
                disabled={guardandoNombre}
                style={{
                  flex: 1, padding: '12px', borderRadius: '12px',
                  background: BTN_BG, color: TEXT, border: '1px solid ' + GLASS_BORDER,
                  fontWeight: 600, fontSize: '14px', cursor: 'pointer'
                }}
              >
                Cancelar
              </button>
              <button
                onClick={guardarNombre}
                disabled={guardandoNombre}
                style={{
                  flex: 1, padding: '12px', borderRadius: '12px',
                  background: R, color: '#fff', border: 'none',
                  fontWeight: 700, fontSize: '14px',
                  cursor: guardandoNombre ? 'wait' : 'pointer',
                  opacity: guardandoNombre ? 0.6 : 1
                }}
              >
                {guardandoNombre ? 'Guardando...' : 'Guardar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {mostrarQuienesSomos && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.7)', zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '1rem', backdropFilter: 'blur(8px)'
        }}>
          <div style={{ ...glassCardStyle, padding: '1.5rem', maxWidth: '400px', width: '100%', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ fontWeight: 700, fontSize: '18px', color: TEXT }}>Quiénes somos</div>
              <button onClick={() => setMostrarQuienesSomos(false)} style={{ background: 'transparent', border: 'none', color: TEXT2, fontSize: '20px', cursor: 'pointer' }}><FaTimes /></button>
            </div>
            <div style={{ color: TEXT2, fontSize: '14px', lineHeight: 1.6, textAlign: 'left' }}>
              <p style={{ marginTop: 0 }}>La Sección Sindical de la CGT en Salamanca de Transportes, S.A. trabaja cada día por la defensa de los derechos laborales, la mejora de las condiciones de trabajo y la dignidad de todas las personas que forman parte del transporte urbano.</p>
            </div>
          </div>
        </div>
      )}

      {mostrarAfiliados && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.7)', zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '1rem', backdropFilter: 'blur(8px)'
        }}>
          <div style={{ ...glassCardStyle, padding: '1.5rem', maxWidth: '400px', width: '100%', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ fontWeight: 700, fontSize: '18px', color: TEXT }}>Afiliados</div>
              <button onClick={() => setMostrarAfiliados(false)} style={{ background: 'transparent', border: 'none', color: TEXT2, fontSize: '20px', cursor: 'pointer' }}><FaTimes /></button>
            </div>
            <div style={{ color: TEXT2, fontSize: '14px', lineHeight: 1.6, textAlign: 'left' }}>
              <p style={{ marginTop: 0 }}>Si deseas afiliarte a CGT o resolver cualquier duda sobre tu afiliación, puedes ponerte en contacto con nosotros a través de nuestro correo electrónico.</p>
              <p style={{ fontWeight: 600, color: TEXT }}>buscgtsalamanca@gmail.com</p>
              <p style={{ marginBottom: 0 }}>Estamos a tu disposición para informarte sobre los beneficios de la afiliación, las cuotas, y cómo participar activamente en la lucha sindical.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}