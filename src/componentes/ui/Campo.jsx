/**
 * Componente: Campo
 * Proposito: campo de formulario completo (etiqueta + control + ayuda + error).
 *            Usa Label de Radix UI para que la etiqueta quede asociada al control,
 *            lo que mejora la accesibilidad y el uso con lectores de pantalla.
 * Requerimientos: RNF01, RNF09.
 */
import { useId } from 'react';
import * as Label from '@radix-ui/react-label';

export default function Campo({
  etiqueta, nombre, tipo = 'text', valor, alCambiar,
  error = '', ayuda = '', requerido = false, multilinea = false, children, ...resto
}) {
  const idGenerado = useId();
  const id = nombre || idGenerado;
  const idError = `${id}-error`;
  const idAyuda = `${id}-ayuda`;

  const propiedades = {
    id,
    name: nombre,
    className: 'campo__control',
    value: valor,
    onChange: alCambiar,
    required: requerido,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': [error ? idError : null, ayuda ? idAyuda : null].filter(Boolean).join(' ') || undefined,
    ...resto,
  };

  return (
    <div className="campo">
      <Label.Root className="campo__etiqueta" htmlFor={id}>
        {etiqueta}{requerido && <span aria-hidden="true"> *</span>}
      </Label.Root>
      {children
        ? children
        : multilinea
          ? <textarea {...propiedades} />
          : <input type={tipo} {...propiedades} />}
      {ayuda && <span className="campo__ayuda" id={idAyuda}>{ayuda}</span>}
      {error && <span className="campo__error" id={idError} role="alert">{error}</span>}
    </div>
  );
}
