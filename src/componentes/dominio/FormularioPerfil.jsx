/**
 * Componente: FormularioPerfil
 * Proposito: permitir al usuario actualizar su nombre, apellido y telefono.
 *            Al guardar, refresca el usuario del contexto para que el cambio
 *            se vea de inmediato en toda la aplicacion (por ejemplo, en el avatar).
 */
import { useState } from 'react';
import Boton from '../ui/Boton';
import Campo from '../ui/Campo';
import Alerta from '../ui/Alerta';
import { api } from '../../lib/api';
import { useAutenticacion } from '../../contexto/ContextoAutenticacion';
import { useAvisos } from '../../contexto/ContextoAvisos';

export default function FormularioPerfil() {
  const { usuario, setUsuario } = useAutenticacion();
  const [datos, setDatos] = useState({
    nombre: usuario?.nombre || '', apellido: usuario?.apellido || '', telefono: usuario?.telefono || '',
  });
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
    if (!datos.nombre.trim()) nuevos.nombre = 'Escriba su nombre.';
    if (!datos.apellido.trim()) nuevos.apellido = 'Escriba su apellido.';
    if (datos.telefono && !/^\d{7,10}$/.test(datos.telefono)) nuevos.telefono = 'El telefono debe tener entre 7 y 10 digitos.';
    setErrores(nuevos);
    if (Object.keys(nuevos).length) return;

    setEnviando(true);
    try {
      const actualizado = await api.autenticacion.actualizarPerfil({
        nombre: datos.nombre.trim(), apellido: datos.apellido.trim(), telefono: datos.telefono.trim(),
      });
      setUsuario(actualizado);
      avisar('Perfil actualizado.', 'exito');
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={enviar} noValidate>
      <Alerta tipo="error">{error}</Alerta>
      <Campo etiqueta="Nombre" nombre="nombre" requerido valor={datos.nombre} alCambiar={cambiar} error={errores.nombre} />
      <Campo etiqueta="Apellido" nombre="apellido" requerido valor={datos.apellido} alCambiar={cambiar} error={errores.apellido} />
      <Campo etiqueta="Telefono" nombre="telefono" tipo="tel" valor={datos.telefono} alCambiar={cambiar} error={errores.telefono} />
      <Campo etiqueta="Correo electronico" nombre="correo" valor={usuario?.correo || ''} alCambiar={() => {}} disabled ayuda="El correo no se puede modificar." />
      <Boton tipo="submit" cargando={enviando}>Guardar cambios</Boton>
    </form>
  );
}
