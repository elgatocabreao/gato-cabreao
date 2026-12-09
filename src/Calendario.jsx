import { useState, useEffect, useRef } from 'react';
import { supabase } from './supabase';

export default function Calendario({ perfil, temaOscuro }) {
  const R = '#E30613';
  const BG2 = temaOscuro ? '#141414' : '#ffffff';
  const BG3 = temaOscuro ? '#1e1e1e' : '#f0f0f0';
  const BORDER = temaOscuro ? '#2a2a2a' : '#e0e0e0';
  const TEXT = temaOscuro ? '#f5f5f5' : '#111111';
  const TEXT2 = temaOscuro ? '#777' : '#555';

  const [mesActual, setMesActual] = useState(new Date());
  const [notas, setNotas] = useState({});
  const [diaSeleccionado, setDiaSeleccionado] = useState(null);
  const [notaTexto, setNotaTexto] = useState('');
  const [archivos, setArchivos] = useState([]);
  const [mostrarFormArchivo, setMostrarFormArchivo] = useState(false);
  const [archivo, setArchivo] = useState(null);
  const [tituloArchivo, setTituloArchivo] = useState('');
  const [subiendo, setSubiendo] = useState(false);
  const fileRef = useRef();

  const anyo = mesActual.getFullYear();
  const mes = mesActual.getMonth();
  const primerDia = new Date(anyo, mes, 1).getDay();
  const diasEnMes = new Date(anyo, mes + 1, 0).getDate();
  const inicio = primerDia === 0 ? 6 : primerDia - 1;
  const nombreMes = mesActual.toLocaleString('es-ES', { month: 'long', year: 'numeric' });
  const claveNota = (dia) => anyo + '-' + mes + '-' + dia;

  useEffect(() => { cargarArchivos(); }, [mesActual]);

  const cargarArchivos = async () => {
    const { data } = await supabase
      .from('calendario_archivos')
      .select('*')
      .eq('anyo', anyo)
      .eq('mes', mes)
      .order('created_at', { ascending: false });
    setArchivos(data || []);
  };

  const guardarNota = () => {
    if (diaSeleccionado) {
      setNotas(prev => ({ ...prev, [claveNota(diaSeleccionado)]: notaTexto }));
      setDiaSeleccionado(null);
      setNotaTexto('');
    }
  };

  const subirArchivo = async () => {
    if (!archivo || !tituloArchivo.trim()) return;
    setSubiendo(true);
    console.log('[Calendario] Subiendo archivo:', archivo.name, 'mes:', mes, 'anyo:', anyo);
    const ext = archivo.name.split('.').pop();
    const nombre = Date.now() + '.' + ext;
    const { data: upData, error: upError } = await supabase.storage.from('archivos').upload('calendario/' + nombre, archivo);
    if (upError) {
      console.error('[Calendario] Error subiendo a Storage:', upError);
      alert('Error subiendo el archivo: ' + upError.message);
      setSubiendo(false);
      return;
    }
    console.log('[Calendario] Subida OK:', upData);
    const { data: urlData } = supabase.storage.from('archivos').getPublicUrl('calendario/' + nombre);
    const { error: insError } = await supabase.from('calendario_archivos').insert({
      anyo,
      mes,
      titulo: tituloArchivo,
      archivo_url: urlData.publicUrl,
      archivo_nombre: archivo.name,
      created_at: new Date().toISOString()
    });
    if (insError) {
      console.error('[Calendario] Error insertando en BD:', insError);
      alert('Error guardando en base de datos: ' + insError.message);
      setSubiendo(false);
      return;
    }
    console.log('[Calendario] Insert OK');
    setArchivo(null);
    setTituloArchivo('');
    setMostrarFormArchivo(false);
    cargarArchivos();
    setSubiendo(false);
  };

  const eliminarArchivo = async (id, url) => {
    const path = url.split('/archivos/')[1];
    if (path) await supabase.storage.from('archivos').remove([path]);
    await supabase.from('calendario_archivos').delete().eq('id', id);
    cargarArchivos();
  };

  return (
    <div style={{maxWidth:'700px',margin:'0 auto',padding:'1.25rem',paddingBottom:'130px',animation:'fadein 0.3s ease'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1rem'}}>
        <button onClick={()=>setMesActual(new Date(anyo,mes-1))} style={{padding:'8px 14px',background:BG2,border:'1px solid '+BORDER,borderRadius:'8px',color:TEXT,cursor:'pointer',fontSize:'16px'}}>←</button>
        <div style={{fontWeight:900,fontSize:'16px',textTransform:'capitalize',color:TEXT}}>{nombreMes}</div>
        <button onClick={()=>setMesActual(new Date(anyo,mes+1))} style={{padding:'8px 14px',background:BG2,border:'1px solid '+BORDER,borderRadius:'8px',color:TEXT,cursor:'pointer',fontSize:'16px'}}>→</button>
      </div>

      <div style={{background:BG2,border:'1px solid '+BORDER,borderRadius:'14px',padding:'1rem',marginBottom:'1rem'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:'4px',marginBottom:'6px'}}>
          {['L','M','X','J','V','S','D'].map(d=>(
            <div key={d} style={{textAlign:'center',fontSize:'11px',fontWeight:700,color:TEXT2,padding:'4px 0'}}>{d}</div>
          ))}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:'4px'}}>
          {Array(inicio).fill(null).map((_,i)=><div key={'e'+i}/>)}
          {Array(diasEnMes).fill(null).map((_,i)=>{
            const dia=i+1;
            const clave=claveNota(dia);
            const tieneNota=notas[clave];
            const hoy=new Date();
            const esHoy=hoy.getDate()===dia&&hoy.getMonth()===mes&&hoy.getFullYear()===anyo;
            return (
              <div key={dia} onClick={()=>{setDiaSeleccionado(dia);setNotaTexto(notas[clave]||'');}} style={{background:esHoy?R:tieneNota?'#1a0505':BG3,border:'1px solid '+(esHoy?R:tieneNota?R+'44':BORDER),borderRadius:'8px',padding:'6px 4px',textAlign:'center',cursor:'pointer',minHeight:'40px',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'2px'}}>
                <span style={{fontSize:'13px',fontWeight:esHoy?700:400,color:TEXT}}>{dia}</span>
                {tieneNota&&<span style={{fontSize:'7px',color:esHoy?'white':R}}>●</span>}
              </div>
            );
          })}
        </div>
      </div>

      {diaSeleccionado&&(
        <div style={{background:BG2,border:'1px solid '+R+'66',borderRadius:'14px',padding:'1.25rem',marginBottom:'1rem'}}>
          <div style={{fontWeight:700,marginBottom:'10px',color:R}}>Anotacion — dia {diaSeleccionado} de {nombreMes}</div>
          <textarea value={notaTexto} onChange={e=>setNotaTexto(e.target.value)} placeholder="Escribe tu anotacion..." style={{width:'100%',minHeight:'80px',padding:'10px',background:BG3,border:'1px solid '+BORDER,borderRadius:'8px',color:TEXT,fontSize:'14px',resize:'vertical',fontFamily:'inherit',boxSizing:'border-box'}}/>
          <div style={{display:'flex',gap:'8px',marginTop:'10px'}}>
            <button onClick={guardarNota} style={{padding:'8px 18px',background:R,color:'white',border:'none',borderRadius:'8px',fontSize:'13px',fontWeight:700,cursor:'pointer'}}>Guardar</button>
            <button onClick={()=>{setNotas(prev=>{const n={...prev};delete n[claveNota(diaSeleccionado)];return n;});setDiaSeleccionado(null);}} style={{padding:'8px 14px',background:BG3,color:TEXT2,border:'1px solid '+BORDER,borderRadius:'8px',fontSize:'13px',cursor:'pointer'}}>Borrar</button>
            <button onClick={()=>setDiaSeleccionado(null)} style={{padding:'8px 14px',background:BG3,color:TEXT2,border:'1px solid '+BORDER,borderRadius:'8px',fontSize:'13px',cursor:'pointer'}}>Cancelar</button>
          </div>
        </div>
      )}

      {Object.entries(notas).filter(([k])=>k.startsWith(anyo+'-'+mes+'-')).length>0&&(
        <div style={{background:BG2,border:'1px solid '+BORDER,borderRadius:'14px',padding:'1.25rem',marginBottom:'1rem'}}>
          <div style={{fontWeight:700,marginBottom:'10px',fontSize:'14px',color:TEXT}}>Notas del mes</div>
          {Object.entries(notas).filter(([k])=>k.startsWith(anyo+'-'+mes+'-')).sort((a,b)=>parseInt(a[0].split('-')[2])-parseInt(b[0].split('-')[2])).map(([k,v])=>(
            <div key={k} style={{padding:'8px 0',borderBottom:'1px solid '+BORDER,fontSize:'13px',display:'flex',gap:'10px'}}>
              <span style={{color:R,fontWeight:700,flexShrink:0}}>Dia {k.split('-')[2]}</span>
              <span style={{color:TEXT2}}>{v}</span>
            </div>
          ))}
        </div>
      )}

      <div style={{background:BG2,border:'1px solid '+BORDER,borderRadius:'14px',padding:'1.25rem'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'12px'}}>
          <div style={{fontWeight:700,fontSize:'14px',color:TEXT}}>📁 Archivos de {nombreMes}</div>
          {perfil?.es_admin&&(
            <button onClick={()=>setMostrarFormArchivo(!mostrarFormArchivo)} style={{padding:'6px 12px',background:R,color:'white',border:'none',borderRadius:'8px',fontSize:'12px',fontWeight:700,cursor:'pointer'}}>+ Subir archivo</button>
          )}
        </div>

        {mostrarFormArchivo&&perfil?.es_admin&&(
          <div style={{background:BG3,border:'1px solid '+BORDER,borderRadius:'10px',padding:'1rem',marginBottom:'12px'}}>
            <input value={tituloArchivo} onChange={e=>setTituloArchivo(e.target.value)} placeholder="Nombre del archivo..." style={{width:'100%',padding:'10px',background:BG2,border:'1px solid '+BORDER,borderRadius:'8px',color:TEXT,fontSize:'14px',marginBottom:'8px',boxSizing:'border-box'}}/>
            <input ref={fileRef} type="file" onChange={e=>setArchivo(e.target.files[0])} style={{display:'none'}}/>
            <button onClick={()=>fileRef.current.click()} style={{padding:'8px 14px',background:BG2,color:TEXT2,border:'1px solid '+BORDER,borderRadius:'8px',fontSize:'13px',cursor:'pointer',marginBottom:'8px'}}>
              {archivo?'📎 '+archivo.name:'📎 Seleccionar archivo'}
            </button>
            <div style={{display:'flex',gap:'8px',marginTop:'4px'}}>
              <button onClick={subirArchivo} disabled={subiendo||!archivo||!tituloArchivo} style={{flex:1,padding:'9px',background:subiendo||!archivo||!tituloArchivo?BG2:R,color:subiendo||!archivo||!tituloArchivo?TEXT2:'white',border:'none',borderRadius:'8px',fontSize:'13px',fontWeight:700,cursor:'pointer'}}>
                {subiendo?'Subiendo...':'Subir'}
              </button>
              <button onClick={()=>setMostrarFormArchivo(false)} style={{padding:'9px 14px',background:BG2,color:TEXT2,border:'1px solid '+BORDER,borderRadius:'8px',fontSize:'13px',cursor:'pointer'}}>Cancelar</button>
            </div>
          </div>
        )}

        {archivos.length===0&&(
          <div style={{textAlign:'center',color:TEXT2,padding:'1rem',fontSize:'13px'}}>No hay archivos para este mes</div>
        )}

        {archivos.map(a=>(
          <div key={a.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 0',borderBottom:'1px solid '+BORDER}}>
            <div>
              <div style={{fontSize:'14px',fontWeight:600,color:TEXT}}>{a.titulo}</div>
              <div style={{fontSize:'12px',color:TEXT2}}>{a.archivo_nombre}</div>
            </div>
            <div style={{display:'flex',gap:'8px',alignItems:'center'}}>
              <a href={a.archivo_url} target="_blank" rel="noreferrer" download style={{padding:'6px 12px',background:BG3,color:R,border:'1px solid '+R+'44',borderRadius:'8px',fontSize:'12px',fontWeight:600,textDecoration:'none'}}>⬇ Descargar</a>
              {perfil?.es_admin&&<button onClick={()=>eliminarArchivo(a.id,a.archivo_url)} style={{padding:'6px 10px',background:'#3a0000',color:'#ff6b6b',border:'none',borderRadius:'8px',fontSize:'12px',cursor:'pointer'}}>✕</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
