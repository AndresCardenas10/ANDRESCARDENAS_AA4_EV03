/**
 * Componente: FormularioRegistro
 * Proposito: crear la cuenta de un cliente nuevo. Valida los campos antes de
 *            enviarlos y muestra, uno a uno, los errores que devuelve la API.
 * Requerimientos: RNF09, RNF04.
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Boton from '../ui/Boton';
import Campo from '../ui/Campo';
import Alerta from '../ui/Alerta';
import { api } from '../../lib/api';
import { useAvisos } from '../../contexto/ContextoAvisos';

const VACIO = { nombre: '', apellido: '', correo: '', telefono: '', contrasena: '', confirmacion: '' };

export default function FormularioRegistro() {
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [enviando, setEnviando] = useState(false);
  const { avisar } = useAvisos();
  const navegar = useNavigate();

  function cambiar(evento) {
    const { name, value } = evento.target;
    setDatos((previos) => ({ ...previos, [name]: value }));
    setErrores((previos) => ({ ...previos, [name]: '' }));
  }

  function validar() {
    const nuevos = {};
    if (!datos.nombre.trim()) nuevos.nombre = 'Escriba su nombre.';
    if (!datos.apellido.trim()) nuevos.apellido = 'Escriba su apellido.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo)) nuevos.correo = 'El correo no tiene un formato valido.';
    if (datos.telefono && !/^\d{7,10}$/.test(datos.telefono)) nuevos.telefono = 'El telefono debe tener entre 7 y 10 digitos.';
    if (datos.contrasena.length < 8) nuevos.contrasena = 'La contrasena debe tener al menos 8 caracteres.';
    else if (!/[a-zA-Z]/.test(datos.contrasena) || !/\d/.test(datos.contrasena)) nuevos.contrasena = 'La contrasena debe combinar letras y numeros.';
    if (datos.confirmacion !== datos.contrasena) nuevos.confirmacion = 'Las contrasenas no coinciden.';
    setErrores(nuevos);
    return Object.keys(nuevos).length === 0;
  }

  async function enviar(evento) {
    evento.preventDefault();
    setErrorGeneral('');
    if (!validar()) return;
    setEnviando(true);
    try {
      await api.autenticacion.registrar({
        nombre: datos.nombre.trim(),
        apellido: datos.apellido.trim(),
        correo: datos.correo.trim().toLowerCase(),
        contrasena: datos.contrasena,
        telefono: datos.telefono.trim() || undefined,
      });
      avisar('Cuenta creada. Ya puede iniciar sesion.', 'exito');
      navegar('/ingresar', { replace: true });
    } catch (error) {
      // La API puede devolver el detalle por campo en "errores"
      if (error.errores) setErrores((previos) => ({ ...previos, ...error.errores }));
      setErrorGeneral(error.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={enviar} noValidate>
      <Alerta tipo="error">{errorGeneral}</Alerta>
      <Campo etiqueta="Nombre" nombre="nombre" requerido valor={datos.nombre} alCambiar={cambiar} error={errores.nombre} autoComplete="given-name" />
      <Campo etiqueta="Apellido" nombre="apellido" requerido valor={datos.apellido} alCambiar={cambiar} error={errores.apellido} autoComplete="family-name" />
      <Campo etiqueta="Correo electronico" nombre="correo" tipo="email" requerido valor={datos.correo} alCambiar={cambiar} error={errores.correo} autoComplete="email" />
      <Campo etiqueta="Telefono" nombre="telefono" tipo="tel" valor={datos.telefono} alCambiar={cambiar} error={errores.telefono} ayuda="Opcional. Solo numeros." autoComplete="tel" />
      <Campo etiqueta="Contrasena" nombre="contrasena" tipo="password" requerido valor={datos.contrasena} alCambiar={cambiar} error={errores.contrasena} ayuda="Minimo 8 caracteres, con letras y numeros." autoComplete="new-password" />
      <Campo etiqueta="Confirmar contrasena" nombre="confirmacion" tipo="password" requerido valor={datos.confirmacion} alCambiar={cambiar} error={errores.confirmacion} autoComplete="new-password" />
      <Boton tipo="submit" bloque cargando={enviando}>Crear cuenta</Boton>
    </form>
  );
}
