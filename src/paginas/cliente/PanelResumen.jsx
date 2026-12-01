/**
 * Pagina: PanelResumen
 * Proposito: primera pantalla del cliente. Resume su actividad (proximas citas,
 *            citas completadas y total invertido) y destaca la proxima visita.
 *            Los tres indicadores se calculan a partir del listado de citas,
 *            de modo que no hace falta una peticion adicional.
 */
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, CalendarPlus, CheckCircle2, Wallet } from 'lucide-react';
import Tarjeta from '../../componentes/ui/Tarjeta';
import Boton from '../../componentes/ui/Boton';
import Alerta from '../../componentes/ui/Alerta';
import Cargando from '../../componentes/ui/Cargando';
import TarjetaIndicador from '../../componentes/comunes/TarjetaIndicador';
import EtiquetaEstado from '../../componentes/comunes/EtiquetaEstado';
import EstadoVacio from '../../componentes/comunes/EstadoVacio';
import { api } from '../../lib/api';
import { formatoFechaHora, formatoPesos } from '../../lib/formato';

export default function PanelResumen() {
  const [citas, setCitas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let vigente = true;
    api.citas.listar()
      .then((lista) => { if (vigente) setCitas(lista); })
      .catch((fallo) => { if (vigente) setError(fallo.message); })
      .finally(() => { if (vigente) setCargando(false); });
    return () => { vigente = false; };
  }, []);

  const resumen = useMemo(() => {
    const activas = citas.filter((cita) => ['pendiente', 'confirmada'].includes(cita.estado));
    const completadas = citas.filter((cita) => cita.estado === 'completada');
    const invertido = completadas.reduce((suma, cita) => suma + Number(cita.precio || 0), 0);
    const proxima = [...activas].sort((a, b) => String(a.fechaHora).localeCompare(String(b.fechaHora)))[0] || null;
    return { activas: activas.length, completadas: completadas.length, invertido, proxima };
  }, [citas]);

  if (cargando) return <Cargando texto="Cargando su informacion..." />;

  return (
    <>
      <Alerta tipo="error">{error}</Alerta>

      <div className="rejilla rejilla--3">
        <TarjetaIndicador titulo="Proximas citas" valor={resumen.activas} pie="Pendientes o confirmadas" icono={CalendarCheck} />
        <TarjetaIndicador titulo="Citas completadas" valor={resumen.completadas} pie="Historial total" icono={CheckCircle2} />
        <TarjetaIndicador titulo="Total invertido" valor={formatoPesos(resumen.invertido)} pie="En servicios completados" icono={Wallet} />
      </div>

      <Tarjeta
        titulo="Su proxima visita"
        acciones={<Link to="/cliente/reservar"><Boton pequeno><CalendarPlus size={15} /> Reservar cita</Boton></Link>}
      >
        {resumen.proxima ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', margin: 0 }}>{resumen.proxima.nombreServicio}</h3>
              <p style={{ color: 'var(--gray-text)', margin: '.2rem 0' }}>
                Con {resumen.proxima.nombreBarbero} · {formatoPesos(resumen.proxima.precio)}
              </p>
              <EtiquetaEstado estado={resumen.proxima.estado} />
            </div>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', margin: 0 }}>
              {formatoFechaHora(resumen.proxima.fechaHora)}
            </p>
          </div>
        ) : (
          <EstadoVacio
            icono={CalendarPlus}
            titulo="No tiene citas programadas"
            texto="Agende su proxima visita en menos de un minuto."
            accion={<Link to="/cliente/reservar"><Boton>Reservar ahora</Boton></Link>}
          />
        )}
      </Tarjeta>
    </>
  );
}
