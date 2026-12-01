/**
 * Componente: TablaCitas
 * Proposito: presentar las citas en una tabla con su estado y las acciones
 *            permitidas. Las acciones se reciben por props, de modo que la
 *            misma tabla sirve para el cliente y, mas adelante, para el barbero
 *            y el administrador.
 * Requerimientos: RF03, RF07, RF10.
 */
import EtiquetaEstado from '../comunes/EtiquetaEstado';
import Boton from '../ui/Boton';
import { formatoFechaHora, formatoPesos } from '../../lib/formato';

export default function TablaCitas({ citas = [], alReprogramar, alCancelar, alPagar }) {
  return (
    <div className="tabla-envoltura">
      <table className="tabla">
        <caption className="visualmente-oculto">Listado de citas con su estado y acciones disponibles</caption>
        <thead>
          <tr>
            <th scope="col">Servicio</th>
            <th scope="col">Barbero</th>
            <th scope="col">Fecha y hora</th>
            <th scope="col">Precio</th>
            <th scope="col">Estado</th>
            <th scope="col">Pago</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {citas.map((cita) => {
            const modificable = ['pendiente', 'confirmada'].includes(cita.estado);
            return (
              <tr key={cita.id}>
                <td>{cita.nombreServicio}</td>
                <td>{cita.nombreBarbero}</td>
                <td>{formatoFechaHora(cita.fechaHora)}</td>
                <td>{formatoPesos(cita.precio)}</td>
                <td><EtiquetaEstado estado={cita.estado} /></td>
                <td><EtiquetaEstado estado={cita.estadoPago} /></td>
                <td>
                  <div className="tabla__acciones">
                    {modificable && alReprogramar && (
                      <Boton variante="secundario" pequeno onClick={() => alReprogramar(cita)}>Reprogramar</Boton>
                    )}
                    {modificable && alCancelar && (
                      <Boton variante="peligro" pequeno onClick={() => alCancelar(cita)}>Cancelar</Boton>
                    )}
                    {alPagar && !cita.estadoPago && cita.estado !== 'cancelada' && (
                      <Boton variante="primario" pequeno onClick={() => alPagar(cita)}>Pagar</Boton>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
