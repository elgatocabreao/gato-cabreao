import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } from './emailjs';

export default function Contacto({ usuario, perfil }) {
  const [mensaje, setMensaje] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState('');
  const [abierto, setAbierto] = useState(false);

  const R = '#E30613';
  const BG2 = '#141414';
  const BG3 = '#1e1e1e';
  const BORDER = '#2a2a2a';
  const TEXT = '#f5f5f5';
  const TEXT2 = '#777';

  const enviar = async () => {
    if (!mensaje.trim()) return;
    setEnviando(true);
    setResultado('');
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          nombre: perfil?.nombre || usuario?.email || 'Afiliado',
          email: usuario?.email || 'Sin email',
          mensaje: mensaje,
        },
        EMAILJS_PUBLIC_KEY
      );
      setResultado('ok');
      setMensaje('');
    } catch(e) {
      setResultado('error');
    }
    setEnviando(false);
  };

  return (
    <div style={{position:'fixed',bottom:'calc(env(safe-area-inset-bottom) + 140px)',right:'20px',zIndex:100}}>
      {abierto && (
        <div style={{background:BG2,border:'1px solid '+R+'66',borderRadius:'14px',padding:'1.25rem',marginBottom:'12px',width:'300px',boxShadow:'0 8px 32px rgba(0,0,0,0.8)'}}>
          <div style={{fontWeight:700,marginBottom:'4px',fontSize:'14px',color:TEXT}}>✉ Consulta al delegado sindical</div>
          <div style={{fontSize:'12px',color:TEXT2,marginBottom:'12px'}}>Tu mensaje llegará directamente a la sección sindical</div>
          {resultado==='ok' && <div style={{background:'#14532d',color:'#22c55e',borderRadius:'8px',padding:'10px',fontSize:'13px',marginBottom:'10px',textAlign:'center'}}>✓ Mensaje enviado correctamente</div>}
          {resultado==='error' && <div style={{background:'#3a0000',color:'#ff6b6b',borderRadius:'8px',padding:'10px',fontSize:'13px',marginBottom:'10px',textAlign:'center'}}>Error al enviar. Intentalo de nuevo.</div>}
          {resultado !== 'ok' && (
            <>
              <textarea
                value={mensaje}
                onChange={e=>setMensaje(e.target.value)}
                placeholder="Describe tu consulta sindical..."
                style={{width:'100%',minHeight:'100px',padding:'10px',background:BG3,border:'1px solid '+BORDER,borderRadius:'8px',color:TEXT,fontSize:'13px',resize:'vertical',fontFamily:'inherit',boxSizing:'border-box'}}
              />
              <button
                onClick={enviar}
                disabled={enviando||!mensaje.trim()}
                style={{width:'100%',marginTop:'8px',padding:'10px',background:enviando||!mensaje.trim()?BG3:R,color:enviando||!mensaje.trim()?TEXT2:'white',border:'none',borderRadius:'8px',fontSize:'13px',fontWeight:700,cursor:enviando||!mensaje.trim()?'not-allowed':'pointer'}}
              >
                {enviando?'Enviando...':'Enviar consulta'}
              </button>
            </>
          )}
          {resultado==='ok' && <button onClick={()=>{setAbierto(false);setResultado('');}} style={{width:'100%',padding:'8px',background:BG3,color:TEXT2,border:'1px solid '+BORDER,borderRadius:'8px',fontSize:'13px',cursor:'pointer'}}>Cerrar</button>}
        </div>
      )}
      <button
        onClick={()=>setAbierto(!abierto)}
        style={{width:'52px',height:'52px',borderRadius:'50%',background:R,border:'none',cursor:'pointer',fontSize:'22px',boxShadow:'0 4px 16px rgba(227,6,19,0.5)',display:'flex',alignItems:'center',justifyContent:'center'}}
      >
        {abierto?'✕':'✉'}
      </button>
    </div>
  );
}
