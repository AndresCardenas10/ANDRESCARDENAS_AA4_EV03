/**
 * Pagina: PaginaRegistro
 * Proposito: alojar el formulario de creacion de cuenta de cliente.
 */
import { Link } from 'react-router-dom';
import Tarjeta from '../componentes/ui/Tarjeta';
import FormularioRegistro from '../componentes/dominio/FormularioRegistro';

export default function PaginaRegistro() {
  return (
    <div className="auth">
      <div className="auth__caja">
        <Link to="/" className="auth__logo">S<span>GB</span></Link>
        <p className="auth__subtitulo">Cree su cuenta y agende en minutos</p>
        <Tarjeta>
          <FormularioRegistro />
          <div className="auth__pie">
            <span>Ya tengo cuenta</span>
            <Link to="/ingresar">Iniciar sesion</Link>
          </div>
        </Tarjeta>
      </div>
    </div>
  );
}
