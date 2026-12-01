/**
 * Componente: FormularioContrasena
 * Proposito: cambiar la contrasena verificando primero la actual. Se mantiene
 *            separado del formulario de datos personales porque son dos
 *            operaciones distintas de la API y dos niveles de riesgo distintos.
 * Requerimientos: RNF04, RNF11.
 */
import { useState } from 'react';
import Boton from '../ui/Boton';
import Campo from '../ui/Campo';
import Alerta from '../ui/Alerta';
import { api } from '../../lib/api';
import { useAvisos } from '../../contexto/ContextoAvisos';

const VACIO = { contrasenaActual: '', contrasenaNueva: '', confirmacion: '' };

export default function FormularioContrasena() {
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const { avisar } = useAvisos();

  function cambiar(evento) {
    const { name, value } = evento.target;
    setDatos((previos) => ({ ...previos, [name]: value }));
    setErrores((previos) => ({ ...previos, [name]: '' }));
  }

  async function enviar(evento) {
    evento.preventDefault();
    setError('');
    const nuevos = {};
    if (!datos.contrasenaActual) nuevos.contrasenaActual = 'Escriba su contrasena actual.';
    if (datos.contrasenaNueva.length < 8 || !/[a-zA-Z]/.test(datos.contrasenaNueva) || !/\d/.test(datos.contrasenaNueva)) {
      nuevos.contrasenaNueva = 'Minimo 8 caracteres, con letras y numeros.';
    }
    if (datos.confirmacion !== datos.contrasenaNueva) nuevos.confirmacion = 'Las contrasenas no coinciden.';
    setErrores(nuevos);
    if (Object.keys(nuevos).length) return;

    setEnviando(true);
    try {
      await api.autenticacion.cambiarContrasena({
        contrasenaActual: datos.contrasenaActual, contrasenaNueva: datos.contrasenaNueva,
      });
      avisar('Contrasena actualizada.', 'exito');
      setDatos(VACIO);
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={enviar} noValidate>
      <Alerta tipo="error">{error}</Alerta>
      <Campo etiqueta="Contrasena actual" nombre="contrasenaActual" tipo="password" requerido valor={datos.contrasenaActual} alCambiar={cambiar} error={errores.contrasenaActual} autoComplete="current-password" />
      <Campo etiqueta="Contrasena nueva" nombre="contrasenaNueva" tipo="password" requerido valor={datos.contrasenaNueva} alCambiar={cambiar} error={errores.contrasenaNueva} autoComplete="new-password" />
      <Campo etiqueta="Confirmar contrasena nueva" nombre="confirmacion" tipo="password" requerido valor={datos.confirmacion} alCambiar={cambiar} error={errores.confirmacion} autoComplete="new-password" />
      <Boton tipo="submit" cargando={enviando}>Cambiar contrasena</Boton>
    </form>
  );
}
