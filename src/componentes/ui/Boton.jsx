/**
 * Componente: Boton
 * Proposito: unico boton de la aplicacion. Centraliza las variantes visuales
 *            (primario, secundario, peligro, texto) y el estado "cargando",
 *            para que todos los botones se vean y se comporten igual.
 */
export default function Boton({
  children, variante = 'primario', tipo = 'button', bloque = false,
  pequeno = false, cargando = false, disabled = false, className = '', ...resto
}) {
  const clases = [
    'boton', `boton--${variante}`,
    bloque ? 'boton--bloque' : '', pequeno ? 'boton--pequeno' : '', className,
  ].filter(Boolean).join(' ');

  return (
    <button type={tipo} className={clases} disabled={disabled || cargando} aria-busy={cargando} {...resto}>
      {cargando && <span className="cargando__rueda" style={{ width: 16, height: 16 }} aria-hidden="true" />}
      {children}
    </button>
  );
}
