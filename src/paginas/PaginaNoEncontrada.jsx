/**
 * Pagina: PaginaNoEncontrada
 * Proposito: respuesta amable cuando la direccion escrita no existe,
 *            con un camino de regreso al inicio.
 */
import { Link } from 'react-router-dom';
import Boton from '../componentes/ui/Boton';

export default function PaginaNoEncontrada() {
  return (
    <div className="auth">
      <div className="auth__caja" style={{ textAlign: 'center' }}>
        <p className="auth__logo">S<span>GB</span></p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', margin: '.5rem 0' }}>404</h1>
        <p className="auth__subtitulo">La pagina que busca no existe.</p>
        <Link to="/"><Boton>Volver al inicio</Boton></Link>
      </div>
    </div>
  );
}
