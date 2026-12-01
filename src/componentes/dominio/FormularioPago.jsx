/**
 * Componente: FormularioPago
 * Proposito: registrar el pago de una cita en efectivo o por transferencia.
 *            Si el metodo es transferencia exige adjuntar la imagen del
 *            comprobante, que se envia como multipart/form-data.
 * Requerimiento: RF04.
 */
import { useState } from 'react';
import Boton from '../ui/Boton';
import Campo from '../ui/Campo';
import Alerta from '../ui/Alerta';
import Selector from '../ui/Selector';
import { api } from '../../lib/api';
import { useAvisos } from '../../contexto/ContextoAvisos';
import { formatoPesos } from '../../lib/formato';

const METODOS = [
  { valor: 'efectivo', texto: 'Efectivo (se paga en el local)' },
  { valor: 'transferencia', texto: 'Transferencia (adjuntar comprobante)' },
];

export default function FormularioPago({ cita, alTerminar }) {
  const [metodoPago, setMetodoPago] = useState('efectivo');
  const [comprobante, setComprobante] = useState(null);
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const { avisar } = useAvisos();

  async function enviar(evento) {
    evento.preventDefault();
    setError('');
    if (metodoPago === 'transferencia' && !comprobante) {
      setError('Adjunte la imagen del comprobante de la transferencia.');
      return;
    }
    setEnviando(true);
    try {
      await api.pagos.registrar(cita.id, metodoPago, comprobante);
      avisar('Pago registrado. El administrador lo verificara.', 'exito');
      alTerminar?.();
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={enviar} noValidate>
      <Alerta tipo="error">{error}</Alerta>
      <p style={{ marginTop: 0 }}>
        Cita: <strong>{cita.nombreServicio}</strong> con {cita.nombreBarbero}.<br />
        Monto: <strong>{formatoPesos(cita.precio)}</strong>
      </p>

      <Campo etiqueta="Metodo de pago" nombre="metodoPago" requerido>
        <Selector valor={metodoPago} alCambiar={setMetodoPago} opciones={METODOS} etiquetaAccesible="Metodo de pago" />
      </Campo>

      {metodoPago === 'transferencia' && (
        <Campo
          etiqueta="Comprobante" nombre="comprobante" tipo="file" accept="image/*" requerido
          valor={undefined} alCambiar={(evento) => setComprobante(evento.target.files?.[0] || null)}
          ayuda="Imagen del soporte de la transferencia."
        />
      )}

      <Boton tipo="submit" bloque cargando={enviando}>Registrar pago</Boton>
    </form>
  );
}
