import { useState, useEffect } from 'react';
import { supabase } from './supabase';

export default function Portal({ perfil, temaOscuro }) {
  const R = '#E30613';
  const BG2 = temaOscuro ? '#141414' : '#ffffff';
  const BG3 = temaOscuro ? '#1e1e1e' : '#f0f0f0';
  const BORDER = temaOscuro ? '#2a2a2a' : '#e0e0e0';
  const TEXT = temaOscuro ? '#f5f5f5' : '#111111';
  const TEXT2 = temaOscuro ? '#777' : '#555';

  const [infos, setInfos] = useState([]);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [nuevo, setNuevo] = useState({ titulo: '', contenido: '', categoria: 'cuota' });
  const [cargando, setCargando] = useState(true);

  const categorias = [
    { id: 'cuota', label: '💰 Cuota sindical', icon: '💰' },
    { id: 'beneficios', label: '🎁 Beneficios', icon: '🎁' },
    { id: 'derechos', label: '⚖️ Derechos', icon: '⚖️' },
    { id: 'formacion', label: '📚 Formacion', icon: '📚' },
    { id: 'contacto', label: '📞 Contacto', icon: '📞' },
    { id: 'otro', label: '📄 Otro', icon: '📄' },
  ];

  const [categoriaActiva, setCategoriaActiva] = useState('cuota');

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    setCargando(true);
    const { data } = await supabase.from('portal_afiliados').select('*').order('created_at', { ascending: false });
    setInfos(data || []);
    setCargando(false);
  };

  const guardar = async () => {
    if (!nuevo.titulo || !nuevo.contenido) return;
    await supabase.from('portal_afiliados').insert({
      titulo: nuevo.titulo,
      contenido: nuevo.contenido,
      categoria: nuevo.categoria,
      created_at: new Date().toISOString()
    });
    setNuevo({ titulo: '', contenido: '', categoria: 'cuota' });
    setMostrarForm(false);
    cargar();
  };

  const eliminar = async (id) => {
    await supabase.from('portal_afiliados').delete().eq('id', id);
    cargar();
  };

  const infosFiltradas = infos.filter(i => i.categoria === categoriaActiva);

  return (
    <div style={{maxWidth:'700px',margin:'0 auto',padding:'1.25rem',paddingBottom:'130px',animation:'fadein 0.3s ease'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1rem'}}>
        <div style={{fontWeight:900,fontSize:'18px',color:TEXT}}>Portal <span style={{color:R}}>Afiliados</span></div>
        {perfil?.es_admin && <button onClick={()=>setMostrarForm(!mostrarForm)} style={{padding:'8px 14px',background:R,color:'white',border:'none',borderRadius:'8px',fontSize:'13px',fontWeight:700,cursor:'pointer'}}>+ Añadir</button>}
      </div>

      {mostrarForm && perfil?.es_admin && (
        <div style={{background:BG2,border:'1px solid '+R+'66',borderRadius:'14px',padding:'1.25rem',marginBottom:'1rem'}}>
          <div style={{fontWeight:700,marginBottom:'12px',color:R}}>Nueva informacion para afiliados</div>
          <select value={nuevo.categoria} onChange={e=>setNuevo(p=>({...p,categoria:e.target.value}))} style={{width:'100%',padding:'10px',background:BG3,border:'1px solid '+BORDER,borderRadius:'8px',color:TEXT,fontSize:'14px',marginBottom:'8px'}}>
            {categorias.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
          <input value={nuevo.titulo} onChange={e=>setNuevo(p=>({...p,titulo:e.target.value}))} placeholder="Titulo" style={{width:'100%',padding:'10px',background:BG3,border:'1px solid '+BORDER,borderRadius:'8px',color:TEXT,fontSize:'14px',marginBottom:'8px',boxSizing:'border-box'}}/>
          <textarea value={nuevo.contenido} onChange={e=>setNuevo(p=>({...p,contenido:e.target.value}))} placeholder="Contenido..." style={{width:'100%',minHeight:'100px',padding:'10px',background:BG3,border:'1px solid '+BORDER,borderRadius:'8px',color:TEXT,fontSize:'14px',marginBottom:'8px',resize:'vertical',fontFamily:'inherit',boxSizing:'border-box'}}/>
          <div style={{display:'flex',gap:'8px'}}>
            <button onClick={guardar} style={{flex:1,padding:'10px',background:R,color:'white',border:'none',borderRadius:'8px',fontSize:'13px',fontWeight:700,cursor:'pointer'}}>Publicar</button>
            <button onClick={()=>setMostrarForm(false)} style={{padding:'10px 16px',background:BG3,color:TEXT2,border:'1px solid '+BORDER,borderRadius:'8px',fontSize:'13px',cursor:'pointer'}}>Cancelar</button>
          </div>
        </div>
      )}

      <div style={{display:'flex',gap:'6px',overflowX:'auto',marginBottom:'1rem',paddingBottom:'4px'}}>
        {categorias.map(c=>(
          <button key={c.id} onClick={()=>setCategoriaActiva(c.id)} style={{padding:'8px 14px',background:categoriaActiva===c.id?R:BG2,color:categoriaActiva===c.id?'white':TEXT2,border:'1px solid '+(categoriaActiva===c.id?R:BORDER),borderRadius:'999px',fontSize:'12px',fontWeight:categoriaActiva===c.id?700:400,cursor:'pointer',whiteSpace:'nowrap',flexShrink:0}}>
            {c.icon} {c.label.split(' ').slice(1).join(' ')}
          </button>
        ))}
      </div>

      {cargando && <div style={{textAlign:'center',color:TEXT2,padding:'2rem'}}>Cargando...</div>}

      {!cargando && infosFiltradas.length===0 && (
        <div style={{textAlign:'center',color:TEXT2,padding:'2rem',background:BG2,borderRadius:'14px',border:'1px solid '+BORDER}}>
          <div style={{fontSize:'36px',marginBottom:'8px'}}>{categorias.find(c=>c.id===categoriaActiva)?.icon}</div>
          <div>No hay informacion en esta categoria todavia</div>
          {perfil?.es_admin && <div style={{fontSize:'12px',marginTop:'8px'}}>Pulsa "+ Añadir" para publicar contenido</div>}
        </div>
      )}

      {infosFiltradas.map(info=>(
        <div key={info.id} style={{background:BG2,border:'1px solid '+BORDER,borderRadius:'14px',padding:'1.25rem',marginBottom:'10px'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'8px'}}>
            <div style={{fontWeight:700,fontSize:'15px',color:TEXT}}>{info.titulo}</div>
            {perfil?.es_admin && <button onClick={()=>eliminar(info.id)} style={{padding:'4px 10px',background:'#3a0000',color:'#ff6b6b',border:'none',borderRadius:'6px',fontSize:'12px',cursor:'pointer',flexShrink:0,marginLeft:'8px'}}>Eliminar</button>}
          </div>
          <div style={{fontSize:'14px',color:TEXT2,lineHeight:1.7,whiteSpace:'pre-wrap'}}>{info.contenido || info.descripcion}</div>
          <div style={{fontSize:'11px',color:TEXT2,marginTop:'10px'}}>{new Date(info.created_at).toLocaleDateString('es-ES',{day:'2-digit',month:'long',year:'numeric'})}</div>
        </div>
      ))}
    </div>
  );
}
