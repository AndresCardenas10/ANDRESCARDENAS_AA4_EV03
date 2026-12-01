/**
 * Componente: EstadoVacio
 * Proposito: mensaje que se muestra cuando una lista no tiene datos todavia.
 *            Explica al usuario que no hubo error, sino que aun no hay registros,
 *            y le ofrece la accion siguiente.
 */
import { Inbox } from 'lucide-react';

export default function EstadoVacio({ titulo, texto, accion, icono: Icono = Inbox }) {
  return (
    <div className="estado-vacio">
      <Icono size={38} className="estado-vacio__icono" aria-hidden="true" />
      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem' }}>{titulo}</h3>
      {texto && <p style={{ margin: '.3rem 0 1rem' }}>{texto}</p>}
      {accion}
    </div>
  );
}
