/**
 * Componente: Alerta
 * Proposito: mensaje fijo dentro de la pagina (error de un formulario, aviso
 *            informativo). Se diferencia del aviso emergente en que permanece
 *            visible mientras la condicion exista.
 */
export default function Alerta({ tipo = 'info', children }) {
  if (!children) return null;
  return (
    <p className={`alerta alerta--${tipo}`} role={tipo === 'error' ? 'alert' : 'status'}>
      {children}
    </p>
  );
}
