/**
 * Componente: FormularioInicioSesion
 * Proposito: validar los datos en el navegador, pedir el token a la API y
 *            guardar la sesion. Se mantiene aparte de la pagina para poder
 *            reutilizarlo despues dentro de una ventana emergente.
 * Requerimientos: RNF04, RNF09.
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Boton from '../ui/Boton';
import Campo from '../ui/Campo';
import Alerta from '../ui/Alerta';
import { useAutenticacion } from '../../contexto/ContextoAutenticacion';
import { useAvisos } from '../../contexto/ContextoAvisos';

export default function FormularioInicioSesion({ destino = '/cliente' }) {
  const [datos, setDatos] = useState({ correo: '', contrasena: '' });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [enviando, setEnviando] = useState(false);
  const { iniciarSesion } = useAutenticacion();
  const { avisar } = useAvisos();
  const navegar = useNavigate();

  function cambiar(evento) {
    const { name, value } = evento.target;
    setDatos((previos) => ({ ...previos, [name]: value }));
    setErrores((previos) => ({ ...previos, [name]: '' }));
  }

  function validar() {
    const nuevos = {};
    if (!datos.correo.trim()) nuevos.correo = 'Escriba su correo.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo)) nuevos.correo = 'El correo no tiene un formato valido.';
    if (!datos.contrasena) nuevos.contrasena = 'Escriba su contrasena.';
    setErrores(nuevos);
    return Object.keys(nuevos).length === 0;
  }

  async function enviar(evento) {
    evento.preventDefault();
    setErrorGeneral('');
    if (!validar()) return;
    setEnviando(true);
    try {
      const usuario = await iniciarSesion(datos.correo.trim().toLowerCase(), datos.contrasena);
      avisar(`Bienvenido, ${usuario.nombre}`, 'exito');
      navegar(destino, { replace: true });
    } catch (error) {
      setErrorGeneral(error.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={enviar} noValidate>
      <Alerta tipo="error">{errorGeneral}</Alerta>
      <Campo
        etiqueta="Correo electronico" nombre="correo" tipo="email" requerido
        valor={datos.correo} alCambiar={cambiar} error={errores.correo}
        autoComplete="email" placeholder="tucorreo@ejemplo.com"
      />
      <Campo
        etiqueta="Contrasena" nombre="contrasena" tipo="password" requerido
        valor={datos.contrasena} alCambiar={cambiar} error={errores.contrasena}
        autoComplete="current-password" placeholder="Su contrasena"
      />
      <Boton tipo="submit" bloque cargando={enviando}>Entrar al sistema</Boton>
    </form>
  );
}
