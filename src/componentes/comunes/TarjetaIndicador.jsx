/**
 * Componente: TarjetaIndicador
 * Proposito: mostrar una cifra destacada del resumen del cliente
 *            (proximas citas, citas completadas, total invertido).
 *            Al ser un componente propio, las tres tarjetas del panel se
 *            escriben con una sola linea cada una.
 */
import Tarjeta from '../ui/Tarjeta';

export default function TarjetaIndicador({ titulo, valor, pie, icono: Icono }) {
  return (
    <Tarjeta>
      <div className="indicador">
        <span className="indicador__titulo">{titulo}</span>
        <strong className="indicador__valor">{valor}</strong>
        <span className="indicador__pie">
          {Icono && <Icono size={14} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: 4 }} />}
          {pie}
        </span>
      </div>
    </Tarjeta>
  );
}
