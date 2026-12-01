/**
 * Componente: Selector
 * Proposito: lista desplegable accesible construida sobre Select de Radix UI.
 *            A diferencia del <select> nativo, se puede dar estilo completo y
 *            funciona con teclado y lectores de pantalla en todos los navegadores.
 */
import * as Select from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';

export default function Selector({ valor, alCambiar, opciones = [], marcador = 'Seleccione...', etiquetaAccesible, disabled = false }) {
  return (
    <Select.Root value={valor || undefined} onValueChange={alCambiar} disabled={disabled}>
      <Select.Trigger className="selector__disparador" aria-label={etiquetaAccesible}>
        <Select.Value placeholder={marcador} />
        <Select.Icon><ChevronDown size={16} /></Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content className="selector__contenido" position="popper" sideOffset={6}>
          <Select.Viewport>
            {opciones.map((opcion) => (
              <Select.Item key={opcion.valor} value={String(opcion.valor)} className="selector__opcion">
                <Select.ItemText>{opcion.texto}</Select.ItemText>
                <Select.ItemIndicator><Check size={14} /></Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
