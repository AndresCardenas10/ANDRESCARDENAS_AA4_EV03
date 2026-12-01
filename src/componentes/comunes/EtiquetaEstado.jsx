/**
 * Componente: EtiquetaEstado
 * Proposito: mostrar el estado de una cita o de un pago siempre con el mismo
 *            color y el mismo texto. El estado se indica con color Y con texto,
 *            para no depender unicamente del color (accesibilidad).
 */
const ESTADOS = ['pendiente', 'confirmada', 'cancelada', 'completada', 'verificado', 'rechazado'];

export default function EtiquetaEstado({ estado }) {
  if (!estado) return <span className="etiqueta etiqueta--neutro">Sin pago</span>;
  const clase = ESTADOS.includes(estado) ? `etiqueta--${estado}` : 'etiqueta--neutro';
  return <span className={`etiqueta ${clase}`}>{estado}</span>;
}
