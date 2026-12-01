/**
 * Pagina: PanelPagos
 * Proposito: historial de los pagos del cliente, con su metodo y su estado de
 *            verificacion por parte del administrador.
 * Requerimiento: RF04.
 */
import { useEffect, useState } from 'react';
import { CreditCard } from 'lucide-react';
import Tarjeta from '../../componentes/ui/Tarjeta';
import Alerta from '../../componentes/ui/Alerta';
import Cargando from '../../componentes/ui/Cargando';
import EstadoVacio from '../../componentes/comunes/EstadoVacio';
import EtiquetaEstado from '../../componentes/comunes/EtiquetaEstado';
import { api } from '../../lib/api';
import { formatoFechaHora, formatoPesos } from '../../lib/formato';

export default function PanelPagos() {
  const [pagos, setPagos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let vigente = true;
    api.pagos.listar()
      .then((lista) => { if (vigente) setPagos(lista); })
      .catch((fallo) => { if (vigente) setError(fallo.message); })
      .finally(() => { if (vigente) setCargando(false); });
    return () => { vigente = false; };
  }, []);

  return (
    <>
      <Alerta tipo="error">{error}</Alerta>
      <Tarjeta titulo="Mis pagos" subtitulo="Pagos registrados y su estado de verificacion.">
        {cargando && <Cargando texto="Cargando sus pagos..." />}
        {!cargando && pagos.length === 0 && (
          <EstadoVacio
            icono={CreditCard}
            titulo="Sin pagos registrados"
            texto="Cuando registre el pago de una cita aparecera aqui."
          />
        )}
        {!cargando && pagos.length > 0 && (
          <div className="tabla-envoltura">
            <table className="tabla">
              <caption className="visualmente-oculto">Historial de pagos</caption>
              <thead>
                <tr>
                  <th scope="col">Servicio</th>
                  <th scope="col">Fecha de la cita</th>
                  <th scope="col">Monto</th>
                  <th scope="col">Metodo</th>
                  <th scope="col">Estado</th>
                </tr>
              </thead>
              <tbody>
                {pagos.map((pago) => (
                  <tr key={pago.id}>
                    <td>{pago.nombreServicio}</td>
                    <td>{formatoFechaHora(pago.fechaCita)}</td>
                    <td>{formatoPesos(pago.monto)}</td>
                    <td style={{ textTransform: 'capitalize' }}>{pago.metodoPago}</td>
                    <td><EtiquetaEstado estado={pago.estadoPago} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Tarjeta>
    </>
  );
}
