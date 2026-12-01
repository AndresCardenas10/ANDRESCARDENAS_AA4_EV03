/**
 * Componente: LayoutPublico
 * Proposito: estructura comun de las paginas abiertas al publico
 *            (barra de navegacion + contenido + pie de pagina).
 *            El contenido variable lo inserta React Router con <Outlet />.
 */
import { Outlet } from 'react-router-dom';
import BarraNavegacion from './BarraNavegacion';
import PieDePagina from './PieDePagina';

export default function LayoutPublico() {
  return (
    <>
      <BarraNavegacion />
      <main id="contenido">
        <Outlet />
      </main>
      <PieDePagina />
    </>
  );
}
