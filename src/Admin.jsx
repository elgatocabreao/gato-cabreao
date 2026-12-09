import { useState, useEffect } from 'react';
import { supabase } from './supabase';

const R = '#E30613';
const BG = '#0a0a0a';
const BG2 = '#141414';
const BG3 = '#1e1e1e';
const BORDER = '#2a2a2a';
const TEXT = '#f5f5f5';
const TEXT2 = '#777';

const TIPO_LABEL = {
  chat: 'Chat (CGT BUS)',
  ocr: 'OCR de horarios',
};

const DESTACADO_LABEL = {
  ultima_hora: '🔴 Última hora',
  interes: '📰 Noticias de interés',
};

// Supabase Storage rechaza claves con acentos, espacios o símbolos raros
// ("Invalid key"). Esta función deja el nombre del archivo seguro.
const limpiarNombreArchivo = (nombre) =>
  nombre
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // quita acentos
    .replace(/[^a-zA-Z0-9._-]/g, '_') // espacios y símbolos -> _
    .replace(/_+/g, '_'); // evita guiones bajos repetidos

export default function Admin({ onVolver }) {
  // ============================================================
  // USUARIOS
  // ============================================================
  const [solicitudes, setSolicitudes] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);

  // ============================================================
  // NAVEGACIÓN
  // ============================================================
  const [tab, setTab] = useState('resumen');
  const [subTabUsuarios, setSubTabUsuarios] = useState('pendientes');

  // ============================================================
  // NOTICIAS
  // ============================================================
  const [noticias, setNoticias] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [contenido, setContenido] = useState('');
  const [esUrgente, setEsUrgente] = useState(false);
  const [destacado, setDestacado] = useState('interes');
  const [archivoPdf, setArchivoPdf] = useState(null);
  const [archivoImagen, setArchivoImagen] = useState(null);
  const [cargandoNoticia, setCargandoNoticia] = useState(false);

  // ============================================================
  // CONSUMO IA
  // ============================================================
  const [usoIA, setUsoIA] = useState([]);
  const [cargandoUso, setCargandoUso] = useState(true);

  // ============================================================
  // FEEDBACK
  // ============================================================
  const [feedback, setFeedback] = useState([]);
  const [cargandoFeedback, setCargandoFeedback] = useState(true);
  const [errorFeedback, setErrorFeedback] = useState('');
  const [filtroFeedback, setFiltroFeedback] = useState('todos');

  // ============================================================
  // CARGA INICIAL
  // ============================================================
  useEffect(() => {
    cargarDatos();
    cargarNoticias();
    cargarUsoIA();
    cargarFeedback();
  }, []);

  // ============================================================
  // USUARIOS
  // ============================================================
  const cargarDatos = async () => {
    setCargando(true);

    try {
      const { data: pendientes, error: errorPendientes } = await supabase
        .from('perfiles')
        .select('*')
        .eq('estado', 'pendiente')
        .order('fecha_solicitud', { ascending: false });

      const { data: activos, error: errorActivos } = await supabase
        .from('perfiles')
        .select('*')
        .eq('estado', 'activo')
        .order('fecha_solicitud', { ascending: false });

      if (errorPendientes) {
        console.error('Error cargando solicitudes:', errorPendientes.message);
      }

      if (errorActivos) {
        console.error('Error cargando usuarios:', errorActivos.message);
      }

      setSolicitudes(pendientes || []);
      setUsuarios(activos || []);
    } catch (error) {
      console.error('Error cargando usuarios:', error);
      setSolicitudes([]);
      setUsuarios([]);
    }

    setCargando(false);
  };

  const aprobar = async (id) => {
    const { error } = await supabase
      .from('perfiles')
      .update({
        estado: 'activo',
        fecha_aprobacion: new Date().toISOString(),
      })
      .eq('id', id);

    if (error) {
      alert('Error al aprobar: ' + error.message);
      return;
    }

    cargarDatos();
  };

  const rechazar = async (id) => {
    const confirmar = confirm(
      '¿Seguro que quieres rechazar esta solicitud?'
    );

    if (!confirmar) return;

    const { error } = await supabase
      .from('perfiles')
      .update({ estado: 'rechazado' })
      .eq('id', id);

    if (error) {
      alert('Error al rechazar: ' + error.message);
      return;
    }

    cargarDatos();
  };

  const revocar = async (id) => {
    const confirmar = confirm(
      '¿Seguro que quieres revocar el acceso de este usuario?'
    );

    if (!confirmar) return;

    const { error } = await supabase
      .from('perfiles')
      .update({ estado: 'pendiente' })
      .eq('id', id);

    if (error) {
      alert('Error al revocar: ' + error.message);
      return;
    }

    cargarDatos();
  };

  // ============================================================
  // NOTICIAS
  // ============================================================
  const cargarNoticias = async () => {
    const { data, error } = await supabase
      .from('noticias')
      .select('*')
      .order('fecha', { ascending: false });

    if (error) {
      console.error('Error cargando noticias:', error.message);
      return;
    }

    setNoticias(data || []);
  };

  const subirNoticia = async () => {
    if (!titulo.trim()) {
      alert('Escribe un título');
      return;
    }

    if (!destacado) {
      alert('Elige en qué bloque del Tablón debe aparecer');
      return;
    }

    setCargandoNoticia(true);

    let pdf_url = null;
    let imagen_url = null;
    let tipo = 'texto';

    // ------------------------------------------------------------
    // PDF
    // ------------------------------------------------------------
    if (archivoPdf) {
      tipo = 'pdf';

      const nombreArchivo = `${Date.now()}_${limpiarNombreArchivo(
        archivoPdf.name
      )}`;

      const { error: errorSubida } = await supabase.storage
        .from('PDFS_NOTICIAS')
        .upload(nombreArchivo, archivoPdf);

      if (errorSubida) {
        alert('Error al subir el PDF: ' + errorSubida.message);
        setCargandoNoticia(false);
        return;
      }

      const { data: urlData } = supabase.storage
        .from('PDFS_NOTICIAS')
        .getPublicUrl(nombreArchivo);

      pdf_url = urlData.publicUrl;
    }

    // ------------------------------------------------------------
    // IMAGEN
    // ------------------------------------------------------------
    if (archivoImagen) {
      tipo = 'imagen';

      const nombreArchivoImg = `${Date.now()}_${limpiarNombreArchivo(
        archivoImagen.name
      )}`;

      const { error: errorSubidaImg } = await supabase.storage
        .from('IMAGENES_NOTICIAS')
        .upload(nombreArchivoImg, archivoImagen);

      if (errorSubidaImg) {
        alert(
          'Error al subir la imagen: ' + errorSubidaImg.message
        );
        setCargandoNoticia(false);
        return;
      }

      const { data: urlDataImg } = supabase.storage
        .from('IMAGENES_NOTICIAS')
        .getPublicUrl(nombreArchivoImg);

      imagen_url = urlDataImg.publicUrl;
    }

    // ------------------------------------------------------------
    // GUARDAR NOTICIA
    // ------------------------------------------------------------
    const { error } = await supabase
      .from('noticias')
      .insert([
        {
          titulo: titulo,
          contenido: contenido,
          es_urgente: esUrgente,
          destacado: destacado,
          tipo: tipo,
          pdf_url: pdf_url,
          imagen_url: imagen_url,
          fecha: new Date().toISOString(),
        },
      ]);

    setCargandoNoticia(false);

    if (error) {
      alert('Error al guardar: ' + error.message);
      return;
    }

    alert('Contenido publicado correctamente');

    setTitulo('');
    setContenido('');
    setEsUrgente(false);
    setDestacado('interes');
    setArchivoPdf(null);
    setArchivoImagen(null);

    cargarNoticias();
  };

  const eliminarNoticia = async (id, pdf_url, imagen_url) => {
    if (!confirm('¿Seguro que quieres eliminar esta noticia?')) {
      return;
    }

    // decodeURIComponent: las noticias antiguas tienen %20 en la URL
    // y el nombre real del archivo en Storage lleva espacios.
    if (pdf_url) {
      const nombreArchivo = decodeURIComponent(pdf_url.split('/').pop());

      await supabase.storage
        .from('PDFS_NOTICIAS')
        .remove([nombreArchivo]);
    }

    if (imagen_url) {
      const nombreArchivoImg = decodeURIComponent(
        imagen_url.split('/').pop()
      );

      await supabase.storage
        .from('IMAGENES_NOTICIAS')
        .remove([nombreArchivoImg]);
    }

    const { error } = await supabase
      .from('noticias')
      .delete()
      .eq('id', id);

    if (error) {
      alert('Error al eliminar: ' + error.message);
      return;
    }

    cargarNoticias();
  };

  // ============================================================
  // CONSUMO IA
  // ============================================================
  const cargarUsoIA = async () => {
    setCargandoUso(true);

    const { data, error } = await supabase
      .from('ai_usage_log')
      .select(
        'tipo, modelo, tokens_prompt, tokens_completion, tokens_total, created_at'
      )
      .order('created_at', { ascending: false })
      .limit(5000);

    if (error) {
      console.error(
        'Error cargando ai_usage_log:',
        error.message
      );
    }

    setUsoIA(data || []);
    setCargandoUso(false);
  };

  // ============================================================
  // FEEDBACK
  // ============================================================
  const cargarFeedback = async () => {
    setCargandoFeedback(true);
    setErrorFeedback('');

    const { data: feedbackData, error: feedbackError } = await supabase
      .from('feedback_respuestas')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1000);

    if (feedbackError) {
      console.error(
        'Error cargando feedback:',
        feedbackError.message
      );

      setErrorFeedback(feedbackError.message);
      setFeedback([]);
      setCargandoFeedback(false);
      return;
    }

    const listaFeedback = feedbackData || [];

    // Obtener los usuarios que han realizado valoraciones
    const userIds = [
      ...new Set(
        listaFeedback
          .map((f) => f.user_id)
          .filter(Boolean)
      ),
    ];

    let perfilesMap = {};

    if (userIds.length > 0) {
      const { data: perfiles, error: perfilesError } = await supabase
        .from('perfiles')
        .select('id, nombre, email')
        .in('id', userIds);

      if (perfilesError) {
        console.error(
          'Error cargando usuarios del feedback:',
          perfilesError.message
        );
      } else {
        perfilesMap = (perfiles || []).reduce((map, perfil) => {
          map[perfil.id] = perfil;
          return map;
        }, {});
      }
    }

    const feedbackConUsuario = listaFeedback.map((f) => ({
      ...f,
      usuario: perfilesMap[f.user_id] || null,
    }));

    setFeedback(feedbackConUsuario);
    setCargandoFeedback(false);
  };

  // ============================================================
  // FUNCIONES AUXILIARES
  // ============================================================
  const formatearNumero = (n) =>
    (n || 0).toLocaleString('es-ES');

  const formatearFecha = (fecha) => {
    if (!fecha) return 'Sin fecha';

    try {
      return new Date(fecha).toLocaleDateString(
        'es-ES',
        {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }
      );
    } catch {
      return 'Fecha no disponible';
    }
  };

  const esFeedbackPositivo = (rating) => {
    return (
      rating === true ||
      rating === 'true' ||
      rating === 1 ||
      rating === '1' ||
      rating === 'up' ||
      rating === 'positive' ||
      rating === 'positivo'
    );
  };

  const esFeedbackNegativo = (rating) => {
    return (
      rating === false ||
      rating === 'false' ||
      rating === 0 ||
      rating === '0' ||
      rating === 'down' ||
      rating === 'negative' ||
      rating === 'negativo'
    );
  };

  // ============================================================
  // ESTADÍSTICAS FEEDBACK
  // ============================================================
  const totalFeedback = feedback.length;

  const feedbackPositivos = feedback.filter((f) =>
    esFeedbackPositivo(f.rating)
  ).length;

  const feedbackNegativos = feedback.filter((f) =>
    esFeedbackNegativo(f.rating)
  ).length;

  const porcentajeSatisfaccion =
    totalFeedback > 0
      ? Math.round(
          (feedbackPositivos / totalFeedback) * 100
        )
      : 0;

  const feedbackFiltrado = feedback.filter((f) => {
    if (filtroFeedback === 'positivos') {
      return esFeedbackPositivo(f.rating);
    }

    if (filtroFeedback === 'negativos') {
      return esFeedbackNegativo(f.rating);
    }

    return true;
  });

  // ============================================================
  // ESTADÍSTICAS IA
  // ============================================================
  const totalLlamadas = usoIA.length;

  const totalTokens = usoIA.reduce(
    (acc, r) => acc + (r.tokens_total || 0),
    0
  );

  const hace30dias =
    Date.now() - 30 * 24 * 60 * 60 * 1000;

  const tokens30dias = usoIA
    .filter(
      (r) =>
        new Date(r.created_at).getTime() >= hace30dias
    )
    .reduce(
      (acc, r) => acc + (r.tokens_total || 0),
      0
    );

  const resumenPorTipoModeloMap = {};

  usoIA.forEach((r) => {
    const key = `${r.tipo}__${r.modelo}`;

    if (!resumenPorTipoModeloMap[key]) {
      resumenPorTipoModeloMap[key] = {
        tipo: r.tipo,
        modelo: r.modelo,
        llamadas: 0,
        tokensPrompt: 0,
        tokensCompletion: 0,
        tokensTotal: 0,
      };
    }

    resumenPorTipoModeloMap[key].llamadas += 1;
    resumenPorTipoModeloMap[key].tokensPrompt +=
      r.tokens_prompt || 0;
    resumenPorTipoModeloMap[key].tokensCompletion +=
      r.tokens_completion || 0;
    resumenPorTipoModeloMap[key].tokensTotal +=
      r.tokens_total || 0;
  });

  const filasResumen = Object.values(
    resumenPorTipoModeloMap
  ).sort(
    (a, b) => b.tokensTotal - a.tokensTotal
  );

  // ============================================================
  // ESTILOS
  // ============================================================
  const card = {
    background: BG2,
    border: `1px solid ${BORDER}`,
    borderRadius: '12px',
  };

  const tabButton = (activo) => ({
    flex: 1,
    minWidth: '100px',
    padding: '10px 8px',
    background: activo ? R : 'transparent',
    color: activo ? '#fff' : TEXT2,
    border: 'none',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 700,
    cursor: 'pointer',
  });

  const smallButton = (activo) => ({
    padding: '7px 12px',
    background: activo ? BG3 : 'transparent',
    color: activo ? TEXT : TEXT2,
    border: `1px solid ${activo ? R : BORDER}`,
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: activo ? 700 : 500,
    cursor: 'pointer',
  });

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <div
      style={{
        minHeight: '100vh',
        background: BG,
        color: TEXT,
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        paddingTop: 'calc(1rem + env(safe-area-inset-top))',
        paddingRight: '1rem',
        paddingBottom: '1rem',
        paddingLeft: '1rem',
        boxSizing: 'border-box',
      }}
    >
      <style>{`
        .admin-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
        }

        .admin-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        .admin-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }

        .admin-main-tabs {
          display: flex;
          gap: 6px;
          margin-bottom: 1rem;
          background: ${BG2};
          padding: 4px;
          border-radius: 10px;
          border: 1px solid ${BORDER};
          flex-wrap: wrap;
        }

        .admin-feedback-answer {
          white-space: pre-wrap;
          line-height: 1.6;
          max-height: 350px;
          overflow-y: auto;
        }

        @media (max-width: 800px) {
          .admin-grid-4 {
            grid-template-columns: repeat(2, 1fr);
          }

          .admin-grid-3 {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .admin-grid-2 {
            grid-template-columns: 1fr;
          }

          .admin-grid-4 {
            grid-template-columns: repeat(2, 1fr);
          }

          .admin-main-tabs button {
            min-width: 80px !important;
            font-size: 12px !important;
          }
        }
      `}</style>

      <div
        style={{
          maxWidth: '1150px',
          margin: '0 auto',
        }}
      >
        {/* ======================================================
            CABECERA
        ====================================================== */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '1.5rem',
          }}
        >
          <button
            onClick={onVolver}
            style={{
              padding: '8px 14px',
              background: BG2,
              border: `1px solid ${BORDER}`,
              borderRadius: '8px',
              color: TEXT2,
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            ← Volver
          </button>

          <div
            style={{
              fontWeight: 900,
              fontSize: '18px',
            }}
          >
            Panel de{' '}
            <span style={{ color: R }}>
              Administración
            </span>
          </div>
        </div>

        {/* ======================================================
            TARJETAS PRINCIPALES
        ====================================================== */}
        <div
          className="admin-grid-4"
          style={{ marginBottom: '1rem' }}
        >
          <div
            style={{
              ...card,
              padding: '1rem',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: '28px',
                fontWeight: 900,
                color: R,
              }}
            >
              {solicitudes.length}
            </div>

            <div
              style={{
                fontSize: '12px',
                color: TEXT2,
              }}
            >
              Solicitudes
            </div>
          </div>

          <div
            style={{
              ...card,
              padding: '1rem',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: '28px',
                fontWeight: 900,
                color: '#22c55e',
              }}
            >
              {usuarios.length}
            </div>

            <div
              style={{
                fontSize: '12px',
                color: TEXT2,
              }}
            >
              Usuarios activos
            </div>
          </div>

          <div
            style={{
              ...card,
              padding: '1rem',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: '28px',
                fontWeight: 900,
                color: '#22c55e',
              }}
            >
              {feedbackPositivos}
            </div>

            <div
              style={{
                fontSize: '12px',
                color: TEXT2,
              }}
            >
              👍 Feedback positivo
            </div>
          </div>

          <div
            style={{
              ...card,
              padding: '1rem',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: '28px',
                fontWeight: 900,
                color:
                  feedbackNegativos > 0
                    ? '#ff6b6b'
                    : TEXT2,
              }}
            >
              {feedbackNegativos}
            </div>

            <div
              style={{
                fontSize: '12px',
                color: TEXT2,
              }}
            >
              👎 Feedback negativo
            </div>
          </div>
        </div>

        {/* ======================================================
            TABS PRINCIPALES
        ====================================================== */}
        <div className="admin-main-tabs">
          <button
            onClick={() => setTab('resumen')}
            style={tabButton(tab === 'resumen')}
          >
            Resumen
          </button>

          <button
            onClick={() => setTab('feedback')}
            style={tabButton(tab === 'feedback')}
          >
            Feedback
            {feedbackNegativos > 0 && (
              <span
                style={{
                  background: '#ff6b6b',
                  color: '#fff',
                  borderRadius: '999px',
                  padding: '1px 6px',
                  fontSize: '10px',
                  marginLeft: '5px',
                }}
              >
                {feedbackNegativos}
              </span>
            )}
          </button>

          <button
            onClick={() => setTab('usuarios')}
            style={tabButton(tab === 'usuarios')}
          >
            Usuarios
            {solicitudes.length > 0 && (
              <span
                style={{
                  background: '#fff',
                  color: R,
                  borderRadius: '999px',
                  padding: '1px 6px',
                  fontSize: '10px',
                  marginLeft: '5px',
                }}
              >
                {solicitudes.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setTab('noticias')}
            style={tabButton(tab === 'noticias')}
          >
            Noticias
          </button>

          <button
            onClick={() => setTab('consumo')}
            style={tabButton(tab === 'consumo')}
          >
            Consumo IA
          </button>
        </div>

        {/* ======================================================
            RESUMEN
        ====================================================== */}
        {tab === 'resumen' && (
          <div>
            <div
              style={{
                ...card,
                padding: '1.25rem',
                marginBottom: '1rem',
              }}
            >
              <div
                style={{
                  fontWeight: 900,
                  fontSize: '18px',
                  marginBottom: '5px',
                }}
              >
                Resumen del panel
              </div>

              <div
                style={{
                  fontSize: '13px',
                  color: TEXT2,
                }}
              >
                Estado general de usuarios, feedback y uso
                de la inteligencia artificial.
              </div>
            </div>

            <div
              className="admin-grid-3"
              style={{ marginBottom: '1rem' }}
            >
              <div
                style={{
                  ...card,
                  padding: '1.25rem',
                }}
              >
                <div
                  style={{
                    color: TEXT2,
                    fontSize: '12px',
                    marginBottom: '8px',
                  }}
                >
                  VALORACIONES
                </div>

                <div
                  style={{
                    fontSize: '30px',
                    fontWeight: 900,
                  }}
                >
                  {totalFeedback}
                </div>

                <div
                  style={{
                    fontSize: '12px',
                    color: TEXT2,
                    marginTop: '5px',
                  }}
                >
                  {feedbackPositivos} positivas ·{' '}
                  {feedbackNegativos} negativas
                </div>
              </div>

              <div
                style={{
                  ...card,
                  padding: '1.25rem',
                }}
              >
                <div
                  style={{
                    color: TEXT2,
                    fontSize: '12px',
                    marginBottom: '8px',
                  }}
                >
                  SATISFACCIÓN
                </div>

                <div
                  style={{
                    fontSize: '30px',
                    fontWeight: 900,
                    color:
                      totalFeedback > 0
                        ? '#22c55e'
                        : TEXT2,
                  }}
                >
                  {totalFeedback > 0
                    ? `${porcentajeSatisfaccion}%`
                    : '—'}
                </div>

                <div
                  style={{
                    fontSize: '12px',
                    color: TEXT2,
                    marginTop: '5px',
                  }}
                >
                  Respuestas positivas
                </div>
              </div>

              <div
                style={{
                  ...card,
                  padding: '1.25rem',
                }}
              >
                <div
                  style={{
                    color: TEXT2,
                    fontSize: '12px',
                    marginBottom: '8px',
                  }}
                >
                  LLAMADAS IA
                </div>

                <div
                  style={{
                    fontSize: '30px',
                    fontWeight: 900,
                    color: R,
                  }}
                >
                  {formatearNumero(totalLlamadas)}
                </div>

                <div
                  style={{
                    fontSize: '12px',
                    color: TEXT2,
                    marginTop: '5px',
                  }}
                >
                  Registradas en ai_usage_log
                </div>
              </div>
            </div>

            <div
              style={{
                ...card,
                padding: '1.25rem',
              }}
            >
              <div
                style={{
                  fontWeight: 800,
                  fontSize: '15px',
                  marginBottom: '12px',
                }}
              >
                Último feedback recibido
              </div>

              {cargandoFeedback ? (
                <div
                  style={{
                    color: TEXT2,
                    fontSize: '13px',
                  }}
                >
                  Cargando...
                </div>
              ) : feedback.length === 0 ? (
                <div
                  style={{
                    color: TEXT2,
                    fontSize: '13px',
                  }}
                >
                  Todavía no hay valoraciones.
                </div>
              ) : (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  {feedback.slice(0, 3).map((f) => (
                    <div
                      key={f.id}
                      style={{
                        background: BG3,
                        border: `1px solid ${BORDER}`,
                        borderRadius: '10px',
                        padding: '12px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent:
                            'space-between',
                          gap: '10px',
                          marginBottom: '6px',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '20px',
                          }}
                        >
                          {esFeedbackPositivo(
                            f.rating
                          )
                            ? '👍'
                            : esFeedbackNegativo(
                                f.rating
                              )
                            ? '👎'
                            : '•'}
                        </span>

                        <span
                          style={{
                            fontSize: '11px',
                            color: TEXT2,
                          }}
                        >
                          {formatearFecha(
                            f.created_at
                          )}
                        </span>
                      </div>

                      <div
                        style={{
                          fontSize: '13px',
                          lineHeight: 1.5,
                        }}
                      >
                        {f.question ||
                          'Pregunta no disponible'}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => setTab('feedback')}
                style={{
                  marginTop: '12px',
                  width: '100%',
                  padding: '9px',
                  background: BG3,
                  color: TEXT,
                  border: `1px solid ${BORDER}`,
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Ver todo el feedback →
              </button>
            </div>
          </div>
        )}

        {/* ======================================================
            FEEDBACK
        ====================================================== */}
        {tab === 'feedback' && (
          <div>
            <div
              className="admin-grid-3"
              style={{ marginBottom: '1rem' }}
            >
              <div
                style={{
                  ...card,
                  padding: '1rem',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '25px',
                    fontWeight: 900,
                  }}
                >
                  {totalFeedback}
                </div>

                <div
                  style={{
                    fontSize: '12px',
                    color: TEXT2,
                  }}
                >
                  Total valoraciones
                </div>
              </div>

              <div
                style={{
                  ...card,
                  padding: '1rem',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '25px',
                    fontWeight: 900,
                    color: '#22c55e',
                  }}
                >
                  {feedbackPositivos}
                </div>

                <div
                  style={{
                    fontSize: '12px',
                    color: TEXT2,
                  }}
                >
                  👍 Positivas
                </div>
              </div>

              <div
                style={{
                  ...card,
                  padding: '1rem',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '25px',
                    fontWeight: 900,
                    color: '#ff6b6b',
                  }}
                >
                  {feedbackNegativos}
                </div>

                <div
                  style={{
                    fontSize: '12px',
                    color: TEXT2,
                  }}
                >
                  👎 Negativas
                </div>
              </div>
            </div>

            <div
              style={{
                ...card,
                padding: '1rem',
                marginBottom: '1rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: '15px',
                    }}
                  >
                    Valoraciones de las respuestas
                  </div>

                  <div
                    style={{
                      color: TEXT2,
                      fontSize: '12px',
                      marginTop: '3px',
                    }}
                  >
                    Aquí puedes detectar qué respuestas
                    del RAG necesitan mejorar.
                  </div>
                </div>

                <button
                  onClick={cargarFeedback}
                  style={{
                    ...smallButton(false),
                  }}
                >
                  ↻ Actualizar
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: '6px',
                  marginTop: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <button
                  onClick={() =>
                    setFiltroFeedback('todos')
                  }
                  style={smallButton(
                    filtroFeedback === 'todos'
                  )}
                >
                  Todos ({totalFeedback})
                </button>

                <button
                  onClick={() =>
                    setFiltroFeedback('positivos')
                  }
                  style={smallButton(
                    filtroFeedback === 'positivos'
                  )}
                >
                  👍 Positivos ({feedbackPositivos})
                </button>

                <button
                  onClick={() =>
                    setFiltroFeedback('negativos')
                  }
                  style={smallButton(
                    filtroFeedback === 'negativos'
                  )}
                >
                  👎 Negativos ({feedbackNegativos})
                </button>
              </div>
            </div>

            {cargandoFeedback && (
              <div
                style={{
                  ...card,
                  padding: '2rem',
                  textAlign: 'center',
                  color: TEXT2,
                }}
              >
                Cargando feedback...
              </div>
            )}

            {!cargandoFeedback && errorFeedback && (
              <div
                style={{
                  background: '#3a0000',
                  border: '1px solid #ff6b6b44',
                  borderRadius: '12px',
                  padding: '1rem',
                  color: '#ff6b6b',
                  fontSize: '13px',
                  lineHeight: 1.5,
                }}
              >
                <div
                  style={{
                    fontWeight: 800,
                    marginBottom: '5px',
                  }}
                >
                  No se puede leer el feedback
                </div>

                <div>{errorFeedback}</div>

                <div
                  style={{
                    marginTop: '8px',
                    color: TEXT2,
                    fontSize: '12px',
                  }}
                >
                  Si aparece un error de permisos de
                  Supabase/RLS, habrá que revisar la política
                  SELECT de la tabla feedback_respuestas.
                </div>
              </div>
            )}

            {!cargandoFeedback &&
              !errorFeedback &&
              feedbackFiltrado.length === 0 && (
                <div
                  style={{
                    ...card,
                    padding: '2rem',
                    textAlign: 'center',
                    color: TEXT2,
                  }}
                >
                  No hay valoraciones en este filtro.
                </div>
              )}

            {!cargandoFeedback &&
              !errorFeedback &&
              feedbackFiltrado.map((f) => (
                <div
                  key={f.id}
                  style={{
                    ...card,
                    padding: '1.15rem',
                    marginBottom: '10px',
                    borderLeft: `4px solid ${
                      esFeedbackPositivo(f.rating)
                        ? '#22c55e'
                        : esFeedbackNegativo(f.rating)
                        ? '#ff6b6b'
                        : BORDER
                    }`,
                  }}
                >
                  {/* CABECERA FEEDBACK */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent:
                        'space-between',
                      alignItems: 'flex-start',
                      gap: '12px',
                      marginBottom: '12px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                      }}
                    >
                      <div
                        style={{
                          fontSize: '28px',
                        }}
                      >
                        {esFeedbackPositivo(
                          f.rating
                        )
                          ? '👍'
                          : esFeedbackNegativo(
                              f.rating
                            )
                          ? '👎'
                          : '•'}
                      </div>

                      <div>
                        <div
                          style={{
                            fontSize: '12px',
                            color: TEXT,
                            fontWeight: 700,
                            marginBottom: '3px',
                          }}
                        >
                          👤 {f.usuario?.nombre || 'Usuario no identificado'}
                        </div>

                        {f.usuario?.email && (
                          <div
                            style={{
                              fontSize: '11px',
                              color: TEXT2,
                              marginBottom: '5px',
                            }}
                          >
                            {f.usuario.email}
                          </div>
                        )}

                        <div
                          style={{
                            fontWeight: 800,
                            fontSize: '14px',
                          }}
                        >
                          {esFeedbackPositivo(
                            f.rating
                          )
                            ? '👍'
                            : esFeedbackNegativo(
                                f.rating
                              )
                            ? '👎'
                            : '❓'}
                        </div>

                        <div
                          style={{
                            fontSize: '11px',
                            color: TEXT2,
                            marginTop: '3px',
                          }}
                        >
                          {formatearFecha(
                            f.created_at
                          )}
                        </div>
                      </div>
                    </div>

                    {f.chunks_used && (
                      <div
                        style={{
                          background: BG3,
                          border: `1px solid ${BORDER}`,
                          borderRadius: '999px',
                          padding: '4px 9px',
                          fontSize: '10px',
                          color: TEXT2,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {Array.isArray(
                          f.chunks_used
                        )
                          ? f.chunks_used.length
                          : 0}{' '}
                        fuentes
                      </div>
                    )}
                  </div>

                  {/* PREGUNTA */}
                  <div
                    style={{
                      background: BG3,
                      borderRadius: '10px',
                      padding: '11px',
                      marginBottom: '8px',
                    }}
                  >
                    <div
                      style={{
                        color: TEXT2,
                        fontSize: '10px',
                        fontWeight: 800,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        marginBottom: '5px',
                      }}
                    >
                      Pregunta del usuario
                    </div>

                    <div
                      style={{
                        fontSize: '13px',
                        lineHeight: 1.5,
                      }}
                    >
                      {f.question ||
                        'Pregunta no disponible'}
                    </div>
                  </div>

                  {/* RESPUESTA */}
                  <details>
                    <summary
                      style={{
                        cursor: 'pointer',
                        color: TEXT2,
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '5px 0',
                      }}
                    >
                      Ver respuesta completa
                    </summary>

                    <div
                      className="admin-feedback-answer"
                      style={{
                        background: BG3,
                        borderRadius: '10px',
                        padding: '11px',
                        marginTop: '7px',
                        fontSize: '12px',
                        color: '#ccc',
                      }}
                    >
                      {f.answer ||
                        'Respuesta no disponible'}
                    </div>
                  </details>

                  {/* CHUNKS */}
                  {Array.isArray(f.chunks_used) &&
                    f.chunks_used.length > 0 && (
                      <details
                        style={{
                          marginTop: '8px',
                        }}
                      >
                        <summary
                          style={{
                            cursor: 'pointer',
                            color: TEXT2,
                            fontSize: '11px',
                            fontWeight: 700,
                            padding: '5px 0',
                          }}
                        >
                          Ver IDs de fuentes utilizadas
                        </summary>

                        <div
                          style={{
                            marginTop: '7px',
                            background: BG3,
                            borderRadius: '10px',
                            padding: '10px',
                            fontSize: '10px',
                            color: TEXT2,
                            wordBreak: 'break-all',
                          }}
                        >
                          {f.chunks_used.join(', ')}
                        </div>
                      </details>
                    )}
                </div>
              ))}
          </div>
        )}

        {/* ======================================================
            USUARIOS
        ====================================================== */}
        {tab === 'usuarios' && (
          <div>
            <div
              style={{
                ...card,
                padding: '5px',
                marginBottom: '1rem',
                display: 'flex',
                gap: '5px',
              }}
            >
              <button
                onClick={() =>
                  setSubTabUsuarios('pendientes')
                }
                style={tabButton(
                  subTabUsuarios === 'pendientes'
                )}
              >
                Pendientes
                {solicitudes.length > 0 && (
                  <span
                    style={{
                      background: '#fff',
                      color: R,
                      borderRadius: '999px',
                      padding: '1px 6px',
                      fontSize: '10px',
                      marginLeft: '5px',
                    }}
                  >
                    {solicitudes.length}
                  </span>
                )}
              </button>

              <button
                onClick={() =>
                  setSubTabUsuarios('activos')
                }
                style={tabButton(
                  subTabUsuarios === 'activos'
                )}
              >
                Activos ({usuarios.length})
              </button>
            </div>

            {cargando && (
              <div
                style={{
                  ...card,
                  padding: '2rem',
                  textAlign: 'center',
                  color: TEXT2,
                }}
              >
                Cargando usuarios...
              </div>
            )}

            {/* PENDIENTES */}
            {!cargando &&
              subTabUsuarios === 'pendientes' && (
                <div>
                  {solicitudes.length === 0 && (
                    <div
                      style={{
                        ...card,
                        padding: '2rem',
                        textAlign: 'center',
                        color: TEXT2,
                      }}
                    >
                      No hay solicitudes pendientes
                    </div>
                  )}

                  {solicitudes.map((s) => (
                    <div
                      key={s.id}
                      style={{
                        ...card,
                        border: `1px solid ${R}44`,
                        padding: '1.25rem',
                        marginBottom: '10px',
                        borderLeft: `3px solid ${R}`,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent:
                            'space-between',
                          alignItems: 'flex-start',
                          gap: '12px',
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontWeight: 700,
                              fontSize: '15px',
                            }}
                          >
                            {s.nombre || 'Sin nombre'}
                          </div>

                          <div
                            style={{
                              fontSize: '13px',
                              color: TEXT2,
                              marginTop: '2px',
                            }}
                          >
                            {s.email}
                          </div>

                          <div
                            style={{
                              fontSize: '11px',
                              color: TEXT2,
                              marginTop: '5px',
                            }}
                          >
                            Solicitud:{' '}
                            {formatearFecha(
                              s.fecha_solicitud
                            )}
                          </div>
                        </div>

                        <span
                          style={{
                            background: '#7c3a00',
                            color: '#ff9944',
                            borderRadius: '999px',
                            padding: '3px 10px',
                            fontSize: '11px',
                            fontWeight: 700,
                          }}
                        >
                          Pendiente
                        </span>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          gap: '8px',
                          marginTop: '12px',
                        }}
                      >
                        <button
                          onClick={() =>
                            aprobar(s.id)
                          }
                          style={{
                            flex: 1,
                            padding: '9px',
                            background: '#14532d',
                            color: '#22c55e',
                            border:
                              '1px solid #22c55e44',
                            borderRadius: '8px',
                            fontSize: '13px',
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          ✓ Aprobar
                        </button>

                        <button
                          onClick={() =>
                            rechazar(s.id)
                          }
                          style={{
                            flex: 1,
                            padding: '9px',
                            background: '#3a0000',
                            color: '#ff6b6b',
                            border:
                              '1px solid #ff6b6b44',
                            borderRadius: '8px',
                            fontSize: '13px',
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          ✗ Rechazar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            {/* ACTIVOS */}
            {!cargando &&
              subTabUsuarios === 'activos' && (
                <div>
                  {usuarios.length === 0 && (
                    <div
                      style={{
                        ...card,
                        padding: '2rem',
                        textAlign: 'center',
                        color: TEXT2,
                      }}
                    >
                      No hay usuarios activos
                    </div>
                  )}

                  {usuarios.map((u) => (
                    <div
                      key={u.id}
                      style={{
                        ...card,
                        padding: '1.15rem',
                        marginBottom: '10px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent:
                            'space-between',
                          alignItems: 'center',
                          gap: '12px',
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontWeight: 700,
                              fontSize: '14px',
                            }}
                          >
                            {u.nombre || 'Sin nombre'}{' '}
                            {u.es_admin && (
                              <span
                                style={{
                                  color: R,
                                  fontSize: '11px',
                                }}
                              >
                                (Admin)
                              </span>
                            )}
                          </div>

                          <div
                            style={{
                              fontSize: '13px',
                              color: TEXT2,
                              marginTop: '2px',
                            }}
                          >
                            {u.email}
                          </div>
                        </div>

                        {!u.es_admin && (
                          <button
                            onClick={() =>
                              revocar(u.id)
                            }
                            style={{
                              padding: '7px 12px',
                              background: BG3,
                              color: TEXT2,
                              border: `1px solid ${BORDER}`,
                              borderRadius: '8px',
                              fontSize: '12px',
                              cursor: 'pointer',
                            }}
                          >
                            Revocar
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
          </div>
        )}

        {/* ======================================================
            NOTICIAS
        ====================================================== */}
        {tab === 'noticias' && (
          <div>
            <div
              style={{
                ...card,
                padding: '1.25rem',
                marginBottom: '1rem',
              }}
            >
              <div
                style={{
                  fontWeight: 800,
                  fontSize: '16px',
                  marginBottom: '1rem',
                }}
              >
                Publicar Nueva Noticia
              </div>

              <label
                style={{
                  display: 'block',
                  marginBottom: '10px',
                  fontSize: '13px',
                }}
              >
                Título de la noticia:

                <input
                  value={titulo}
                  onChange={(e) =>
                    setTitulo(e.target.value)
                  }
                  placeholder="Escribe el título..."
                  style={{
                    width: '100%',
                    padding: '10px',
                    marginTop: '5px',
                    background: BG3,
                    border: `1px solid ${BORDER}`,
                    borderRadius: '8px',
                    color: TEXT,
                    fontSize: '14px',
                    boxSizing: 'border-box',
                  }}
                />
              </label>

              <label
                style={{
                  display: 'block',
                  marginBottom: '10px',
                  fontSize: '13px',
                }}
              >
                Contenido / Descripción:

                <textarea
                  value={contenido}
                  onChange={(e) =>
                    setContenido(e.target.value)
                  }
                  placeholder="Escribe aquí el contenido completo de la noticia..."
                  style={{
                    width: '100%',
                    minHeight: '120px',
                    padding: '10px',
                    marginTop: '5px',
                    background: BG3,
                    border: `1px solid ${BORDER}`,
                    borderRadius: '8px',
                    color: TEXT,
                    fontSize: '14px',
                    fontFamily: 'inherit',
                    resize: 'vertical',
                    boxSizing: 'border-box',
                  }}
                />
              </label>

              <label
                style={{
                  display: 'block',
                  marginBottom: '10px',
                  fontSize: '13px',
                }}
              >
                ¿Dónde aparece en el Tablón?

                <select
                  value={destacado}
                  onChange={(e) =>
                    setDestacado(e.target.value)
                  }
                  style={{
                    width: '100%',
                    padding: '10px',
                    marginTop: '5px',
                    background: BG3,
                    border: `1px solid ${BORDER}`,
                    borderRadius: '8px',
                    color: TEXT,
                    fontSize: '14px',
                    boxSizing: 'border-box',
                  }}
                >
                  <option value="ultima_hora">
                    🔴 Última hora (máx. 2 visibles)
                  </option>
                  <option value="interes">
                    📰 Noticias de interés
                  </option>
                </select>
              </label>

              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '15px',
                  fontSize: '13px',
                }}
              >
                <input
                  type="checkbox"
                  checked={esUrgente}
                  onChange={(e) =>
                    setEsUrgente(e.target.checked)
                  }
                />

                Marcar como URGENTE (borde rojo en la app)
              </label>

              <label
                style={{
                  display: 'block',
                  marginBottom: '15px',
                  fontSize: '13px',
                }}
              >
                Añadir PDF (Opcional):

                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) =>
                    setArchivoPdf(
                      e.target.files?.[0] || null
                    )
                  }
                  style={{
                    width: '100%',
                    padding: '10px',
                    marginTop: '5px',
                    background: BG3,
                    border: `1px solid ${BORDER}`,
                    borderRadius: '8px',
                    color: TEXT2,
                    fontSize: '13px',
                    boxSizing: 'border-box',
                  }}
                />
              </label>

              <label
                style={{
                  display: 'block',
                  marginBottom: '15px',
                  fontSize: '13px',
                }}
              >
                Añadir Imagen (Opcional):

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setArchivoImagen(
                      e.target.files?.[0] || null
                    )
                  }
                  style={{
                    width: '100%',
                    padding: '10px',
                    marginTop: '5px',
                    background: BG3,
                    border: `1px solid ${BORDER}`,
                    borderRadius: '8px',
                    color: TEXT2,
                    fontSize: '13px',
                    boxSizing: 'border-box',
                  }}
                />
              </label>

              <button
                onClick={subirNoticia}
                disabled={cargandoNoticia}
                style={{
                  width: '100%',
                  padding: '12px',
                  background: R,
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: 700,
                  cursor: cargandoNoticia
                    ? 'default'
                    : 'pointer',
                  opacity: cargandoNoticia ? 0.7 : 1,
                }}
              >
                {cargandoNoticia
                  ? 'Publicando...'
                  : 'Publicar Noticia'}
              </button>
            </div>

            <div
              style={{
                fontWeight: 800,
                fontSize: '16px',
                marginBottom: '1rem',
              }}
            >
              Noticias Publicadas
            </div>

            {noticias.length === 0 && (
              <div
                style={{
                  ...card,
                  padding: '2rem',
                  textAlign: 'center',
                  color: TEXT2,
                }}
              >
                No hay noticias aún
              </div>
            )}

            {noticias.map((n) => (
              <div
                key={n.id}
                style={{
                  ...card,
                  padding: '1rem',
                  marginBottom: '10px',
                  borderLeft: `4px solid ${
                    n.es_urgente ? R : BORDER
                  }`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent:
                      'space-between',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  {n.imagen_url && (
                    <img
                      src={n.imagen_url}
                      alt="Miniatura"
                      style={{
                        width: '55px',
                        height: '55px',
                        borderRadius: '8px',
                        objectFit: 'cover',
                        flexShrink: 0,
                      }}
                    />
                  )}

                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: '14px',
                      }}
                    >
                      {n.titulo}
                    </div>

                    <div
                      style={{
                        fontSize: '12px',
                        color: TEXT2,
                        marginTop: '4px',
                      }}
                    >
                      {n.tipo === 'pdf'
                        ? '📄 Documento PDF'
                        : n.tipo === 'imagen'
                        ? '🖼️ Imagen'
                        : '📝 Noticia de texto'}{' '}
                      · {formatearFecha(n.fecha)}
                      {' · '}
                      {DESTACADO_LABEL[n.destacado] ||
                        '⚠️ Sin bloque (no se muestra)'}
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      eliminarNoticia(
                        n.id,
                        n.pdf_url,
                        n.imagen_url
                      )
                    }
                    style={{
                      background: '#3a0000',
                      color: '#ff6b6b',
                      border:
                        '1px solid #ff6b6b44',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ======================================================
            CONSUMO IA
        ====================================================== */}
        {tab === 'consumo' && (
          <div>
            {cargandoUso ? (
              <div
                style={{
                  ...card,
                  padding: '2rem',
                  textAlign: 'center',
                  color: TEXT2,
                }}
              >
                Cargando consumo...
              </div>
            ) : (
              <>
                <div
                  className="admin-grid-3"
                  style={{
                    marginBottom: '1rem',
                  }}
                >
                  <div
                    style={{
                      ...card,
                      padding: '1rem',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '22px',
                        fontWeight: 900,
                        color: R,
                      }}
                    >
                      {formatearNumero(
                        totalTokens
                      )}
                    </div>

                    <div
                      style={{
                        fontSize: '11px',
                        color: TEXT2,
                        marginTop: '2px',
                      }}
                    >
                      Tokens totales
                    </div>
                  </div>

                  <div
                    style={{
                      ...card,
                      padding: '1rem',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '22px',
                        fontWeight: 900,
                        color: '#f59e0b',
                      }}
                    >
                      {formatearNumero(
                        tokens30dias
                      )}
                    </div>

                    <div
                      style={{
                        fontSize: '11px',
                        color: TEXT2,
                        marginTop: '2px',
                      }}
                    >
                      Últimos 30 días
                    </div>
                  </div>

                  <div
                    style={{
                      ...card,
                      padding: '1rem',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '22px',
                        fontWeight: 900,
                        color: '#22c55e',
                      }}
                    >
                      {formatearNumero(
                        totalLlamadas
                      )}
                    </div>

                    <div
                      style={{
                        fontSize: '11px',
                        color: TEXT2,
                        marginTop: '2px',
                      }}
                    >
                      Llamadas a IA
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    ...card,
                    padding: '1.25rem',
                  }}
                >
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: '16px',
                      marginBottom: '1rem',
                    }}
                  >
                    Desglose por tipo y modelo
                  </div>

                  {filasResumen.length === 0 && (
                    <div
                      style={{
                        textAlign: 'center',
                        color: TEXT2,
                        padding: '2rem',
                        background: BG3,
                        borderRadius: '10px',
                      }}
                    >
                      Todavía no hay datos de consumo
                      registrados.
                    </div>
                  )}

                  {filasResumen.map(
                    (fila, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: BG3,
                          border: `1px solid ${BORDER}`,
                          borderRadius: '10px',
                          padding: '1rem',
                          marginBottom: '10px',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent:
                              'space-between',
                            alignItems:
                              'flex-start',
                            marginBottom: '8px',
                            gap: '10px',
                          }}
                        >
                          <div>
                            <div
                              style={{
                                fontWeight: 700,
                                fontSize: '14px',
                              }}
                            >
                              {TIPO_LABEL[
                                fila.tipo
                              ] ||
                                fila.tipo ||
                                'Sin tipo'}
                            </div>

                            <div
                              style={{
                                fontSize: '12px',
                                color: TEXT2,
                                marginTop: '2px',
                              }}
                            >
                              {fila.modelo ||
                                'Modelo no disponible'}
                            </div>
                          </div>

                          <div
                            style={{
                              textAlign: 'right',
                            }}
                          >
                            <div
                              style={{
                                fontWeight: 900,
                                fontSize: '16px',
                                color: R,
                              }}
                            >
                              {formatearNumero(
                                fila.tokensTotal
                              )}
                            </div>

                            <div
                              style={{
                                fontSize: '11px',
                                color: TEXT2,
                              }}
                            >
                              tokens
                            </div>
                          </div>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            gap: '16px',
                            flexWrap: 'wrap',
                            fontSize: '12px',
                            color: TEXT2,
                            borderTop: `1px solid ${BORDER}`,
                            paddingTop: '8px',
                          }}
                        >
                          <div>
                            {formatearNumero(
                              fila.llamadas
                            )}{' '}
                            llamadas
                          </div>

                          <div>
                            {formatearNumero(
                              fila.tokensPrompt
                            )}{' '}
                            entrada
                          </div>

                          <div>
                            {formatearNumero(
                              fila.tokensCompletion
                            )}{' '}
                            salida
                          </div>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
