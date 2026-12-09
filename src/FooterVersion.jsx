function FooterVersion() {
  const anioActual = new Date().getFullYear();

  return (
    <div
      style={{
        textAlign: 'center',
        paddingTop: '24px',
        paddingBottom: '90px', // espacio para no quedar tapado por el bottom nav
      }}
    >
      <p
        style={{
          margin: 0,
          fontSize: '11px',
          color: '#666',
          lineHeight: '1.6',
        }}
      >
        Versión 1.0.0
      </p>
      <p
        style={{
          margin: 0,
          fontSize: '11px',
          color: '#666',
          lineHeight: '1.6',
        }}
      >
        © {anioActual} Victor Marcos. Todos los derechos reservados.
      </p>
    </div>
  );
}

export default FooterVersion;
