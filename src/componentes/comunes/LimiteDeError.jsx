/**
 * Componente: LimiteDeError
 * Proposito: capturar cualquier error inesperado de la interfaz y mostrar un
 *            mensaje con la opcion de recargar, en lugar de dejar la pantalla
 *            en blanco. Envuelve toda la aplicacion.
 *
 * Nota: es el unico componente de clase del proyecto. React solo permite
 *       capturar errores de renderizado mediante los metodos de ciclo de vida
 *       getDerivedStateFromError y componentDidCatch, que no tienen equivalente
 *       en hooks; el resto de la aplicacion usa componentes funcionales.
 */
import { Component } from 'react';

export default class LimiteDeError extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, informacion) {
    // Queda registrado en la consola del navegador para poder diagnosticarlo.
    console.error('Error no controlado en la interfaz:', error, informacion);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div className="auth">
        <div className="auth__caja" style={{ textAlign: 'center' }}>
          <p className="auth__logo">S<span>GB</span></p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', margin: '.6rem 0' }}>
            Ocurrio un error inesperado
          </h1>
          <p className="auth__subtitulo">
            No fue posible mostrar esta seccion. Puede recargar la pagina e intentarlo de nuevo.
          </p>
          <p className="alerta alerta--error" style={{ textAlign: 'left' }}>{String(this.state.error?.message || this.state.error)}</p>
          <button type="button" className="boton boton--primario" onClick={() => window.location.reload()}>
            Recargar la pagina
          </button>
        </div>
      </div>
    );
  }
}
