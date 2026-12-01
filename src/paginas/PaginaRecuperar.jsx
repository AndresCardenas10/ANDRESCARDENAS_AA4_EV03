/**
 * Pagina: PaginaRecuperar
 * Proposito: alojar el proceso de recuperacion de contrasena (RNF08).
 */
import { Link } from 'react-router-dom';
import Tarjeta from '../componentes/ui/Tarjeta';
import FormularioRecuperacion from '../componentes/dominio/FormularioRecuperacion';

export default function PaginaRecuperar() {
  return (
    <div className="auth">
      <div className="auth__caja">
        <Link to="/" className="auth__logo">S<span>GB</span></Link>
        <p className="auth__subtitulo">Recupere el acceso a su cuenta</p>
        <Tarjeta>
          <FormularioRecuperacion />
          <div className="auth__pie">
            <Link to="/ingresar">Volver a iniciar sesion</Link>
          </div>
        </Tarjeta>
      </div>
    </div>
  );
}
