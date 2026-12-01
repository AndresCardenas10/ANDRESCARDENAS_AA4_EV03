/**
 * Componente: PieDePagina
 * Proposito: cierre de las paginas publicas con la informacion de contacto y
 *            los enlaces de acceso. Se repite en todas las paginas publicas,
 *            por eso vive en el layout y no en cada pagina.
 */
import { Link } from 'react-router-dom';

export default function PieDePagina() {
  return (
    <footer className="pie">
      <div className="contenedor">
        <div className="pie__rejilla">
          <div>
            <p className="navbar__logo" style={{ fontSize: '1.4rem' }}>S<span>GB</span></p>
            <p>Sistema de Gestion para Barberia. Reserve su cita en linea, sin llamadas y sin filas.</p>
          </div>
          <div>
            <p className="pie__titulo">Acceso</p>
            <ul>
              <li><Link to="/ingresar">Iniciar sesion</Link></li>
              <li><Link to="/registro">Crear cuenta</Link></li>
              <li><Link to="/recuperar">Recuperar contrasena</Link></li>
            </ul>
          </div>
          <div>
            <p className="pie__titulo">Contacto</p>
            <ul>
              <li>Sincelejo, Sucre</li>
              <li>info@sgb.co</li>
            </ul>
          </div>
        </div>
        <p className="pie__legal">
          Proyecto formativo SGB - Andres Felipe Cardenas Arroyo - Ficha 3186668 - SENA.
        </p>
      </div>
    </footer>
  );
}
