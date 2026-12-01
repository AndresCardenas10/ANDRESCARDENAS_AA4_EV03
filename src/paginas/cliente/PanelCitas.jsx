/**
 * Pagina: PanelCitas
 * Proposito: listar las citas del cliente y permitir reprogramarlas, cancelarlas
 *            o registrar su pago. Las tres acciones se resuelven en ventanas
 *            emergentes, sin salir de la pantalla.
 * Requerimientos: RF03, RF04, RF07, RF10.
 */
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarPlus } from 'lucide-react';
import Tarjeta from '../../componentes/ui/Tarjeta';
import Boton from '../../componentes/ui/Boton';
import Modal from '../../componentes/ui/Modal';
import Alerta from '../../componentes/ui/Alerta';
import Cargando from '../../componentes/ui/Cargando';
import EstadoVacio from '../../componentes/comunes/EstadoVacio';
import TablaCitas from '../../componentes/dominio/TablaCitas';
import FormularioReserva from '../../componentes/dominio/FormularioReserva';
import FormularioPago from '../../componentes/dominio/FormularioPago';
import { api } from '../../lib/api';
import { useAvisos } from '../../contexto/ContextoAvisos';

export default function PanelCitas() {
  const [citas, setCitas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [citaAReprogramar, setCitaAReprogramar] = useState(null);
  const [citaACancelar, setCitaACancelar] = useState(null);
  const [citaAPagar, setCitaAPagar] = useState(null);
  const [cancelando, setCancelando] = useState(false);
  const { avisar } = useAvisos();

  const cargar = useCallback(async () => {
    setCargando(true);
    try {
      setCitas(await api.citas.listar());
      setError('');
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  async function confirmarCancelacion() {
    setCancelando(true);
    try {
      await api.citas.cambiarEstado(citaACancelar.id, 'cancelada');
      avisar('Cita cancelada.', 'exito');
      setCitaACancelar(null);
      await cargar();
    } catch (fallo) {
      avisar(fallo.message, 'error');
    } finally {
      setCancelando(false);
    }
  }

  return (
    <>
      <Alerta tipo="error">{error}</Alerta>

      <Tarjeta
        titulo="Historial de citas"
        subtitulo="Puede reprogramar o cancelar las citas pendientes y confirmadas."
        acciones={<Link to="/cliente/reservar"><Boton pequeno><CalendarPlus size={15} /> Nueva cita</Boton></Link>}
      >
        {cargando && <Cargando texto="Cargando sus citas..." />}
        {!cargando && citas.length === 0 && (
          <EstadoVacio
            icono={CalendarPlus}
            titulo="Todavia no tiene citas"
            texto="Cuando agende una cita aparecera en esta tabla."
            accion={<Link to="/cliente/reservar"><Boton>Reservar ahora</Boton></Link>}
          />
        )}
        {!cargando && citas.length > 0 && (
          <TablaCitas
            citas={citas}
            alReprogramar={setCitaAReprogramar}
            alCancelar={setCitaACancelar}
            alPagar={setCitaAPagar}
          />
        )}
      </Tarjeta>

      <Modal
        abierto={Boolean(citaAReprogramar)}
        alCambiar={(abierto) => !abierto && setCitaAReprogramar(null)}
        titulo="Reprogramar cita"
        descripcion="Elija la nueva fecha y hora disponible."
      >
        {citaAReprogramar && (
          <FormularioReserva
            cita={citaAReprogramar}
            alTerminar={() => { setCitaAReprogramar(null); cargar(); }}
          />
        )}
      </Modal>

      <Modal
        abierto={Boolean(citaACancelar)}
        alCambiar={(abierto) => !abierto && setCitaACancelar(null)}
        titulo="Cancelar cita"
        descripcion="Esta accion no se puede deshacer. El cupo quedara libre para otra persona."
        acciones={
          <>
            <Boton variante="secundario" onClick={() => setCitaACancelar(null)}>No, volver</Boton>
            <Boton variante="peligro" cargando={cancelando} onClick={confirmarCancelacion}>Si, cancelar</Boton>
          </>
        }
      >
        {citaACancelar && (
          <p style={{ margin: 0 }}>
            Cita de <strong>{citaACancelar.nombreServicio}</strong> con {citaACancelar.nombreBarbero}.
          </p>
        )}
      </Modal>

      <Modal
        abierto={Boolean(citaAPagar)}
        alCambiar={(abierto) => !abierto && setCitaAPagar(null)}
        titulo="Registrar pago"
        descripcion="Indique como va a pagar esta cita."
      >
        {citaAPagar && (
          <FormularioPago cita={citaAPagar} alTerminar={() => { setCitaAPagar(null); cargar(); }} />
        )}
      </Modal>
    </>
  );
}
