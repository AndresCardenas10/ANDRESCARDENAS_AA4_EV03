/**
 * Componente: TarjetaServicio
 * Proposito: mostrar un servicio del catalogo (nombre, descripcion, precio y
 *            duracion). Se reutiliza en la pagina publica y en la pantalla de
 *            reserva, de modo que el catalogo se ve igual en los dos lugares.
 * Requerimiento: RF03.
 */
import { Clock } from 'lucide-react';
import Tarjeta from '../ui/Tarjeta';
import { formatoPesos } from '../../lib/formato';

export default function TarjetaServicio({ servicio }) {
  return (
    <Tarjeta className="servicio">
      {servicio.categoria && <span className="servicio__categoria">{servicio.categoria}</span>}
      <h3 className="servicio__nombre">{servicio.nombre}</h3>
      <p className="servicio__descripcion">{servicio.descripcion}</p>
      <div className="servicio__pie">
        <span className="servicio__precio">{formatoPesos(servicio.precio)}</span>
        <span className="servicio__duracion">
          <Clock size={13} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 4 }} />
          {servicio.duracionMin} min
        </span>
      </div>
    </Tarjeta>
  );
}
