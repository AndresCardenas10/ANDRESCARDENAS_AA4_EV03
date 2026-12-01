/**
 * Pagina: PaginaInicioSesion
 * Proposito: alojar el formulario de inicio de sesion. Si el usuario llego
 *            aqui porque intento entrar a una ruta privada, al autenticarse
 *            vuelve a esa misma ruta.
 */
import { Link, useLocation } from 'react-router-dom';
import Tarjeta from '../componentes/ui/Tarjeta';
import FormularioInicioSesion from '../componentes/dominio/FormularioInicioSesion';

export default function PaginaInicioSesion() {
  const ubicacion = useLocation();
  const destino = ubicacion.state?.desde || '/cliente';

  return (
    <div className="auth">
      <div className="auth__caja">
        <Link to="/" className="auth__logo">S<span>GB</span></Link>
        <p className="auth__subtitulo">Acceda a su panel personalizado</p>
        <Tarjeta>
          <FormularioInicioSesion destino={destino} />
          <div className="auth__pie">
            <Link to="/recuperar">Olvide mi contrasena</Link>
            <Link to="/registro">Crear cuenta</Link>
          </div>
        </Tarjeta>
      </div>
    </div>
  );
}
