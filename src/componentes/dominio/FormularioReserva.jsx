/**
 * Componente: FormularioReserva
 * Proposito: agendar una cita nueva o reprogramar una existente. Pide servicio,
 *            barbero y fecha, consulta a la API las horas realmente libres y
 *            deja elegir una. Si recibe la prop "cita" funciona en modo
 *            reprogramacion, por lo que el mismo componente cubre RF03 y RF10.
 * Requerimientos: RF03, RF09 (solo horas validas), RF10.
 */
import { useCallback, useEffect, useState } from 'react';
import Boton from '../ui/Boton';
import Campo from '../ui/Campo';
import Alerta from '../ui/Alerta';
import Selector from '../ui/Selector';
import Cargando from '../ui/Cargando';
import { api } from '../../lib/api';
import { useAvisos } from '../../contexto/ContextoAvisos';
import { formatoPesos, hoyTexto } from '../../lib/formato';

export default function FormularioReserva({ cita = null, alTerminar }) {
  const reprogramando = Boolean(cita);

  const [servicios, setServicios] = useState([]);
  const [barberos, setBarberos] = useState([]);
  const [idServicio, setIdServicio] = useState(cita ? String(cita.idServicio) : '');
  const [idBarbero, setIdBarbero] = useState(cita ? String(cita.idBarbero) : '');
  const [fecha, setFecha] = useState(cita ? cita.fecha : '');
  const [hora, setHora] = useState('');
  const [notas, setNotas] = useState(cita?.notas || '');

  const [horas, setHoras] = useState([]);
  const [atiende, setAtiende] = useState(true);
  const [cargandoCatalogo, setCargandoCatalogo] = useState(true);
  const [consultando, setConsultando] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');

  const { avisar } = useAvisos();
  const servicioElegido = servicios.find((servicio) => String(servicio.id) === idServicio);

  // Catalogo de servicios y barberos (una sola vez al montar el componente)
  useEffect(() => {
    let vigente = true;
    async function cargar() {
      try {
        const [listaServicios, listaBarberos] = await Promise.all([api.servicios.listar(), api.usuarios.barberos()]);
        if (!vigente) return;
        setServicios(listaServicios);
        setBarberos(listaBarberos);
      } catch (fallo) {
        if (vigente) setError(fallo.message);
      } finally {
        if (vigente) setCargandoCatalogo(false);
      }
    }
    cargar();
    return () => { vigente = false; };
  }, []);

  // Horas libres: se consultan cada vez que cambia barbero, fecha o servicio
  const consultarDisponibilidad = useCallback(async () => {
    if (!idBarbero || !fecha || !idServicio) { setHoras([]); return; }
    setConsultando(true);
    setError('');
    setHora('');
    try {
      const datos = await api.citas.disponibilidad(idBarbero, fecha, idServicio);
      setHoras(datos.horas);
      setAtiende(datos.atiende);
    } catch (fallo) {
      setError(fallo.message);
      setHoras([]);
    } finally {
      setConsultando(false);
    }
  }, [idBarbero, fecha, idServicio]);

  useEffect(() => { consultarDisponibilidad(); }, [consultarDisponibilidad]);

  async function enviar(evento) {
    evento.preventDefault();
    setError('');
    if (!idServicio || !idBarbero || !fecha || !hora) {
      setError('Elija servicio, barbero, fecha y hora.');
      return;
    }
    setEnviando(true);
    try {
      const fechaHora = `${fecha}T${hora}`;
      if (reprogramando) {
        await api.citas.reprogramar(cita.id, { fechaHora, idBarbero: Number(idBarbero), idServicio: Number(idServicio) });
        avisar('Cita reprogramada correctamente.', 'exito');
      } else {
        await api.citas.crear({
          idBarbero: Number(idBarbero),
          idServicio: Number(idServicio),
          fechaHora,
          notas: notas.trim() || undefined,
        });
        avisar('Cita agendada. Recibira la confirmacion en sus notificaciones.', 'exito');
      }
      alTerminar?.();
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setEnviando(false);
    }
  }

  if (cargandoCatalogo) return <Cargando texto="Cargando servicios y barberos..." />;

  return (
    <form onSubmit={enviar} noValidate>
      <Alerta tipo="error">{error}</Alerta>

      <Campo etiqueta="Servicio" nombre="servicio" requerido>
        <Selector
          valor={idServicio} alCambiar={setIdServicio} etiquetaAccesible="Servicio"
          marcador="Elija un servicio"
          opciones={servicios.map((servicio) => ({
            valor: servicio.id,
            texto: `${servicio.nombre} - ${formatoPesos(servicio.precio)} (${servicio.duracionMin} min)`,
          }))}
        />
      </Campo>

      <Campo etiqueta="Barbero" nombre="barbero" requerido>
        <Selector
          valor={idBarbero} alCambiar={setIdBarbero} etiquetaAccesible="Barbero"
          marcador="Elija un barbero"
          opciones={barberos.map((barbero) => ({ valor: barbero.id, texto: barbero.nombreCompleto }))}
        />
      </Campo>

      <Campo
        etiqueta="Fecha" nombre="fecha" tipo="date" requerido min={hoyTexto()}
        valor={fecha} alCambiar={(evento) => setFecha(evento.target.value)}
      />

      <div className="campo">
        <span className="campo__etiqueta">Hora disponible</span>
        {consultando && <Cargando texto="Consultando horas libres..." />}
        {!consultando && !idBarbero && <p className="campo__ayuda">Elija servicio, barbero y fecha para ver las horas.</p>}
        {!consultando && idBarbero && fecha && !atiende && (
          <Alerta tipo="info">El barbero no atiende ese dia. Elija otra fecha.</Alerta>
        )}
        {!consultando && atiende && fecha && horas.length === 0 && idBarbero && (
          <Alerta tipo="info">No quedan horas libres para esa fecha. Pruebe con otro dia u otro barbero.</Alerta>
        )}
        {!consultando && horas.length > 0 && (
          <div className="horas" role="group" aria-label="Horas disponibles">
            {horas.map((disponible) => (
              <button
                key={disponible}
                type="button"
                className={`hora ${hora === disponible ? 'hora--elegida' : ''}`.trim()}
                aria-pressed={hora === disponible}
                onClick={() => setHora(disponible)}
              >
                {disponible}
              </button>
            ))}
          </div>
        )}
      </div>

      {!reprogramando && (
        <Campo
          etiqueta="Notas para el barbero" nombre="notas" multilinea maxLength={500}
          valor={notas} alCambiar={(evento) => setNotas(evento.target.value)}
          ayuda="Opcional. Por ejemplo: corte bajito a los lados."
        />
      )}

      {servicioElegido && hora && (
        <dl className="resumen-reserva">
          <div><dt>Servicio</dt><dd>{servicioElegido.nombre}</dd></div>
          <div><dt>Duracion</dt><dd>{servicioElegido.duracionMin} minutos</dd></div>
          <div><dt>Hora</dt><dd>{hora}</dd></div>
          <div className="total"><dt>Total a pagar</dt><dd>{formatoPesos(servicioElegido.precio)}</dd></div>
        </dl>
      )}

      <Boton tipo="submit" bloque cargando={enviando} className="boton--bloque" style={{ marginTop: '1.2rem' }}>
        {reprogramando ? 'Guardar nueva fecha' : 'Confirmar reserva'}
      </Boton>
    </form>
  );
}
