/**
 * Componente: BarraNavegacion
 * Proposito: barra superior de las paginas publicas. En pantallas pequenas se
 *            convierte en un menu desplegable (RNF05, diseno responsivo).
 */
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Boton from '../ui/Boton';
import { useAutenticacion } from '../../contexto/ContextoAutenticacion';

const ENLACES = [
  { a: '/', texto: 'Inicio' },
  { a: '/#servicios', texto: 'Servicios' },
];

export default function BarraNavegacion() {
  const [abierto, setAbierto] = useState(false);
  const { usuario } = useAutenticacion();

  const acciones = usuario ? (
    <Link to="/cliente"><Boton variante="primario" pequeno>Ir a mi panel</Boton></Link>
  ) : (
    <>
      <Link to="/ingresar"><Boton variante="secundario" pequeno>Iniciar sesion</Boton></Link>
      <Link to="/registro"><Boton variante="primario" pequeno>Registrarse</Boton></Link>
    </>
  );

  return (
    <header className="navbar">
      <div className="contenedor navbar__interior">
        <Link to="/" className="navbar__logo">S<span>GB</span></Link>

        <nav aria-label="Navegacion principal">
          <ul className="navbar__enlaces">
            {ENLACES.map((enlace) => (
              <li key={enlace.a}>
                {enlace.a.includes('#')
                  ? <a href={enlace.a}>{enlace.texto}</a>
                  : <NavLink to={enlace.a} className={({ isActive }) => (isActive ? 'activo' : '')}>{enlace.texto}</NavLink>}
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__acciones">{acciones}</div>

        <button
          type="button"
          className="navbar__boton-menu"
          onClick={() => setAbierto((previo) => !previo)}
          aria-expanded={abierto}
          aria-label={abierto ? 'Cerrar menu' : 'Abrir menu'}
        >
          {abierto ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {abierto && (
        <div className="navbar__cajon">
          <div className="contenedor">
            <ul>
              {ENLACES.map((enlace) => (
                <li key={enlace.a}>
                  <a href={enlace.a} onClick={() => setAbierto(false)}>{enlace.texto}</a>
                </li>
              ))}
            </ul>
            <div className="navbar__acciones">{acciones}</div>
          </div>
        </div>
      )}
    </header>
  );
}
