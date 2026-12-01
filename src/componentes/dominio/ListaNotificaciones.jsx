/**
 * Componente: ListaNotificaciones
 * Proposito: mostrar los avisos que la API genera al agendar, confirmar,
 *            cancelar o pagar una cita, y permitir marcarlos como leidos.
 * Requerimientos: RF01, RF05, RF08.
 */
import { Bell, BellRing } from 'lucide-react';
import Boton from '../ui/Boton';
import EstadoVacio from '../comunes/EstadoVacio';
import { formatoFechaHora } from '../../lib/formato';

export default function ListaNotificaciones({ notificaciones = [], alMarcarLeida }) {
  if (notificaciones.length === 0) {
    return <EstadoVacio icono={Bell} titulo="Sin notificaciones" texto="Aqui apareceran los avisos de sus citas y pagos." />;
  }

  return (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {notificaciones.map((notificacion) => (
        <li key={notificacion.id} className={`notificacion ${notificacion.leida ? '' : 'notificacion--nueva'}`.trim()}>
          {notificacion.leida ? <Bell size={18} aria-hidden="true" /> : <BellRing size={18} color="var(--blue)" aria-hidden="true" />}
          <div style={{ flex: 1 }}>
            <p className="notificacion__mensaje">{notificacion.mensaje}</p>
            <span className="notificacion__fecha">{formatoFechaHora(notificacion.creadoEn)}</span>
          </div>
          {!notificacion.leida && (
            <Boton variante="texto" pequeno onClick={() => alMarcarLeida(notificacion.id)}>Marcar leida</Boton>
          )}
        </li>
      ))}
    </ul>
  );
}
