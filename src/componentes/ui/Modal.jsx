/**
 * Componente: Modal
 * Proposito: ventana emergente accesible construida sobre Dialog de Radix UI.
 *            Radix se encarga del foco atrapado, del cierre con la tecla Escape
 *            y de los atributos ARIA; aqui solo se define el contenido y el estilo.
 *            Se usa para confirmar la cancelacion de una cita, reprogramarla
 *            y registrar un pago.
 */
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';

export default function Modal({ abierto, alCambiar, titulo, descripcion, children, acciones }) {
  return (
    <Dialog.Root open={abierto} onOpenChange={alCambiar}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal__velo" />
        <Dialog.Content className="modal__ventana">
          <Dialog.Title className="modal__titulo">{titulo}</Dialog.Title>
          <Dialog.Description className="modal__descripcion">{descripcion}</Dialog.Description>
          {children}
          {acciones && <div className="modal__acciones">{acciones}</div>}
          <Dialog.Close
            aria-label="Cerrar"
            style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 0, cursor: 'pointer' }}
          >
            <X size={18} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
