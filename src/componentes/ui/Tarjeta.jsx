/**
 * Componente: Tarjeta
 * Proposito: contenedor visual con el estilo neumorfico del SGB. Es la caja
 *            base de todas las secciones del panel y de la pagina publica.
 */
export default function Tarjeta({ titulo, subtitulo, acciones, children, className = '' }) {
  return (
    <section className={`tarjeta ${className}`.trim()}>
      {(titulo || acciones) && (
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
          <div>
            {titulo && <h2 className="tarjeta__titulo">{titulo}</h2>}
            {subtitulo && <p className="tarjeta__subtitulo">{subtitulo}</p>}
          </div>
          {acciones}
        </header>
      )}
      {children}
    </section>
  );
}
