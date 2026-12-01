/**
 * Componente: BarraLateral
 * Proposito: menu de navegacion del panel del cliente. Las opciones se reciben
 *            por props, de modo que el mismo componente sirve para los paneles
 *            de barbero y administrador en las siguientes evidencias.
 */
import { NavLink } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { iniciales } from '../../lib/formato';

export default function BarraLateral({ grupos = [], usuario, alCerrarSesion, abierta = false }) {
  return (
    <aside className={`lateral ${abierta ? 'lateral--abierta' : ''}`.trim()}>
      <NavLink to="/" className="lateral__logo">S<span>GB</span></NavLink>

      <nav className="lateral__nav" aria-label="Menu del panel">
        {grupos.map((grupo) => (
          <div key={grupo.titulo}>
            <p className="lateral__grupo">{grupo.titulo}</p>
            {grupo.opciones.map(({ a, texto, icono: Icono, exacta }) => (
              <NavLink
                key={a}
                to={a}
                end={exacta}
                className={({ isActive }) => `lateral__enlace ${isActive ? 'activo' : ''}`}
              >
                <Icono size={18} aria-hidden="true" />
                <span>{texto}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="lateral__pie">
        <div className="lateral__usuario">
          <span className="lateral__avatar" aria-hidden="true">{iniciales(usuario?.nombreCompleto)}</span>
          <span>
            <span className="lateral__nombre">{usuario?.nombreCompleto}</span><br />
            <span className="lateral__rol">{usuario?.rol}</span>
          </span>
        </div>
        <button type="button" className="lateral__enlace lateral__salir" onClick={alCerrarSesion}>
          <LogOut size={18} aria-hidden="true" />
          <span>Cerrar sesion</span>
        </button>
      </div>
    </aside>
  );
}
