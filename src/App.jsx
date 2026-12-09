import { useState, useEffect, useRef, lazy, Suspense, useCallback } from 'react';
import { supabase } from './supabase';
import emailjs from '@emailjs/browser';
import { answerLegalQuestion } from "./rag/answer";
import { checkFaq } from "./rag/faq";
import { warmupEmbedder } from "./rag/embedder";
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } from './emailjs';
import { construirCatalogoTurnos } from './cuadrante-laboral/constants/turnosDefault';
import PDFViewer from './PDFViewer';
import { ErrorBoundary } from './ErrorBoundary';
import NovedadesPopup from './NovedadesPopup';
import ProximoTurno from './ProximoTurno';

const Auth = lazy(() => import('./Auth'));
const Admin = lazy(() => import('./Admin'));
const Tablon = lazy(() => import('./Tablon'));
const Ajustes = lazy(() => import('./Ajustes'));
const MisTurnos = lazy(() => import('./MisTurnos'));
const HorariosYRutas = lazy(() => import('./HorariosYRutas'));
const ConvenioTab = lazy(() => import('./ConvenioTab'));
const NotasView = lazy(() => import('./NotasView'));

import { FaUser, FaRobot, FaCalculator, FaCalendarAlt } from 'react-icons/fa';
const APP_VERSION = import.meta.env.VITE_APP_VERSION || '1.0.0';

const R = '#E30613';
const BLUE = '#3b82f6';
const YELLOW = '#f5c542';

// Debajo del logo de la cabecera se escribe "SALAMANCA" con letras espaciadas, como en el diseño.
// Si tu archivo logo-header.png ya incluye la palabra SALAMANCA, pon false para que no salga repetida.
const MOSTRAR_SALAMANCA_BAJO_LOGO = true;

// Banner de avisos deslizante. Apagado para limpiar la interfaz.
// Pon true si quieres volver a verlo encima de la cabecera.
const MOSTRAR_TICKER = false;
const TICKER = ['Convenio Colectivo 2024-2027 disponible para descargar','Asistente juridico CGT BUS disponible 24/7','Nueva categoria Agente unico fines de semana desde 2026','Bolsa de vacaciones: 665,89 euros abonados en agosto','Seguro accidentes: 40.000 euros por muerte · 50.000 por invalidez permanente','Paga de beneficios en marzo: 30 dias salario base mas antiguedad','Consultas al delegado: buscgtsalamanca@gmail.com','Renovacion carnet autobus: ayuda de hasta 75 euros'];

const Ico = ({ s, w=20, c }) => (
  <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke={c || 'currentColor'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ display:'block' }}>
    {s}
  </svg>
);
const ICONS = {
  calendar: <Ico s={<><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>} />,
  fileText: <Ico s={<><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>} />,
  home: <Ico s={<><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>} />,
  tools: <Ico s={<><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></>} />,
  settings: <Ico s={<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></>} />,
  megaphone: <Ico s={<><path d="M3 11l18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 11-5.8-1.6"/></>} w={26} />,
  mail: <Ico s={<><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>} w={20} c="#fff" />,
  nota: <Ico s={<><path d="M4 4h16v10l-6 6H4z"/><path d="M14 20v-6h6"/></>} w={20} c="#1a1400" />,
};

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [perfil, setPerfil] = useState(null);
  const [cargandoAuth, setCargandoAuth] = useState(true);
  const [mostrarAdmin, setMostrarAdmin] = useState(false);
  // Pestaña de entrada: Horarios (lo más usado)
  const [tab, setTab] = useState('horarios');
  // Al volver a pulsar "Horarios" estando ya en ella, se reinicia a su pantalla de entrada.
  const [claveHorarios, setClaveHorarios] = useState(0);

  // Desde qué pestaña se lanzó la pregunta al chat (para poder volver).
  const [origenChat, setOrigenChat] = useState(null);
  // Mantener el convenio montado (oculto) mientras se está en el chat que viene de él,
  // para volver exactamente al artículo y a la posición donde se estaba.
  const [conservarConvenio, setConservarConvenio] = useState(false);
  const scrollConvenio = useRef(0);

  const [pregunta, setPregunta] = useState('');
  const [consultas, setConsultas] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [mostrarContacto, setMostrarContacto] = useState(false);
  const [nombreContacto, setNombreContacto] = useState('');
  const [emailContacto, setEmailContacto] = useState('');
  const [enviandoContacto, setEnviandoContacto] = useState(false);
  const [temaOscuro, setTemaOscuro] = useState(true);
  const [msgContacto, setMsgContacto] = useState('');
  const [pdfVisor, setPdfVisor] = useState(null);
  const [recuperandoPassword, setRecuperandoPassword] = useState(false);
  const [nuevaPassword, setNuevaPassword] = useState('');
  const [nuevaPassword2, setNuevaPassword2] = useState('');
  const [cargandoNuevaPassword, setCargandoNuevaPassword] = useState(false);
  const [mensajeNuevaPassword, setMensajeNuevaPassword] = useState('');

  const [noticias, setNoticias] = useState([]);
  const [noticiaSeleccionada, setNoticiaSeleccionada] = useState(null);

  const [todasNoticias, setTodasNoticias] = useState([]);
  const [cargandoTodas, setCargandoTodas] = useState(false);
  const [noticiaAdminId, setNoticiaAdminId] = useState(null);

  const [avatarError, setAvatarError] = useState(false);

  // Altura de la ventana: en pantallas bajas se encoge un poco la pantalla de Inicio (de 1 a 0.78)
  // para que se vea hasta la tarjeta de noticias sin hacer scroll.
  const [altoVentana, setAltoVentana] = useState(typeof window !== 'undefined' ? window.innerHeight : 850);
  useEffect(() => {
    const alCambiar = () => setAltoVentana(window.innerHeight);
    window.addEventListener('resize', alCambiar);
    window.addEventListener('orientationchange', alCambiar);
    return () => {
      window.removeEventListener('resize', alCambiar);
      window.removeEventListener('orientationchange', alCambiar);
    };
  }, []);
  const densidad = Math.max(0.78, Math.min(1, 0.78 + ((altoVentana - 640) / 200) * 0.22));

  const isDark = temaOscuro;
  const BG = isDark ? '#0a0204' : '#eef0f3';
  const BG2 = isDark ? 'rgba(255,255,255,0.04)' : '#ffffff';
  const BG3 = isDark ? 'rgba(255,255,255,0.06)' : '#fff0f0';
  const BORDER = isDark ? 'rgba(255,255,255,0.06)' : '#e8b8b8';
  const TEXT = isDark ? '#f9fafb' : '#111827';
  const TEXT2 = isDark ? 'rgba(255,255,255,0.35)' : '#6b7280';
  const PAGE_BG = isDark
  ? 'linear-gradient(180deg,#0a0204 0%,#0d0306 30%,#0f0408 50%,#0d0306 70%,#0a0204 100%)'
  : 'radial-gradient(ellipse 70% 50% at 85% 0%, rgba(227,6,19,0.06) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 10% 100%, rgba(227,6,19,0.04) 0%, transparent 55%), linear-gradient(180deg, #eef0f3 0%, #ebedf1 60%, #e8eaef 100%)';
  const TICKER_BG = isDark ? 'linear-gradient(90deg,#3b0005 0%,#8d0f18 45%,#250103 100%)' : '#fff5f5';
  const TICKER_TEXT = isDark ? '#fff5f5' : '#991b1b';
  const NAV_BG = isDark ? 'rgba(10,10,10,0.92)' : '#ffffff';

  const GLASS_BG = isDark
    ? 'rgba(255, 255, 255, 0.06)'
    : 'rgba(255, 255, 255, 0.85)';
  const GLASS_BORDER = isDark
    ? 'rgba(255, 255, 255, 0.12)'
    : 'rgba(255, 255, 255, 0.55)';
  const GLASS_SHADOW = isDark
    ? '0 8px 32px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08)'
    : '0 8px 32px rgba(0, 0, 0, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.6)';
  const GLASS_BLUR = 'blur(20px)';

  const cargarNoticias = async () => {
    const { data, error } = await supabase
      .from('noticias')
      .select('*')
      .order('fecha', { ascending: false })
      .limit(6);
    if (!error && data) setNoticias(data);
  };

  const cargarTodasNoticias = async () => {
    setCargandoTodas(true);
    const { data, error } = await supabase
      .from('noticias')
      .select('id, titulo, fecha, destacado, es_urgente')
      .order('fecha', { ascending: false });
    if (!error && data) setTodasNoticias(data);
    setCargandoTodas(false);
  };

  const marcarDestacada = async (noticiaId, valor) => {
    if (!noticiaId) return;
    const { error } = await supabase.from('noticias').update({ destacado: valor }).eq('id', noticiaId);
    if (error) {
      alert('No se pudo actualizar: ' + error.message);
      return;
    }
    await cargarNoticias();
    await cargarTodasNoticias();
    setNoticiaSeleccionada(prev => prev && prev.id === noticiaId ? { ...prev, destacado: valor } : prev);
  };

  // Las noticias se cargan al entrar en la pestaña de entrada (Horarios)
  useEffect(() => {
    if (tab === 'horarios' && !cargandoAuth) cargarNoticias();
  }, [tab, cargandoAuth]);

  useEffect(() => {
    if (noticiaSeleccionada && perfil?.es_admin) {
      setNoticiaAdminId(noticiaSeleccionada.id);
      cargarTodasNoticias();
    } else {
      setNoticiaAdminId(null);
    }
  }, [noticiaSeleccionada, perfil?.es_admin]);

  useEffect(() => {
    setMostrarContacto(false);
  }, [tab]);

  // El convenio solo se conserva montado mientras se está en el chat que viene de él.
  // Si la persona va a cualquier otra pestaña, se descarta y la próxima vez empieza limpio.
  useEffect(() => {
    if (tab === 'convenio') return;
    if (tab === 'chat' && origenChat === 'convenio') return;
    setConservarConvenio(false);
  }, [tab, origenChat]);

  useEffect(() => {
    if (cargandoAuth || !perfil?.id) return;

    const ejecutarNotificaciones = async () => {
      const alertasActivas = localStorage.getItem('cgt_alertas') === 'true';
      const recordatoriosActivos = localStorage.getItem('cgt_recordatorios') === 'true';

      if ((alertasActivas || recordatoriosActivos) && Notification.permission !== 'granted') {
        return;
      }

      const hoyDate = new Date();
      const mananaDate = new Date(hoyDate);
      mananaDate.setDate(hoyDate.getDate() + 1);
      const formatearFechaLocal = (fecha) => {
        const y = fecha.getFullYear();
        const m = String(fecha.getMonth() + 1).padStart(2, '0');
        const d = String(fecha.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
      };
      const hoyStr = formatearFechaLocal(hoyDate);
      const mananaStr = formatearFechaLocal(mananaDate);

      if (alertasActivas) {
        const lastAlertDate = localStorage.getItem('cgt_last_alert_notification');
        if (lastAlertDate !== hoyStr) {
          try {
            const { data: avisosNuevos, error } = await supabase
              .from('avisos')
              .select('titulo')
              .eq('leido', false)
              .order('fecha', { ascending: false })
              .limit(1);

            if (!error && avisosNuevos && avisosNuevos.length > 0) {
              new Notification('📢 CGT Bus Salamanca', {
                body: `Nuevo aviso o huelga: "${avisosNuevos[0].titulo}". ¡No te lo pierdas!`,
                icon: '/logo_cgt_gato_v2.png'
              });
              localStorage.setItem('cgt_last_alert_notification', hoyStr);
            }
          } catch (e) { /* Silenciar errores */ }
        }
      }

      if (recordatoriosActivos) {
        const lastShiftDate = localStorage.getItem('cgt_last_shift_notification');
        if (lastShiftDate !== hoyStr) {
          try {
            const { data: prefs } = await supabase.from('preferencias_cuadrante').select('*').eq('user_id', perfil.id).maybeSingle();
            const { data: listaCuadrantes } = await supabase.from('cuadrantes').select('*').eq('user_id', perfil.id).order('created_at');

            if (listaCuadrantes && listaCuadrantes.length > 0) {
              const cuadranteActivoId = prefs?.cuadrante_activo_id && listaCuadrantes.some(c=>c.id===prefs.cuadrante_activo_id) ? prefs.cuadrante_activo_id : listaCuadrantes[0].id;
              const cuadranteActivo = listaCuadrantes.find(c=>c.id===cuadranteActivoId);
              const categoriaActivaId = cuadranteActivo?.categoria_id ?? 'agente-unico';
              const catalogoBase = construirCatalogoTurnos(categoriaActivaId);

              const { data: filas, error: errFilas } = await supabase.from('turnos').select('*').eq('cuadrante_id', cuadranteActivoId).eq('fecha', mananaStr);

              if (!errFilas && filas && filas.length > 0) {
                const fila = filas[0];
                const idMostrar = fila.turno_real_id || fila.turno_oficial_id;
                const plantilla = idMostrar ? catalogoBase[idMostrar] : null;

                if (plantilla) {
                  let mensajeTurno = `Mañana tienes ${plantilla.nombre || plantilla.sigla}`;
                  if (!plantilla.todoElDia && plantilla.hora_inicio) {
                    mensajeTurno += ` de ${plantilla.hora_inicio.slice(0,5)}`;
                    if (plantilla.hora_fin) mensajeTurno += ` a ${plantilla.hora_fin.slice(0,5)}`;
                  }

                  new Notification('⏰ Recordatorio de Turnos', {
                    body: mensajeTurno,
                    icon: '/logo_cgt_gato_v2.png'
                  });
                  localStorage.setItem('cgt_last_shift_notification', hoyStr);
                }
              }
            }
          } catch (e) { /* Silenciar errores */ }
        }
      }
    };

    ejecutarNotificaciones();
  }, [cargandoAuth, perfil]);

  useEffect(() => {
    warmupEmbedder();
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUsuario(session?.user ?? null);
      if (session?.user) cargarPerfil(session.user.id);
      else setCargandoAuth(false);
    });
    supabase.auth.onAuthStateChange((_e, session) => {
      if (_e === 'PASSWORD_RECOVERY') setRecuperandoPassword(true);
      setUsuario(session?.user ?? null);
      if (session?.user) cargarPerfil(session.user.id);
      else { setPerfil(null); setCargandoAuth(false); }
    });
  }, []);

  const cargarPerfil = async (id) => {
    try {
      const { data } = await supabase.from('perfiles').select('*').eq('id', id).maybeSingle();

      if (!data) {
        await supabase.auth.signOut();
        setUsuario(null);
        setPerfil(null);
        setCargandoAuth(false);
        return;
      }

      setPerfil(data);
      setAvatarError(false);
    } catch {
      await supabase.auth.signOut();
      setUsuario(null);
      setPerfil(null);
    }
    setCargandoAuth(false);
  };

  const handleGuardarNuevaPassword = async () => {
    if (nuevaPassword.length < 6) { setMensajeNuevaPassword('La contrasena debe tener al menos 6 caracteres'); return; }
    if (nuevaPassword !== nuevaPassword2) { setMensajeNuevaPassword('Las contrasenas no coinciden'); return; }
    setCargandoNuevaPassword(true);
    setMensajeNuevaPassword('');
    const { error } = await supabase.auth.updateUser({ password: nuevaPassword });
    setCargandoNuevaPassword(false);
    if (error) { setMensajeNuevaPassword('Error: ' + error.message); return; }
    setRecuperandoPassword(false);
    setNuevaPassword(''); setNuevaPassword2('');
  };

  const cerrarSesion = async () => {
    await supabase.auth.signOut();
    setUsuario(null); setPerfil(null); setMostrarAdmin(false);
  };

    const enviar = useCallback(async (texto) => {
    const q = texto || pregunta;
    if (!q.trim()) return;

    // Si la pregunta se lanza desde otra pestaña, recordar de dónde viene para poder volver.
    if (tab !== 'chat') {
      setOrigenChat(tab);
      if (tab === 'convenio') {
        scrollConvenio.current = window.scrollY;
        setConservarConvenio(true);
      }
      window.scrollTo({ top: 0 });
    }

    setCargando(true); setPregunta(""); setTab("chat");
    setConsultas((prev) => [{ pregunta: q, respuesta: null, sources: [], confidence: null, error: false, chunks: [], feedbackEnviado: false }, ...prev]);

    const faqMatch = checkFaq(q);
    if (faqMatch) {
      setConsultas((prev) => prev.map((c, i) => i === 0 ? { ...c, respuesta: faqMatch.answer, sources: faqMatch.sources || [], confidence: faqMatch.confidence || "alta", chunks: faqMatch.chunks || [] } : c));
      setCargando(false);
      return;
    }

    try {
      const result = await answerLegalQuestion(q);
      const r = result.answer || "Sin respuesta. Contacta con el delegado.";
      setConsultas((prev) => prev.map((c, i) => i === 0 ? { ...c, respuesta: r, sources: result.sources || [], confidence: result.confidence || "baja", chunks: result.chunks || [] } : c));
    } catch (error) {
      console.error("Error RAG:", error);
      setConsultas((prev) => prev.map((c, i) => i === 0 ? { ...c, respuesta: "Error de conexion o procesamiento. Contacta con buscgtsalamanca@gmail.com", sources: [], confidence: "baja", error: true } : c));
    } finally { setCargando(false); }
  }, [pregunta, tab]);

  // Volver desde el chat a la pestaña desde la que se hizo la pregunta.
  const volverDelChat = () => {
    const destino = origenChat || 'horarios';
    setTab(destino);
    if (destino === 'convenio') {
      setTimeout(() => window.scrollTo({ top: scrollConvenio.current || 0 }), 60);
    }
  };

  const enviarFeedback = async (index, rating) => {
    if (!perfil?.id) { alert('No se puede guardar la valoración porque no hay usuario identificado.'); return; }
    const consulta = consultas[index];
    if (!consulta) return;
    try {
      const { error } = await supabase
        .from('feedback_respuestas')
        .insert({
          user_id: perfil.id,
          question: consulta.pregunta,
          answer: consulta.respuesta,
          rating: rating,
          chunks_used: (consulta.chunks || []).map((chunk) => chunk.id),
        })
        .select()
        .single();
      if (error) { alert('No se ha podido guardar tu valoración.\n\n' + error.message); return; }
      setConsultas((prev) => prev.map((c, i) => i === index ? { ...c, feedbackEnviado: true } : c));
    } catch (err) {
      alert('Ha ocurrido un error al guardar la valoración.\n\n' + (err?.message || 'Error desconocido'));
    }
  };

  const enviarConsulta = async () => {
    if (!nombreContacto.trim() || !emailContacto.trim() || !msgContacto.trim()) return;
    setEnviandoContacto(true);
    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        nombre: nombreContacto, name: nombreContacto, email: emailContacto, mensaje: msgContacto
      }, EMAILJS_PUBLIC_KEY);
      alert('Consulta enviada correctamente. Te responderemos a tu email.');
      setNombreContacto(''); setEmailContacto(''); setMsgContacto(''); setMostrarContacto(false);
    } catch (err) {
      alert('Error al enviar la consulta. Intentalo de nuevo o escribe directamente a buscgtsalamanca@gmail.com');
    }
    setEnviandoContacto(false);
  };

  const NAV_INACTIVO = isDark ? 'rgba(255,255,255,0.7)' : '#6b7280';
  const NavBtn = ({ id, label, icon, grupo }) => {
    const active = grupo ? grupo.includes(tab) : tab === id;
    return (
      <button
        onClick={() => {
          if (id === 'horarios' && tab === 'horarios') setClaveHorarios((k) => k + 1);
          setTab(id);
        }}
        style={{ position:'relative',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'4px',padding:'8px 2px 12px',background:'transparent',border:'none',cursor:'pointer',fontSize:'11px',fontWeight:active?800:500,flex:1,minWidth:0,color:active?'#ffffff':NAV_INACTIVO,fontFamily:'inherit',WebkitTapHighlightColor:'transparent' }}
      >
        {active && <span aria-hidden="true" style={{ position:'absolute',top:'-1px',left:'12%',right:'12%',height:'2px',borderRadius:'2px',background:R,boxShadow:'0 0 10px rgba(227,6,19,0.95)' }} />}
        <span style={{ display:'flex',width:'30px',height:'30px',alignItems:'center',justifyContent:'center',color:active?R:NAV_INACTIVO,filter:active?'drop-shadow(0 0 7px rgba(227,6,19,0.9))':'none',transition:'all 0.2s' }}>
          {icon}
        </span>
        <span>{label}</span>
        {active && <span aria-hidden="true" style={{ position:'absolute',bottom:'5px',left:'12%',right:'12%',height:'4px',borderRadius:'4px',background:R,boxShadow:'0 0 10px rgba(227,6,19,0.95)' }} />}
      </button>
    );
  };

  // Fila de acceso a una herramienta secundaria (dentro de Ajustes).
  const filaHerramienta = ({ icono, fondoIcono, titulo, sub, onClick }) => (
    <button
      onClick={onClick}
      style={{
        display:'flex', alignItems:'center', gap:'12px', width:'100%',
        padding:'12px 14px', textAlign:'left', cursor:'pointer',
        background: GLASS_BG, backdropFilter: GLASS_BLUR, WebkitBackdropFilter: GLASS_BLUR,
        border:'1px solid ' + GLASS_BORDER, borderRadius:'16px', boxShadow: GLASS_SHADOW,
        color: TEXT, fontFamily:'inherit'
      }}
    >
      <div style={{ width:'38px', height:'38px', borderRadius:'11px', background:fondoIcono, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
        {icono}
      </div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:'14px', fontWeight:800, color:TEXT, lineHeight:1.25 }}>{titulo}</div>
        <div style={{ fontSize:'11px', color:TEXT2, marginTop:'1px' }}>{sub}</div>
      </div>
      <span style={{ color:TEXT2, fontSize:'16px' }}>→</span>
    </button>
  );

  const confidenceColors = (value) => {
    if (value === "alta") return { bg: isDark ? "rgba(34,197,94,0.16)" : "#dcfce7", text: isDark ? "#86efac" : "#166534", border: isDark ? "rgba(34,197,94,0.32)" : "#bbf7d0" };
    if (value === "media") return { bg: isDark ? "rgba(250,204,21,0.16)" : "#fef3c7", text: isDark ? "#fde68a" : "#92400e", border: isDark ? "rgba(250,204,21,0.28)" : "#fde68a" };
    return { bg: isDark ? "rgba(239,68,68,0.14)" : "#fee2e2", text: isDark ? "#fca5a5" : "#991b1b", border: isDark ? "rgba(239,68,68,0.28)" : "#fecaca" };
  };

  const glassCardStyle = {
    background: GLASS_BG,
    backdropFilter: GLASS_BLUR,
    WebkitBackdropFilter: GLASS_BLUR,
    border: '1px solid ' + GLASS_BORDER,
    borderRadius: '18px',
    boxShadow: GLASS_SHADOW,
  };

  if (cargandoAuth) return (
    <div style={{ minHeight:'100vh', background:PAGE_BG, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', color:TEXT, fontFamily:'system-ui', padding:'2rem' }}>
      <img src="/logo_cgt_gato_v2.png" alt="Cargando..." style={{ height: '80px', width: '80px', objectFit: 'contain', marginBottom: '16px' }} />
      <div style={{ fontSize: '16px', fontWeight: 500, letterSpacing: '0.02em' }}>Cargando...</div>
    </div>
  );
  if (recuperandoPassword) return (
    <div style={{ minHeight:'100vh',background:PAGE_BG,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'system-ui',padding:'1rem' }}>
      <div style={{ ...glassCardStyle, padding:'2rem',maxWidth:'400px',width:'100%' }}>
        <div style={{ fontWeight:800,fontSize:'16px',color:TEXT,marginBottom:'6px' }}>Nueva contrasena</div>
        <div style={{ fontSize:'13px',color:TEXT2,marginBottom:'16px',lineHeight:1.5 }}>Escribe tu nueva contrasena para tu cuenta.</div>
        <input value={nuevaPassword} onChange={e=>setNuevaPassword(e.target.value)} placeholder="Nueva contrasena (minimo 6 caracteres)" type="password" style={{ width:'100%',padding:'12px',background:BG3,border:'1px solid '+BORDER,borderRadius:'10px',color:TEXT,fontSize:'14px',marginBottom:'10px',boxSizing:'border-box' }} />
        <input value={nuevaPassword2} onChange={e=>setNuevaPassword2(e.target.value)} placeholder="Repite la contrasena" type="password" style={{ width:'100%',padding:'12px',background:BG3,border:'1px solid '+BORDER,borderRadius:'10px',color:TEXT,fontSize:'14px',marginBottom:'16px',boxSizing:'border-box' }} />
        {mensajeNuevaPassword && <div style={{ fontSize:'13px',color:mensajeNuevaPassword.includes('Error')||mensajeNuevaPassword.includes('coinciden')||mensajeNuevaPassword.includes('caracteres')?'#ff6b6b':'#22c55e',marginBottom:'12px',padding:'8px 12px',background:BG3,borderRadius:'8px' }}>{mensajeNuevaPassword}</div>}
        <button onClick={handleGuardarNuevaPassword} disabled={cargandoNuevaPassword} style={{ width:'100%',padding:'12px',background:R,color:'white',border:'none',borderRadius:'10px',fontSize:'14px',fontWeight:700,cursor:'pointer' }}>
          {cargandoNuevaPassword ? 'Guardando...' : 'Guardar nueva contrasena'}
        </button>
      </div>
    </div>
  );

  if (!usuario) return <Suspense fallback={<div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', color:TEXT2 }}>Cargando login...</div>}><Auth /></Suspense>;

  const accesoAprobado = perfil?.estado === 'activo' || perfil?.es_admin === true;
  if (!accesoAprobado) {
    if (perfil?.estado === 'rechazado') {
      return <div style={{ minHeight:'100vh',background:PAGE_BG,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'system-ui',padding:'1rem' }}><div style={{ ...glassCardStyle, padding:'2rem',maxWidth:'400px',width:'100%',textAlign:'center',border:'1px solid '+(isDark?'rgba(255,107,107,0.35)':'#fecaca') }}><div style={{ fontSize:'48px',marginBottom:'16px' }}>❌</div><div style={{ fontWeight:800,fontSize:'18px',color:TEXT,marginBottom:'8px' }}>Acceso denegado</div><div style={{ fontSize:'14px',color:TEXT2,lineHeight:1.6,marginBottom:'16px' }}>Tu solicitud de acceso ha sido denegada. Contacta con el delegado sindical.</div><button onClick={cerrarSesion} style={{ padding:'8px 16px',background:BG3,color:TEXT2,border:'1px solid '+BORDER,borderRadius:'10px',cursor:'pointer',fontSize:'13px' }}>Cerrar sesion</button></div></div>;
    }
    return <div style={{ minHeight:'100vh',background:PAGE_BG,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'system-ui',padding:'1rem' }}><div style={{ ...glassCardStyle, padding:'2rem',maxWidth:'400px',width:'100%',textAlign:'center' }}><div style={{ fontSize:'48px',marginBottom:'16px' }}>⏳</div><div style={{ fontWeight:800,fontSize:'18px',color:TEXT,marginBottom:'8px' }}>Acceso pendiente de aprobacion</div><div style={{ fontSize:'14px',color:TEXT2,lineHeight:1.6,marginBottom:'16px' }}>Tu solicitud esta siendo revisada. Solemos responder en menos de 24 horas.</div><button onClick={cerrarSesion} style={{ padding:'8px 16px',background:BG3,color:TEXT2,border:'1px solid '+BORDER,borderRadius:'10px',cursor:'pointer',fontSize:'13px' }}>Cerrar sesion</button></div></div>;
  }

  if (mostrarAdmin && perfil?.es_admin) return <Suspense fallback={<div style={{ padding:'2rem', textAlign:'center', color:TEXT2 }}>Cargando panel de administración...</div>}><Admin onVolver={()=>setMostrarAdmin(false)} /></Suspense>;

  const vieneDelConvenio = origenChat === 'convenio';

  const ultimaHora = noticias.find(n => n.destacado === 'ultima_hora')
    || noticias.find(n => n.es_urgente)
    || noticias[0]
    || null;

  const noticiasInteresMarcadas = noticias.filter(n => n.destacado === 'interes').slice(0, 2);
  const noticiasInteres = noticiasInteresMarcadas.length > 0
    ? noticiasInteresMarcadas
    : noticias.filter(n => n.id !== ultimaHora?.id).slice(0, 2);

  const noticiaAdminActual = todasNoticias.find(n => n.id === noticiaAdminId);
  const estadoAdminActual = noticiaAdminActual?.destacado;

  return (
    <div style={{ minHeight:'100vh',background:PAGE_BG,color:TEXT,fontFamily:'-apple-system,BlinkMacSystemFont,system-ui,sans-serif' }}>
      <style>{`
        @keyframes ticker{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        @keyframes fadein{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        * { box-sizing: border-box; }
        ::-webkit-scrollbar{width:6px}
        .carrusel-turnos::-webkit-scrollbar{display:none}
        ::-webkit-scrollbar-track{background:${BG}}
        ::-webkit-scrollbar-thumb{background:${BORDER};border-radius:999px}
      `}</style>

      {/* TICKER (apagado por defecto: MOSTRAR_TICKER) */}
      {MOSTRAR_TICKER && (
        <div style={{ paddingTop: 'calc(env(safe-area-inset-top) + 12px)', background: 'transparent', position: 'relative', zIndex: 49 }}>
          <div style={{ background: TICKER_BG, overflow:'hidden', height:'28px', display:'flex', alignItems:'center', borderBottom:'1px solid '+BORDER, transform:'translateZ(0)', WebkitTransform:'translateZ(0)', marginBottom: '12px' }}>
            <div style={{ display:'inline-flex', animation:'ticker 35s linear infinite', whiteSpace:'nowrap', willChange:'transform', WebkitWillChange:'transform', height: '28px', alignItems: 'center' }}>
              {[...TICKER,...TICKER].map((n,i)=>(
                <span key={i} style={{ padding:'0 32px',fontSize:'11px',fontWeight:600,letterSpacing:'0.02em',color:TICKER_TEXT }}>⚡ {n}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Cabecera (oscura): logo CGT BUS SALAMANCA a la izquierda y, a la derecha, nombre de usuario con su foto. Al tocar el usuario se abre Ajustes */}
      <div style={{ position: 'sticky', top: 0, zIndex: 50, padding: (MOSTRAR_TICKER ? '6px' : 'calc(env(safe-area-inset-top, 0px) + 14px)') + ' 14px 8px', background: '#050506' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minWidth: 0, flexShrink: 1 }}>
            <img src="/logo-header.png" alt="CGT BUS" style={{ height: 'clamp(24px, 6.5vw, 32px)', width: 'auto', maxWidth: '100%', objectFit: 'contain' }} />
            {MOSTRAR_SALAMANCA_BAJO_LOGO && (
              <span style={{ marginTop: '1px', fontSize: '9.5px', fontWeight: 600, letterSpacing: '0.42em', paddingLeft: '0.42em', color: '#e5e7eb' }}>SALAMANCA</span>
            )}
          </div>
          <button onClick={() => setTab('mas')} aria-label="Ajustes y cuenta" style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'transparent', border: 'none', padding: 0, cursor: 'pointer', minWidth: 0, fontFamily: 'inherit', flexShrink: 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', minWidth: 0 }}>
              <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#ffffff', lineHeight: 1.2, maxWidth: '150px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{perfil?.nombre || perfil?.email?.split('@')[0] || 'Usuario'}</span>
              <span style={{ fontSize: '12px', color: perfil?.es_admin ? R : 'rgba(255,255,255,0.6)', fontWeight: 800, textTransform: perfil?.es_admin ? 'uppercase' : 'none', lineHeight: 1.3 }}>{perfil?.es_admin ? 'ADMIN' : 'Usuario'}</span>
            </div>
            {perfil?.avatar_url && !avatarError ? (
              <img src={perfil.avatar_url + '?v=' + new Date().getTime()} alt="Avatar" style={{ height: '42px', width: '42px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0, border: '2px solid ' + (tab === 'mas' ? R : 'rgba(255,255,255,0.2)') }} onError={() => setAvatarError(true)} />
            ) : (
              <div style={{ height: '42px', width: '42px', borderRadius: '50%', flexShrink: 0, background: 'linear-gradient(180deg, #3a3a3d 0%, #1c1c1e 100%)', border: '2px solid ' + (tab === 'mas' ? R : 'rgba(255,255,255,0.18)'), boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f3f4f6', fontSize: '18px' }}>
                <FaUser />
              </div>
            )}
          </button>
        </div>
        {/* Línea roja bajo la cabecera: más intensa a la izquierda, con brillo */}
        <span aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '2px', background: 'linear-gradient(90deg, #ff2a2a 0%, #E30613 40%, rgba(227,6,19,0.7) 100%)', boxShadow: '0 0 12px rgba(227,6,19,0.8)' }} />
      </div>

      {/* MODAL CONTACTO */}
      {mostrarContacto && (
        <div style={{ position:'fixed', top:0, left:0, right:0, bottom:0, background:'rgba(0,0,0,0.7)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:150, padding:'20px' }} onClick={() => setMostrarContacto(false)}>
          <div style={{ background: isDark ? '#121212' : '#ffffff', border:'1px solid ' + BORDER, borderRadius:'20px', padding:'1.25rem', width:'100%', maxWidth:'380px', position:'relative', boxShadow:'0 10px 30px rgba(0,0,0,0.5)' }} onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setMostrarContacto(false)} aria-label="Cerrar" style={{ position:'absolute', top:'8px', right:'8px', background:'transparent', border:'none', fontSize:'18px', color:TEXT2, cursor:'pointer', padding:'4px 8px', borderRadius:'8px', lineHeight:1 }}>✕</button>
            <div style={{ fontWeight:700, marginBottom:'4px', fontSize:'15px' }}>✉ Consulta al delegado</div>
            <div style={{ fontSize:'12px', color:TEXT2, marginBottom:'12px' }}>Te responderemos a tu email lo antes posible</div>
            <input value={nombreContacto} onChange={e => setNombreContacto(e.target.value)} placeholder="Tu nombre" style={{ width:'100%', padding:'10px', background:BG3, border:'1px solid ' + BORDER, borderRadius:'10px', color:TEXT, fontSize:'13px', marginBottom:'6px', boxSizing:'border-box' }} />
            <input type="email" value={emailContacto} onChange={e => setEmailContacto(e.target.value)} placeholder="Tu email" style={{ width:'100%', padding:'10px', background:BG3, border:'1px solid ' + BORDER, borderRadius:'10px', color:TEXT, fontSize:'13px', marginBottom:'6px', boxSizing:'border-box' }} />
            <textarea value={msgContacto} onChange={e => setMsgContacto(e.target.value)} placeholder="Describe tu consulta..." style={{ width:'100%', minHeight:'96px', padding:'10px', background:BG3, border:'1px solid ' + BORDER, borderRadius:'10px', color:TEXT, fontSize:'13px', resize:'vertical', fontFamily:'inherit', boxSizing:'border-box' }} />
            <button onClick={enviarConsulta} disabled={enviandoContacto || !nombreContacto || !emailContacto || !msgContacto} style={{ display:'block', width:'100%', marginTop:'8px', padding:'12px', background: enviandoContacto || !nombreContacto || !emailContacto || !msgContacto ? BG3 : R, color: enviandoContacto || !nombreContacto || !emailContacto || !msgContacto ? TEXT2 : 'white', border:'none', borderRadius:'10px', fontSize:'13px', fontWeight:700, cursor: enviandoContacto ? 'wait' : 'pointer' }}>{enviandoContacto ? 'Enviando...' : 'Enviar consulta'}</button>
          </div>
        </div>
      )}

      {/* MODAL NOTICIA (con panel admin) */}
      {noticiaSeleccionada && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: '20px' }} onClick={() => setNoticiaSeleccionada(null)}>
          <div style={{ background: isDark ? '#121212' : '#ffffff', border: '1px solid ' + BORDER, borderRadius: '20px', padding: '24px', maxWidth: '500px', width: '100%', maxHeight: '85vh', overflowY: 'auto', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }} onClick={(e) => e.stopPropagation()}>
            {noticiaSeleccionada.imagen_url && (
              <img src={noticiaSeleccionada.imagen_url} alt="Imagen" style={{ width: '100%', height: 'auto', borderRadius: '12px', marginBottom: '16px' }} />
            )}
            {(noticiaSeleccionada.destacado === 'ultima_hora' || noticiaSeleccionada.destacado === 'interes') && (
              <div style={{ marginBottom: '12px' }}>
                {noticiaSeleccionada.destacado === 'ultima_hora' && (
                  <span style={{ display:'inline-block', padding:'4px 10px', borderRadius:'999px', background:'rgba(227,6,19,0.15)', color:R, fontSize:'11px', fontWeight:800, letterSpacing:'0.05em' }}>🔴 ÚLTIMA HORA</span>
                )}
                {noticiaSeleccionada.destacado === 'interes' && (
                  <span style={{ display:'inline-block', padding:'4px 10px', borderRadius:'999px', background:'rgba(59,130,246,0.15)', color:BLUE, fontSize:'11px', fontWeight:800, letterSpacing:'0.05em' }}>📰 NOTICIA DE INTERÉS</span>
                )}
              </div>
            )}
            <div style={{ fontSize: '20px', fontWeight: 800, color: TEXT, marginBottom: '12px', lineHeight: 1.4 }}>{noticiaSeleccionada.titulo}</div>
            <div style={{ fontSize: '14px', color: TEXT2, lineHeight: 1.6, marginBottom: '20px', whiteSpace: 'pre-wrap' }}>
              {noticiaSeleccionada.contenido || 'Sin contenido adicional para esta noticia.'}
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              {noticiaSeleccionada.pdf_url && (
                <>
                  <button onClick={() => { setPdfVisor({ url: noticiaSeleccionada.pdf_url, titulo: noticiaSeleccionada.titulo }); setNoticiaSeleccionada(null); }} style={{ flex: 1, padding: '10px', background: R, color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: 700, cursor: 'pointer' }}>Ver PDF</button>
                  <a href={noticiaSeleccionada.pdf_url} target="_blank" rel="noreferrer" style={{ flex: 1, padding: '10px', background: BG3, color: TEXT, border: '1px solid ' + BORDER, borderRadius: '10px', fontSize: '14px', fontWeight: 700, textAlign: 'center', textDecoration: 'none' }}>Descargar</a>
                </>
              )}
            </div>

            {perfil?.es_admin && (
              <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px dashed ' + BORDER }}>
                <div style={{ fontSize: '11px', color: TEXT2, fontWeight: 700, letterSpacing: '0.08em', marginBottom: '10px', textTransform: 'uppercase' }}>⚙️ ADMIN · Destacar noticia</div>

                {cargandoTodas ? (
                  <div style={{ fontSize: '12px', color: TEXT2, padding: '8px 0' }}>Cargando lista de noticias...</div>
                ) : (
                  <>
                    <div style={{ fontSize: '11px', color: TEXT2, marginBottom: '6px' }}>Elige la noticia (todas las publicadas):</div>
                    <select
                      value={noticiaAdminId || ''}
                      onChange={e => setNoticiaAdminId(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        background: BG3,
                        color: TEXT,
                        border: '1px solid ' + BORDER,
                        borderRadius: '10px',
                        fontSize: '13px',
                        marginBottom: '10px',
                        outline: 'none',
                        cursor: 'pointer',
                        boxSizing: 'border-box'
                      }}
                    >
                      {todasNoticias.map(n => (
                        <option key={n.id} value={n.id}>
                          {n.destacado === 'ultima_hora' ? '🔴 ' : n.destacado === 'interes' ? '📰 ' : '· '}
                          {new Date(n.fecha).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: '2-digit' })} — {n.titulo}
                        </option>
                      ))}
                    </select>

                    {noticiaAdminActual && (
                      <div style={{ fontSize: '12px', fontWeight: 700, marginBottom: '10px',
                        color: estadoAdminActual === 'ultima_hora' ? R : estadoAdminActual === 'interes' ? BLUE : TEXT2
                      }}>
                        Estado actual: {estadoAdminActual === 'ultima_hora' ? '🔴 Última hora' : estadoAdminActual === 'interes' ? '📰 Noticia de interés' : 'Sin destacar'}
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        onClick={() => marcarDestacada(noticiaAdminId, 'ultima_hora')}
                        disabled={!noticiaAdminId}
                        style={{
                          flex: 1, minWidth: '110px',
                          padding: '10px 12px',
                          background: estadoAdminActual === 'ultima_hora' ? R : BG3,
                          color: estadoAdminActual === 'ultima_hora' ? '#fff' : TEXT,
                          border: '1px solid ' + (estadoAdminActual === 'ultima_hora' ? R : BORDER),
                          borderRadius: '10px', fontSize: '12px', fontWeight: 700,
                          cursor: noticiaAdminId ? 'pointer' : 'not-allowed'
                        }}
                      >🔴 Última hora</button>
                      <button
                        onClick={() => marcarDestacada(noticiaAdminId, 'interes')}
                        disabled={!noticiaAdminId}
                        style={{
                          flex: 1, minWidth: '110px',
                          padding: '10px 12px',
                          background: estadoAdminActual === 'interes' ? BLUE : BG3,
                          color: estadoAdminActual === 'interes' ? '#fff' : TEXT,
                          border: '1px solid ' + (estadoAdminActual === 'interes' ? BLUE : BORDER),
                          borderRadius: '10px', fontSize: '12px', fontWeight: 700,
                          cursor: noticiaAdminId ? 'pointer' : 'not-allowed'
                        }}
                      >📰 Interés</button>
                      <button
                        onClick={() => marcarDestacada(noticiaAdminId, null)}
                        disabled={!noticiaAdminId || !estadoAdminActual}
                        style={{
                          padding: '10px 12px',
                          background: 'transparent',
                          color: estadoAdminActual ? TEXT2 : BORDER,
                          border: '1px solid ' + BORDER,
                          borderRadius: '10px', fontSize: '12px', fontWeight: 700,
                          cursor: (noticiaAdminId && estadoAdminActual) ? 'pointer' : 'not-allowed'
                        }}
                      >✖ Quitar</button>
                    </div>

                    <div style={{ fontSize: '11px', color: TEXT2, marginTop: '10px', lineHeight: 1.5 }}>
                      ℹ️ Solo se muestra una noticia como <b>Última hora</b> y hasta <b>2</b> como <b>Interés</b> en la pantalla de entrada. Si marcas varias de interés, se mostrarán las 2 más recientes.
                    </div>
                  </>
                )}
              </div>
            )}

            <button onClick={() => setNoticiaSeleccionada(null)} style={{ width: '100%', marginTop: '16px', padding: '12px', background: BG3, color: TEXT2, border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: 700, cursor: 'pointer' }}>Cerrar</button>
          </div>
        </div>
      )}

      {/* ===== CHAT ===== */}
      {tab === 'chat' && (
        <ErrorBoundary key="chat" temaOscuro={temaOscuro}>
          <Suspense fallback={<div style={{ padding:'2rem', textAlign:'center', color:TEXT2 }}>Cargando chat...</div>}>
            <div style={{ maxWidth:'760px',margin:'0 auto',padding:'1.25rem',paddingBottom:'130px',animation:'fadein 0.3s ease' }}>
              {vieneDelConvenio && (
                <button
                  onClick={volverDelChat}
                  style={{ width:'100%',marginBottom:'12px',padding:'12px 16px',background:R,color:'#fff',border:'none',borderRadius:'14px',fontSize:'14px',fontWeight:700,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:'8px',boxShadow:isDark?'0 8px 24px rgba(227,6,19,0.35)':'0 6px 18px rgba(227,6,19,0.25)' }}
                >
                  ← Volver al convenio
                </button>
              )}
              <div style={{ ...glassCardStyle, padding:'1.25rem',marginBottom:'1rem' }}>
                <div style={{ display:'flex',alignItems:'center',gap:'10px',marginBottom:'12px' }}>
                  <img src="/logo_cgt_bus_v2.png" alt="Chat" style={{ height:'clamp(35px, 9vw, 50px)', width:'clamp(35px, 9vw, 50px)', borderRadius:'50%', objectFit:'cover', border:'2px solid '+R }} />
                  <div><div style={{ fontWeight:800,fontSize:'clamp(14px, 4vw, 18px)' }}>Asistente <span style={{ color: R }}>IA</span></div><div style={{ fontSize:'11px',color:TEXT2 }}>Convenio 2024-2027</div></div>
                  {!vieneDelConvenio && (
                    <button onClick={volverDelChat} style={{ marginLeft:'auto',padding:'7px 12px',background:BG3,border:'1px solid '+BORDER,borderRadius:'10px',color:TEXT2,fontSize:'12px',cursor:'pointer' }}>← Volver</button>
                  )}
                </div>
                <textarea value={pregunta} onChange={e=>setPregunta(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();enviar();}}} placeholder="Pregunta al chat... (Enter para enviar)" style={{ width:'100%',minHeight:'70px',padding:'10px',background:BG3,border:'1px solid '+BORDER,borderRadius:'10px',fontSize:'14px',color:TEXT,resize:'none',outline:'none',fontFamily:'inherit' }} />
                <button onClick={()=>enviar()} disabled={cargando||!pregunta.trim()} style={{ marginTop:'8px',padding:'10px 20px',background:cargando||!pregunta.trim()?BG3:R,color:cargando||!pregunta.trim()?TEXT2:'white',border:'none',borderRadius:'10px',fontSize:'13px',cursor:cargando||!pregunta.trim()?'not-allowed':'pointer',fontWeight:700 }}>
                  {cargando ? 'Pensando...' : <span style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center' }}><FaRobot /> Preguntar</span>}
                </button>
              </div>
              {consultas.map((c,i)=>(
                <div key={i} style={{ ...glassCardStyle, padding:'1.25rem',marginBottom:'1rem',animation:'fadein 0.3s ease' }}>
                  <div style={{ display:'flex',gap:'8px',marginBottom:'10px',alignItems:'flex-start' }}>
                    <div style={{ width:'28px',height:'28px',borderRadius:'50%',background:BG3,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'14px',flexShrink:0, color: TEXT }}>
                      <FaUser size={14} />
                    </div>
                    <div style={{ fontWeight:600,fontSize:'14px',color:TEXT,paddingTop:'4px' }}>{c.pregunta}</div>
                  </div>
                  <div style={{ display:'flex',gap:'8px',alignItems:'flex-start',borderTop:'1px solid '+BORDER,paddingTop:'10px' }}>
                    <img src="/logo_cgt_bus_v2.png" alt="Chat" style={{ width:'clamp(25px, 6vw, 35px)', height:'clamp(25px, 6vw, 35px)', borderRadius:'50%', objectFit:'cover', flexShrink:0 }} />
                    <div style={{ flex:1 }}><div style={{ fontSize:'14px',color:c.error?(isDark?'#fecaca':'#b91c1c'):TEXT,lineHeight:1.75 }}>{c.respuesta ? c.respuesta.split('\n').map((l,j)=>l.trim()?<p key={j} style={{ margin:'4px 0' }}>{l}</p>:<br key={j} />) : <span style={{ color:TEXT2 }}>Consultando el convenio...</span>}</div>
                      {!!c.respuesta && !c.error && (
                        <div style={{ marginTop:'14px',display:'grid',gap:'12px' }}>
                          {c.sources?.length>0 && (
                            <details style={{ background:BG3,border:'1px solid '+BORDER,borderRadius:'14px',padding:'10px 12px' }}>
                              <summary style={{ fontSize:'11px',color:TEXT2,fontWeight:800,letterSpacing:'0.08em',cursor:'pointer' }}>
                                Ver fuentes citadas ({c.sources.length})
                              </summary>
                              <div style={{ display:'flex',flexDirection:'column',gap:'8px',marginTop:'10px' }}>
                                {c.sources.map((source,idx)=>(
                                  <div key={`${source.title}-${source.reference}-${idx}`} style={{ background:BG2,border:'1px solid '+BORDER,borderRadius:'12px',padding:'10px 12px' }}>
                                    <div style={{ display:'flex',alignItems:'center',gap:'8px',flexWrap:'wrap' }}>
                                      <span style={{ fontSize:'10px',fontWeight:800,letterSpacing:'0.06em',textTransform:'uppercase',color:source.sourceType==='normativa'?R:TEXT2 }}>{source.sourceType==='normativa'?'Normativa':'Guia'}</span>
                                      <span style={{ fontSize:'13px',fontWeight:700,color:TEXT }}>{source.title}{source.reference?` — ${source.reference}`:''}</span>
                                    </div>
                                    {source.organ && <div style={{ fontSize:'12px',color:TEXT2,marginTop:'4px' }}>{source.organ}</div>}
                                    {source.snippet && <div style={{ fontSize:'12px',color:TEXT2,marginTop:'6px',lineHeight:1.6 }}>{source.snippet}</div>}
                                    {source.url && <div style={{ marginTop:'8px' }}><a href={source.url} target="_blank" rel="noreferrer" style={{ fontSize:'12px',color:R,textDecoration:'none',fontWeight:700 }}>Ver fuente ↗</a></div>}
                                  </div>
                                ))}
                              </div>
                            </details>
                          )}
                          {c.confidence && c.confidence !== 'alta' && (() => {
                            const badge = confidenceColors(c.confidence);
                            const nivel = c.confidence === 'media' ? 'media' : 'baja';
                            return (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', padding: '10px 12px', background: badge.bg, border: `1px solid ${badge.border}`, borderRadius: '12px' }}>
                                <span style={{ fontSize: '12px', color: badge.text, fontWeight: 700, lineHeight: 1.5 }}>
                                  ⚠️ Esta respuesta tiene certeza {nivel}. Confírmalo con tu delegado sindical.
                                </span>
                              </div>
                            );
                          })()}
                          {!c.feedbackEnviado ? (
                            <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                              <span style={{ fontSize:'11px', color:TEXT2 }}>¿Te ha servido esta respuesta?</span>
                              <button onClick={()=>enviarFeedback(i, true)} style={{ padding:'6px 12px', background:'#14532d', color:'#22c55e', border:'1px solid #22c55e44', borderRadius:'8px', fontSize:'13px', cursor:'pointer' }}>👍</button>
                              <button onClick={()=>enviarFeedback(i, false)} style={{ padding:'6px 12px', background:'#3a0000', color:'#ff6b6b', border:'1px solid #ff6b6b44', borderRadius:'8px', fontSize:'13px', cursor:'pointer' }}>👎</button>
                            </div>
                          ) : (
                            <div style={{ fontSize:'12px', color:'#22c55e' }}>✅ Gracias por tu valoración.</div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Suspense>
        </ErrorBoundary>
      )}

      {/* Convenio: se mantiene montado (oculto) mientras se consulta el chat que viene de él,
          para volver al mismo artículo y a la misma posición. */}
      {(tab === 'convenio' || conservarConvenio) && (
        <div style={{ display: tab === 'convenio' ? 'block' : 'none' }}>
          <ErrorBoundary key="convenio" temaOscuro={temaOscuro}>
            <Suspense fallback={<div style={{ padding:'2rem', textAlign:'center', color:TEXT2 }}>Cargando convenio...</div>}>
              <ConvenioTab temaOscuro={temaOscuro} onPreguntar={enviar} onVerPdf={setPdfVisor} />
            </Suspense>
          </ErrorBoundary>
        </div>
      )}

      {/* ===== HORARIOS (pestaña de entrada): botones Libro de horarios / Bus en vivo / Rutas de personal.
          La tarjeta "Tu turno" se pasa como cabecera y solo se ve en su pantalla de entrada. ===== */}
      {tab === 'horarios' && (
        <ErrorBoundary key="horarios" temaOscuro={temaOscuro}>
          <Suspense fallback={<div style={{ padding:'2rem', textAlign:'center', color:TEXT2 }}>Cargando horarios...</div>}>
            <HorariosYRutas
              key={claveHorarios}
              temaOscuro={temaOscuro}
              densidad={densidad}
              cabecera={
                <ProximoTurno perfil={perfil} onVerTurnos={()=>setTab('misTurnos')} densidad={densidad} />
              }
              pie={
                <>
                  {/* Asistente IA (tarjeta que abre el chat) */}
                  <AsistenteCard
                    e={densidad}
                    onClick={() => { setOrigenChat('horarios'); window.scrollTo({ top: 0 }); setTab('chat'); }}
                  />

                  {/* Noticias y avisos: solo la de última hora + "Ver todas" */}
                  {ultimaHora && (
                    <div style={{ marginTop: `${Math.round(14 * densidad)}px` }}>
                      <TituloSeccion
                        TEXT={TEXT}
                        derecha={
                          <button onClick={() => setTab('tablon')} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'transparent', border: 'none', color: TEXT, fontSize: '15px', fontWeight: 500, cursor: 'pointer', padding: '6px 0 6px 10px', fontFamily: 'inherit' }}>
                            Ver todas <FlechaFina color={TEXT} size={15} />
                          </button>
                        }
                      >
                        Noticias y avisos
                      </TituloSeccion>
                      <TarjetaNoticia noticia={ultimaHora} e={densidad} isDark={isDark} TEXT={TEXT} onClick={() => setNoticiaSeleccionada(ultimaHora)} />
                    </div>
                  )}
                </>
              }
            />
          </Suspense>
        </ErrorBoundary>
      )}

      {/* Nómina (se abre desde Herramientas) */}
      {tab === 'nomina' && (
        <ErrorBoundary key="nomina" temaOscuro={temaOscuro}>
          <Suspense fallback={<div style={{ padding:'2rem', textAlign:'center', color:TEXT2 }}>Cargando nómina...</div>}>
            <div style={{ maxWidth:'760px',margin:'0 auto',padding:'1.25rem',paddingBottom:'130px',animation:'fadein 0.3s ease' }}>
              <div style={{ ...glassCardStyle, padding:'1.5rem',marginBottom:'1rem',display:'flex',alignItems:'center',gap:'16px' }}>
                <div style={{ fontSize:'32px', display:'flex', alignItems:'center', justifyContent:'center', color:BLUE }}><FaCalculator size={32} /></div>
                <div style={{ flex:1 }}><div style={{ fontWeight:900,fontSize:'16px',marginBottom:'2px' }}>Comprueba tu <span style={{ color:BLUE }}>nomina</span></div><div style={{ fontSize:'12px',color:TEXT2 }}>Salamanca de Transportes SA</div></div>
                <button onClick={() => setTab('herramientas')} style={{ padding:'7px 12px',background:BG3,border:'1px solid '+BORDER,borderRadius:'10px',color:TEXT2,fontSize:'12px',cursor:'pointer' }}>← Volver</button>
              </div>
              <div style={{ ...glassCardStyle, overflow:'hidden',height:'calc(100vh - 320px)',minHeight:'520px' }}>
                <iframe src="https://nominacgt.netlify.app" title="Comprueba tu nomina" style={{ width:'100%',height:'100%',border:'none',display:'block' }} loading="lazy" />
              </div>
            </div>
          </Suspense>
        </ErrorBoundary>
      )}

      {/* Notas (recordatorios libres + notas de los días; se abre desde Herramientas) */}
      {tab === 'notas' && (
        <ErrorBoundary key="notas" temaOscuro={temaOscuro}>
          <Suspense fallback={<div style={{ padding:'2rem', textAlign:'center', color:TEXT2 }}>Cargando notas...</div>}>
            <NotasView perfil={perfil} temaOscuro={temaOscuro} onVolver={() => setTab('herramientas')} />
          </Suspense>
        </ErrorBoundary>
      )}

      {/* Tablón (con sub-pestañas Avisos / Acción Sindical) */}
      {tab === 'tablon' && (
        <ErrorBoundary key="tablon" temaOscuro={temaOscuro}>
          <Suspense fallback={<div style={{ padding:'2rem', textAlign:'center', color:TEXT2 }}>Cargando tablón...</div>}>
            <Tablon perfil={perfil} temaOscuro={temaOscuro} />
          </Suspense>
        </ErrorBoundary>
      )}

      {/* Mis Turnos */}
      {tab === 'misTurnos' && (
        <ErrorBoundary key="misTurnos" temaOscuro={temaOscuro}>
          <Suspense fallback={<div style={{ padding:'2rem', textAlign:'center', color:TEXT2 }}>Cargando mis turnos...</div>}>
            <MisTurnos perfil={perfil} temaOscuro={temaOscuro} />
          </Suspense>
        </ErrorBoundary>
      )}

      {/* ===== HERRAMIENTAS (nómina, notas y contacto) ===== */}
      {tab === 'herramientas' && (
        <div style={{ maxWidth:'760px', margin:'0 auto', padding:'8px 16px 130px', animation:'fadein 0.3s ease' }}>
          <div style={{ fontSize:'18px', fontWeight:900, color:TEXT, margin:'4px 2px 4px' }}>Herramientas</div>
          <div style={{ fontSize:'12px', color:TEXT2, margin:'0 2px 14px' }}>Lo que no necesitas todos los días</div>
          <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
            {filaHerramienta({ icono:<FaCalculator size={18} color="#fff" />, fondoIcono:BLUE, titulo:'Revisa tu nómina', sub:'Comprueba que todo está correcto', onClick:()=>setTab('nomina') })}
            {filaHerramienta({ icono:ICONS.nota, fondoIcono:YELLOW, titulo:'Mis notas', sub:'Recordatorios y notas de tus días', onClick:()=>setTab('notas') })}
            {filaHerramienta({ icono:ICONS.mail, fondoIcono:R, titulo:'Contacto', sub:'Consulta al delegado', onClick:()=>setMostrarContacto(true) })}
          </div>
        </div>
      )}

      {/* Ajustes: tema, cuenta, cerrar sesión y administración */}
      {tab === 'mas' && (
        <ErrorBoundary key="mas" temaOscuro={temaOscuro}>
          <Suspense fallback={<div style={{ padding:'2rem', textAlign:'center', color:TEXT2 }}>Cargando ajustes...</div>}>
            <Ajustes
              perfil={perfil}
              temaOscuro={temaOscuro}
              setTemaOscuro={setTemaOscuro}
              onAdmin={() => setMostrarAdmin(true)}
              onCerrarSesion={cerrarSesion}
              onChangePassword={() => setRecuperandoPassword(true)}
              version={APP_VERSION}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      {/* PDF VISOR */}
      {pdfVisor && (
        <PDFViewer
          url={pdfVisor.url}
          titulo={pdfVisor.titulo}
          downloadName={pdfVisor.titulo + '.pdf'}
          onCerrar={() => setPdfVisor(null)}
          temaOscuro={temaOscuro}
        />
      )}

      {/* Navegación inferior (a todo el ancho, con la onda roja encima): Inicio, Herramientas, Convenio, Tablón y Ajustes */}
      <div style={{ position:'fixed',left:0,right:0,bottom:0,height:'calc(74px + env(safe-area-inset-bottom))',paddingBottom:'env(safe-area-inset-bottom)',boxSizing:'border-box',background:isDark?'linear-gradient(180deg, #0d0d0e 0%, #060607 100%)':'#ffffff',borderTop:'1px solid '+(isDark?'rgba(255,255,255,0.1)':'rgba(15,23,42,0.1)'),display:'flex',justifyContent:'center',zIndex:50 }}>
        <svg aria-hidden="true" viewBox="0 0 1206 60" preserveAspectRatio="none" style={{ position:'absolute',left:0,right:0,top:'-31px',width:'100%',height:'30px',pointerEvents:'none' }}>
          <defs>
            <linearGradient id="ondaNavRoja" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#E30613" stopOpacity="0.15" />
              <stop offset="0.3" stopColor="#E30613" stopOpacity="0.65" />
              <stop offset="0.7" stopColor="#ff2a2a" stopOpacity="0.95" />
              <stop offset="1" stopColor="#E30613" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <path d="M0 46 C 230 34, 380 56, 610 42 S 990 8, 1206 38" fill="none" stroke="url(#ondaNavRoja)" strokeWidth="3" style={{ filter:'drop-shadow(0 0 6px rgba(227,6,19,0.9))' }} />
          <path d="M0 54 C 270 44, 430 58, 650 50 S 1010 24, 1206 46" fill="none" stroke="url(#ondaNavRoja)" strokeWidth="1.6" opacity="0.5" />
        </svg>
        <div style={{ width:'100%',maxWidth:'760px',display:'flex' }}>
          <NavBtn id="horarios"     label="Inicio"       icon={ICONS.home}      grupo={['horarios', 'misTurnos']} />
          <NavBtn id="herramientas" label="Herramientas" icon={ICONS.tools}     grupo={['herramientas', 'nomina', 'notas']} />
          <NavBtn id="convenio"     label="Convenio"     icon={ICONS.fileText} />
          <NavBtn id="tablon"       label="Tablón"       icon={ICONS.megaphone} />
          <NavBtn id="mas"          label="Ajustes"      icon={ICONS.settings} />
        </div>
      </div>
      {perfil?.estado === 'activo' && (
  <NovedadesPopup perfil={perfil} temaOscuro={temaOscuro} />
)}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────── */
/* Flecha fina (›) como la del diseño                                */
/* ─────────────────────────────────────────────────────────────── */
function FlechaFina({ color = R, size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>
      <polyline points="9 4 17 12 9 20" />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────── */
/* Título de sección: barra roja, título en mayúsculas y acción      */
/* ─────────────────────────────────────────────────────────────── */
function TituloSeccion({ children, TEXT, derecha = null }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '0 2px 8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span aria-hidden="true" style={{ width: '5px', height: '22px', borderRadius: '3px', background: R, boxShadow: '0 0 10px rgba(227,6,19,0.8)' }} />
        <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 800, letterSpacing: '0.03em', textTransform: 'uppercase', color: TEXT }}>{children}</h2>
      </div>
      {derecha}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────── */
/* Tarjeta "Asistente IA": fondo rojo oscuro con ondas, chip y flecha */
/* ─────────────────────────────────────────────────────────────── */
function AsistenteCard({ onClick, e = 1 }) {
  const p = (n) => Math.round(n * e);
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: `${p(12)}px`,
        padding: `${p(10)}px 14px ${p(10)}px 10px`,
        background: 'radial-gradient(ellipse at 85% 0%, rgba(227,6,19,0.5) 0%, rgba(227,6,19,0) 55%), linear-gradient(135deg, #2c0508 0%, #12070a 55%, #3b060b 100%)',
        border: '1.5px solid #d9101c',
        borderRadius: '26px',
        boxShadow: '0 0 26px rgba(227,6,19,0.3), inset 0 1px 0 rgba(255,255,255,0.08)',
        cursor: 'pointer',
        textAlign: 'left',
        fontFamily: 'inherit',
        color: '#ffffff',
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      {/* Ondas rojas de fondo (esquina superior derecha) */}
      <svg aria-hidden="true" viewBox="0 0 400 120" preserveAspectRatio="none" style={{ position: 'absolute', right: 0, top: 0, width: '70%', height: '100%', pointerEvents: 'none', opacity: 0.8 }}>
        <g fill="none" stroke="#ff2a2a" strokeLinecap="round">
          <path d="M0 110 C 120 70, 220 20, 400 8" strokeWidth="1.6" opacity="0.7" />
          <path d="M40 120 C 160 80, 260 36, 400 24" strokeWidth="1.2" opacity="0.5" />
          <path d="M100 120 C 210 92, 300 52, 400 44" strokeWidth="2.2" opacity="0.6" />
          <path d="M180 120 C 270 100, 340 70, 400 66" strokeWidth="1" opacity="0.45" />
        </g>
      </svg>

      <span style={{ position: 'relative', width: `${p(62)}px`, height: `${p(62)}px`, borderRadius: `${p(16)}px`, overflow: 'hidden', flexShrink: 0, border: '1px solid rgba(120,190,255,0.45)', boxShadow: '0 0 20px rgba(60,140,255,0.35), 0 6px 16px rgba(0,0,0,0.5)' }}>
        <img
          src="/inicio-chip-ia.png?v=3"
          alt="Chat IA"
          onError={(e) => { if (!e.currentTarget.dataset.f) { e.currentTarget.dataset.f = '1'; e.currentTarget.src = '/inicio-chip-ia.jpg'; } }}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </span>
      <span style={{ position: 'relative', flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontSize: `${p(21)}px`, fontWeight: 800, letterSpacing: '-0.01em', lineHeight: 1.15 }}>
          Asistente <span style={{ color: '#ff2a2a' }}>IA</span>
        </span>
        <span style={{ display: 'block', fontSize: `${p(13)}px`, marginTop: '2px', lineHeight: 1.3, color: 'rgba(255,255,255,0.88)' }}>
          Consulta sobre el Convenio 2024-2027 y resuelve tus dudas
        </span>
      </span>
      <span aria-hidden="true" style={{ position: 'relative', width: `${p(40)}px`, height: `${p(40)}px`, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at 35% 25%, #ff5a4f 0%, #e5201b 50%, #b00d12 100%)', boxShadow: '0 0 18px rgba(227,6,19,0.75), inset 0 2px 3px rgba(255,255,255,0.3)' }}>
        <FlechaFina color="#ffffff" size={22} />
      </span>
    </button>
  );
}

/* ─────────────────────────────────────────────────────────────── */
/* Tarjeta de noticia: logo CGT, etiqueta ÚLTIMA HORA, título, fecha */
/* ─────────────────────────────────────────────────────────────── */
function TarjetaNoticia({ noticia, isDark, TEXT, onClick, e = 1 }) {
  const p = (n) => Math.round(n * e);
  const fecha = noticia.fecha
    ? new Date(noticia.fecha).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
    : '';
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick?.(); } }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: `${p(12)}px`,
        padding: `${p(10)}px 14px ${p(10)}px 12px`,
        background: isDark ? 'linear-gradient(180deg, #141415 0%, #0a0a0b 100%)' : '#ffffff',
        border: '1px solid ' + (isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.08)'),
        borderRadius: '24px',
        boxShadow: isDark ? '0 8px 22px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.06)' : '0 8px 22px rgba(15,23,42,0.08)',
        cursor: 'pointer',
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      {noticia.imagen_url ? (
        <img src={noticia.imagen_url} alt="" style={{ width: `${p(64)}px`, height: `${p(64)}px`, borderRadius: '14px', objectFit: 'cover', flexShrink: 0 }} />
      ) : (
        <img
          src="/inicio-logo-cgt.png?v=3"
          alt="CGT Salamanca"
          onError={(e) => { if (!e.currentTarget.dataset.f) { e.currentTarget.dataset.f = '1'; e.currentTarget.src = '/inicio-logo-cgt.jpg'; } }}
          style={{ height: `${p(76)}px`, width: 'auto', maxWidth: `${p(60)}px`, objectFit: 'contain', borderRadius: '10px', flexShrink: 0, boxShadow: '0 0 16px rgba(227,6,19,0.35)' }}
        />
      )}

      <div style={{ flex: 1, minWidth: 0 }}>
        <span style={{
          display: 'inline-block',
          padding: `${p(4)}px 12px`,
          borderRadius: '999px',
          fontSize: `${p(11.5)}px`,
          fontWeight: 800,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          background: 'linear-gradient(180deg, #f0141f 0%, #c40511 100%)',
          color: '#ffffff',
          boxShadow: '0 0 14px rgba(227,6,19,0.55)',
        }}>
          Última hora
        </span>
        <div style={{ fontSize: `${p(17)}px`, fontWeight: 800, color: TEXT, marginTop: `${p(5)}px`, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {noticia.titulo}
        </div>
        {fecha && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: `${p(3)}px`, fontSize: `${p(13.5)}px`, color: isDark ? 'rgba(255,255,255,0.72)' : '#4b5563' }}>
            <FaCalendarAlt size={14} aria-hidden="true" />
            <span>{fecha}</span>
          </div>
        )}
      </div>

      <FlechaFina color={R} size={22} />
    </div>
  );
}
