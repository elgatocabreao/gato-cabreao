import CuadranteLaboral from './cuadrante-laboral/components/CuadranteLaboral';

export default function MisTurnos({ perfil, temaOscuro }) {
  const R = '#E30613';
  const TEXT = temaOscuro ? '#f5f5f5' : '#111111';

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', padding: '1.25rem', paddingBottom: '130px', animation: 'fadein 0.3s ease' }}>
      <div style={{ fontWeight: 900, fontSize: '18px', color: TEXT, marginBottom: '1rem' }}>Mis <span style={{ color: R }}>Turnos</span></div>
      <CuadranteLaboral perfil={perfil} temaOscuro={temaOscuro} />
    </div>
  );
}