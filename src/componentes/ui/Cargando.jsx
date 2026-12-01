/**
 * Componente: Cargando
 * Proposito: indicador de espera mientras llega la respuesta de la API.
 *            Evita que la pantalla se vea vacia y le dice al usuario que el
 *            sistema esta trabajando (RNF01, RNF07).
 */
export default function Cargando({ texto = 'Cargando...' }) {
  return (
    <div className="cargando" role="status">
      <span className="cargando__rueda" aria-hidden="true" />
      <span>{texto}</span>
    </div>
  );
}
