/**
 * Componente: FormularioRecuperacion
 * Proposito: recuperar la contrasena en dos pasos dentro de la misma pantalla:
 *            (1) solicitar el codigo de 6 digitos y (2) enviar el codigo con la
 *            contrasena nueva. El paso actual se guarda en el estado del componente.
 * Requerimiento: RNF08.
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Boton from '../ui/Boton';
import Campo from '../ui/Campo';
import Alerta from '../ui/Alerta';
import { api } from '../../lib/api';
import { useAvisos } from '../../contexto/ContextoAvisos';

export default function FormularioRecuperacion() {
  const [paso, setPaso] = useState(1);
  const [correo, setCorreo] = useState('');
  const [codigo, setCodigo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [enviando, setEnviando] = useState(false);
  const { avisar } = useAvisos();
  const navegar = useNavigate();

  async function solicitarCodigo(evento) {
    evento.preventDefault();
    setErrorGeneral('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      setErrores({ correo: 'El correo no tiene un formato valido.' });
      return;
    }
    setErrores({});
    setEnviando(true);
    try {
      await api.autenticacion.recuperar(correo.trim().toLowerCase());
      avisar('Si el correo esta registrado, recibira un codigo de 6 digitos.', 'info');
      setPaso(2);
    } catch (error) {
      setErrorGeneral(error.message);
    } finally {
      setEnviando(false);
    }
  }

  async function restablecer(evento) {
    evento.preventDefault();
    setErrorGeneral('');
    const nuevos = {};
    if (!/^\d{6}$/.test(codigo)) nuevos.codigo = 'El codigo tiene 6 digitos.';
    if (contrasena.length < 8 || !/[a-zA-Z]/.test(contrasena) || !/\d/.test(contrasena)) {
      nuevos.contrasena = 'Minimo 8 caracteres, con letras y numeros.';
    }
    setErrores(nuevos);
    if (Object.keys(nuevos).length) return;

    setEnviando(true);
    try {
      await api.autenticacion.restablecer({ correo: correo.trim().toLowerCase(), codigo, contrasena });
      avisar('Contrasena restablecida. Ya puede iniciar sesion.', 'exito');
      navegar('/ingresar', { replace: true });
    } catch (error) {
      setErrorGeneral(error.message);
    } finally {
      setEnviando(false);
    }
  }

  if (paso === 1) {
    return (
      <form onSubmit={solicitarCodigo} noValidate>
        <Alerta tipo="error">{errorGeneral}</Alerta>
        <Campo
          etiqueta="Correo electronico" nombre="correo" tipo="email" requerido
          valor={correo} alCambiar={(e) => setCorreo(e.target.value)} error={errores.correo}
          ayuda="Le enviaremos un codigo para crear una contrasena nueva." autoComplete="email"
        />
        <Boton tipo="submit" bloque cargando={enviando}>Enviar codigo</Boton>
      </form>
    );
  }

  return (
    <form onSubmit={restablecer} noValidate>
      <Alerta tipo="info">Escriba el codigo que recibio para <strong>{correo}</strong> y su contrasena nueva.</Alerta>
      <Alerta tipo="error">{errorGeneral}</Alerta>
      <Campo
        etiqueta="Codigo de 6 digitos" nombre="codigo" requerido inputMode="numeric" maxLength={6}
        valor={codigo} alCambiar={(e) => setCodigo(e.target.value.replace(/\D/g, ''))} error={errores.codigo}
      />
      <Campo
        etiqueta="Contrasena nueva" nombre="contrasena" tipo="password" requerido
        valor={contrasena} alCambiar={(e) => setContrasena(e.target.value)} error={errores.contrasena}
        autoComplete="new-password"
      />
      <Boton tipo="submit" bloque cargando={enviando}>Restablecer contrasena</Boton>
      <Boton variante="texto" bloque onClick={() => setPaso(1)}>Volver</Boton>
    </form>
  );
}
