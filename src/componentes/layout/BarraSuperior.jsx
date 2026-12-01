/**
 * Componente: BarraSuperior
 * Proposito: encabezado del panel. Muestra el titulo de la seccion abierta y,
 *            en pantallas pequenas, el boton que despliega la barra lateral.
 */
import { Menu } from 'lucide-react';

export default function BarraSuperior({ titulo, subtitulo, acciones, alAbrirMenu }) {
  return (
    <header className="superior">
      <button type="button" className="superior__boton-menu" onClick={alAbrirMenu} aria-label="Abrir menu">
        <Menu size={22} />
      </button>
      <div>
        <h1 className="superior__titulo">{titulo}</h1>
        {subtitulo && <p className="superior__subtitulo">{subtitulo}</p>}
      </div>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: '.6rem' }}>{acciones}</div>
    </header>
  );
}
