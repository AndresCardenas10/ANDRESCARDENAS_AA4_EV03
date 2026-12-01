/**
 * Pagina: PanelReservar
 * Proposito: pantalla de reserva. Solo compone el formulario dentro de una
 *            tarjeta; toda la logica vive en FormularioReserva, que tambien se
 *            reutiliza para reprogramar desde "Mis citas".
 * Requerimiento: RF03.
 */
import { useNavigate } from 'react-router-dom';
import Tarjeta from '../../componentes/ui/Tarjeta';
import FormularioReserva from '../../componentes/dominio/FormularioReserva';

export default function PanelReservar() {
  const navegar = useNavigate();
  return (
    <Tarjeta titulo="Nueva cita" subtitulo="Elija el servicio, el barbero y la hora disponible.">
      <FormularioReserva alTerminar={() => navegar('/cliente/citas')} />
    </Tarjeta>
  );
}
