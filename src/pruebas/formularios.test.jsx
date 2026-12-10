/**
 * Pruebas de los formularios del SGB (inicio de sesion, registro, recuperacion,
 * contrasena, perfil, pago y reserva). La API y los contextos se simulan para
 * probar la validacion y el envio sin necesidad del servidor.
 * Evidencia GA11: ajuste tecnico ACC-01 (aumentar la cobertura de pruebas del front-end).
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import FormularioInicioSesion from '../componentes/dominio/FormularioInicioSesion';
import FormularioRegistro from '../componentes/dominio/FormularioRegistro';
import FormularioRecuperacion from '../componentes/dominio/FormularioRecuperacion';
import FormularioContrasena from '../componentes/dominio/FormularioContrasena';
import FormularioPerfil from '../componentes/dominio/FormularioPerfil';
import FormularioPago from '../componentes/dominio/FormularioPago';
import FormularioReserva from '../componentes/dominio/FormularioReserva';

const avisar = vi.fn();
const sesion = { usuario: null, iniciarSesion: vi.fn(), setUsuario: vi.fn() };

vi.mock('../contexto/ContextoAvisos', () => ({ useAvisos: () => ({ avisar }) }));
vi.mock('../contexto/ContextoAutenticacion', () => ({ useAutenticacion: () => sesion }));
vi.mock('../lib/api', () => ({
  api: {
    autenticacion: { registrar: vi.fn(), recuperar: vi.fn(), restablecer: vi.fn(), cambiarContrasena: vi.fn(), actualizarPerfil: vi.fn() },
    pagos: { registrar: vi.fn() },
    servicios: { listar: vi.fn() },
    usuarios: { barberos: vi.fn() },
    citas: { disponibilidad: vi.fn(), crear: vi.fn(), reprogramar: vi.fn() },
  },
}));
const { api } = await import('../lib/api');

const escribir = (etiqueta, texto) => userEvent.type(screen.getByLabelText(etiqueta), texto);
const enRuta = (elemento, ruta = '/') => render(
  <MemoryRouter initialEntries={[ruta]}>
    <Routes>
      <Route path={ruta} element={elemento} />
      <Route path="/ingresar" element={<p>Pantalla de ingreso</p>} />
      <Route path="/cliente" element={<p>Panel del cliente</p>} />
    </Routes>
  </MemoryRouter>
);

beforeEach(() => {
  vi.clearAllMocks();
  sesion.usuario = null;
});

describe('FormularioInicioSesion', () => {
  it('exige correo y contrasena antes de enviar', async () => {
    enRuta(<FormularioInicioSesion />);
    await userEvent.click(screen.getByRole('button', { name: 'Entrar al sistema' }));
    expect(screen.getByText('Escriba su correo.')).toBeInTheDocument();
    expect(screen.getByText('Escriba su contrasena.')).toBeInTheDocument();
    expect(sesion.iniciarSesion).not.toHaveBeenCalled();
  });

  it('rechaza un correo con formato invalido', async () => {
    enRuta(<FormularioInicioSesion />);
    await escribir(/correo electronico/i, 'no-es-correo');
    await escribir(/^contrasena/i, 'Demo1234');
    await userEvent.click(screen.getByRole('button', { name: 'Entrar al sistema' }));
    expect(screen.getByText('El correo no tiene un formato valido.')).toBeInTheDocument();
  });

  it('inicia sesion, da la bienvenida y lleva al panel', async () => {
    sesion.iniciarSesion.mockResolvedValue({ nombre: 'Carlos' });
    enRuta(<FormularioInicioSesion />);
    await escribir(/correo electronico/i, 'Cliente@Demo.com');
    await escribir(/^contrasena/i, 'Demo1234');
    await userEvent.click(screen.getByRole('button', { name: 'Entrar al sistema' }));
    await waitFor(() => expect(screen.getByText('Panel del cliente')).toBeInTheDocument());
    expect(sesion.iniciarSesion).toHaveBeenCalledWith('cliente@demo.com', 'Demo1234');
    expect(avisar).toHaveBeenCalledWith('Bienvenido, Carlos', 'exito');
  });

  it('muestra el mensaje de la API cuando las credenciales son incorrectas', async () => {
    sesion.iniciarSesion.mockRejectedValue(new Error('Correo o contrasena incorrectos'));
    enRuta(<FormularioInicioSesion />);
    await escribir(/correo electronico/i, 'cliente@demo.com');
    await escribir(/^contrasena/i, 'mala');
    await userEvent.click(screen.getByRole('button', { name: 'Entrar al sistema' }));
    expect(await screen.findByText('Correo o contrasena incorrectos')).toBeInTheDocument();
  });
});

describe('FormularioRegistro', () => {
  it('valida nombre, apellido, correo, contrasena y confirmacion', async () => {
    enRuta(<FormularioRegistro />);
    await escribir(/^correo/i, 'mal');
    await escribir(/^telefono/i, '12');
    await escribir(/^contrasena \*/i, 'abc');
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }));
    expect(screen.getByText('Escriba su nombre.')).toBeInTheDocument();
    expect(screen.getByText('Escriba su apellido.')).toBeInTheDocument();
    expect(screen.getByText('El correo no tiene un formato valido.')).toBeInTheDocument();
    expect(screen.getByText('El telefono debe tener entre 7 y 10 digitos.')).toBeInTheDocument();
    expect(screen.getByText('La contrasena debe tener al menos 8 caracteres.')).toBeInTheDocument();
    expect(api.autenticacion.registrar).not.toHaveBeenCalled();
  });

  it('exige letras y numeros en la contrasena y que la confirmacion coincida', async () => {
    enRuta(<FormularioRegistro />);
    await escribir(/^contrasena \*/i, 'sololetras');
    await escribir(/^confirmar contrasena/i, 'otra');
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }));
    expect(screen.getByText('La contrasena debe combinar letras y numeros.')).toBeInTheDocument();
    expect(screen.getByText('Las contrasenas no coinciden.')).toBeInTheDocument();
  });

  it('registra la cuenta y lleva a iniciar sesion', async () => {
    api.autenticacion.registrar.mockResolvedValue({});
    enRuta(<FormularioRegistro />);
    await escribir(/^nombre/i, 'Ana');
    await escribir(/^apellido/i, 'Perez');
    await escribir(/^correo/i, 'Ana@Correo.com');
    await escribir(/^contrasena \*/i, 'Clave1234');
    await escribir(/^confirmar contrasena/i, 'Clave1234');
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }));
    await waitFor(() => expect(screen.getByText('Pantalla de ingreso')).toBeInTheDocument());
    expect(api.autenticacion.registrar).toHaveBeenCalledWith({
      nombre: 'Ana', apellido: 'Perez', correo: 'ana@correo.com', contrasena: 'Clave1234', telefono: undefined,
    });
  });

  it('muestra los errores por campo que devuelve la API', async () => {
    const fallo = Object.assign(new Error('Datos invalidos'), { errores: { correo: 'Ese correo ya esta registrado.' } });
    api.autenticacion.registrar.mockRejectedValue(fallo);
    enRuta(<FormularioRegistro />);
    await escribir(/^nombre/i, 'Ana');
    await escribir(/^apellido/i, 'Perez');
    await escribir(/^correo/i, 'ana@correo.com');
    await escribir(/^contrasena \*/i, 'Clave1234');
    await escribir(/^confirmar contrasena/i, 'Clave1234');
    await userEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }));
    expect(await screen.findByText('Ese correo ya esta registrado.')).toBeInTheDocument();
    expect(screen.getByText('Datos invalidos')).toBeInTheDocument();
  });
});

describe('FormularioRecuperacion (RNF08)', () => {
  it('pide un correo valido antes de solicitar el codigo', async () => {
    enRuta(<FormularioRecuperacion />);
    await escribir(/correo electronico/i, 'mal');
    await userEvent.click(screen.getByRole('button', { name: 'Enviar codigo' }));
    expect(screen.getByText('El correo no tiene un formato valido.')).toBeInTheDocument();
    expect(api.autenticacion.recuperar).not.toHaveBeenCalled();
  });

  it('pasa al segundo paso, valida el codigo y restablece la contrasena', async () => {
    api.autenticacion.recuperar.mockResolvedValue({});
    api.autenticacion.restablecer.mockResolvedValue({});
    enRuta(<FormularioRecuperacion />);
    await escribir(/correo electronico/i, 'cliente@demo.com');
    await userEvent.click(screen.getByRole('button', { name: 'Enviar codigo' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Restablecer contrasena' }));
    expect(screen.getByText('El codigo tiene 6 digitos.')).toBeInTheDocument();
    expect(screen.getByText('Minimo 8 caracteres, con letras y numeros.')).toBeInTheDocument();

    await escribir(/codigo de 6 digitos/i, '12ab34');
    expect(screen.getByLabelText(/codigo de 6 digitos/i)).toHaveValue('1234');
    await userEvent.type(screen.getByLabelText(/codigo de 6 digitos/i), '56');
    await escribir(/contrasena nueva/i, 'Nueva1234');
    await userEvent.click(screen.getByRole('button', { name: 'Restablecer contrasena' }));
    await waitFor(() => expect(screen.getByText('Pantalla de ingreso')).toBeInTheDocument());
    expect(api.autenticacion.restablecer).toHaveBeenCalledWith({ correo: 'cliente@demo.com', codigo: '123456', contrasena: 'Nueva1234' });
  });

  it('permite volver al primer paso', async () => {
    api.autenticacion.recuperar.mockResolvedValue({});
    enRuta(<FormularioRecuperacion />);
    await escribir(/correo electronico/i, 'cliente@demo.com');
    await userEvent.click(screen.getByRole('button', { name: 'Enviar codigo' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Volver' }));
    expect(screen.getByRole('button', { name: 'Enviar codigo' })).toBeInTheDocument();
  });

  it('muestra el error de la API al solicitar el codigo', async () => {
    api.autenticacion.recuperar.mockRejectedValue(new Error('Servicio no disponible'));
    enRuta(<FormularioRecuperacion />);
    await escribir(/correo electronico/i, 'cliente@demo.com');
    await userEvent.click(screen.getByRole('button', { name: 'Enviar codigo' }));
    expect(await screen.findByText('Servicio no disponible')).toBeInTheDocument();
  });
});

describe('FormularioContrasena', () => {
  it('valida contrasena actual, nueva y confirmacion', async () => {
    enRuta(<FormularioContrasena />);
    await userEvent.click(screen.getByRole('button', { name: 'Cambiar contrasena' }));
    expect(screen.getByText('Escriba su contrasena actual.')).toBeInTheDocument();
    expect(screen.getByText('Minimo 8 caracteres, con letras y numeros.')).toBeInTheDocument();
    expect(api.autenticacion.cambiarContrasena).not.toHaveBeenCalled();
  });

  it('cambia la contrasena, avisa y limpia el formulario', async () => {
    api.autenticacion.cambiarContrasena.mockResolvedValue({});
    enRuta(<FormularioContrasena />);
    await escribir(/^contrasena actual/i, 'Demo1234');
    await escribir(/^contrasena nueva/i, 'Nueva1234');
    await escribir(/^confirmar contrasena nueva/i, 'Nueva1234');
    await userEvent.click(screen.getByRole('button', { name: 'Cambiar contrasena' }));
    await waitFor(() => expect(avisar).toHaveBeenCalledWith('Contrasena actualizada.', 'exito'));
    expect(api.autenticacion.cambiarContrasena).toHaveBeenCalledWith({ contrasenaActual: 'Demo1234', contrasenaNueva: 'Nueva1234' });
    expect(screen.getByLabelText(/^contrasena actual/i)).toHaveValue('');
  });

  it('muestra el error cuando la API rechaza el cambio', async () => {
    api.autenticacion.cambiarContrasena.mockRejectedValue(new Error('La contrasena actual no es correcta'));
    enRuta(<FormularioContrasena />);
    await escribir(/^contrasena actual/i, 'incorrecta1');
    await escribir(/^contrasena nueva/i, 'Nueva1234');
    await escribir(/^confirmar contrasena nueva/i, 'Nueva1234');
    await userEvent.click(screen.getByRole('button', { name: 'Cambiar contrasena' }));
    expect(await screen.findByText('La contrasena actual no es correcta')).toBeInTheDocument();
  });
});

describe('FormularioPerfil', () => {
  beforeEach(() => {
    sesion.usuario = { nombre: 'Carlos', apellido: 'Rojas', telefono: '3001234567', correo: 'cliente@demo.com' };
  });

  it('muestra los datos del usuario y deja el correo sin editar', () => {
    enRuta(<FormularioPerfil />);
    expect(screen.getByLabelText(/^nombre/i)).toHaveValue('Carlos');
    expect(screen.getByLabelText(/^correo/i)).toBeDisabled();
  });

  it('valida los campos antes de guardar', async () => {
    enRuta(<FormularioPerfil />);
    await userEvent.clear(screen.getByLabelText(/^nombre/i));
    await userEvent.clear(screen.getByLabelText(/^telefono/i));
    await userEvent.type(screen.getByLabelText(/^telefono/i), '12');
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));
    expect(screen.getByText('Escriba su nombre.')).toBeInTheDocument();
    expect(screen.getByText('El telefono debe tener entre 7 y 10 digitos.')).toBeInTheDocument();
    expect(api.autenticacion.actualizarPerfil).not.toHaveBeenCalled();
  });

  it('guarda los cambios y actualiza la sesion', async () => {
    const actualizado = { nombre: 'Carla', apellido: 'Rojas', telefono: '3001234567' };
    api.autenticacion.actualizarPerfil.mockResolvedValue(actualizado);
    enRuta(<FormularioPerfil />);
    await userEvent.clear(screen.getByLabelText(/^nombre/i));
    await userEvent.type(screen.getByLabelText(/^nombre/i), 'Carla');
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));
    await waitFor(() => expect(sesion.setUsuario).toHaveBeenCalledWith(actualizado));
    expect(avisar).toHaveBeenCalledWith('Perfil actualizado.', 'exito');
  });

  it('muestra el error de la API', async () => {
    api.autenticacion.actualizarPerfil.mockRejectedValue(new Error('No se pudo guardar'));
    enRuta(<FormularioPerfil />);
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));
    expect(await screen.findByText('No se pudo guardar')).toBeInTheDocument();
  });
});

describe('FormularioPago (RF04)', () => {
  const cita = { id: 12, nombreServicio: 'Corte clasico', nombreBarbero: 'Luis Gomez', precio: 25000 };

  it('muestra el resumen de la cita con el monto en pesos', () => {
    enRuta(<FormularioPago cita={cita} />);
    expect(screen.getByText('Corte clasico')).toBeInTheDocument();
    expect(screen.getByText(/25\.000/)).toBeInTheDocument();
  });

  it('registra el pago en efectivo y avisa que termino', async () => {
    api.pagos.registrar.mockResolvedValue({});
    const alTerminar = vi.fn();
    enRuta(<FormularioPago cita={cita} alTerminar={alTerminar} />);
    await userEvent.click(screen.getByRole('button', { name: 'Registrar pago' }));
    await waitFor(() => expect(alTerminar).toHaveBeenCalledTimes(1));
    expect(api.pagos.registrar).toHaveBeenCalledWith(12, 'efectivo', null);
    expect(avisar).toHaveBeenCalledWith('Pago registrado. El administrador lo verificara.', 'exito');
  });

  it('muestra el error de la API cuando no se puede registrar', async () => {
    api.pagos.registrar.mockRejectedValue(new Error('La cita ya tiene un pago'));
    enRuta(<FormularioPago cita={cita} />);
    await userEvent.click(screen.getByRole('button', { name: 'Registrar pago' }));
    expect(await screen.findByText('La cita ya tiene un pago')).toBeInTheDocument();
  });
});

describe('FormularioReserva (RF03, RF10)', () => {
  const servicios = [{ id: 1, nombre: 'Corte clasico', precio: 25000, duracionMin: 30 }];
  const barberos = [{ id: 2, nombreCompleto: 'Luis Gomez' }];
  const cita = { id: 9, idServicio: 1, idBarbero: 2, fecha: '2027-03-08', notas: '' };

  beforeEach(() => {
    api.servicios.listar.mockResolvedValue(servicios);
    api.usuarios.barberos.mockResolvedValue(barberos);
  });

  it('exige elegir servicio, barbero, fecha y hora antes de reservar', async () => {
    api.citas.disponibilidad.mockResolvedValue({ horas: [], atiende: true });
    enRuta(<FormularioReserva />);
    await userEvent.click(await screen.findByRole('button', { name: 'Confirmar reserva' }));
    expect(screen.getByText('Elija servicio, barbero, fecha y hora.')).toBeInTheDocument();
    expect(api.citas.crear).not.toHaveBeenCalled();
    expect(screen.getByText('Elija servicio, barbero y fecha para ver las horas.')).toBeInTheDocument();
  });

  it('muestra el error si no se puede cargar el catalogo', async () => {
    api.servicios.listar.mockRejectedValue(new Error('Sin conexion con el servidor'));
    enRuta(<FormularioReserva />);
    expect(await screen.findByText('Sin conexion con el servidor')).toBeInTheDocument();
  });

  it('al reprogramar ofrece las horas libres y guarda la nueva fecha', async () => {
    api.citas.disponibilidad.mockResolvedValue({ horas: ['09:00', '10:30'], atiende: true });
    api.citas.reprogramar.mockResolvedValue({});
    const alTerminar = vi.fn();
    enRuta(<FormularioReserva cita={cita} alTerminar={alTerminar} />);
    await userEvent.click(await screen.findByRole('button', { name: '10:30' }));
    expect(screen.getByText('Total a pagar')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Guardar nueva fecha' }));
    await waitFor(() => expect(alTerminar).toHaveBeenCalledTimes(1));
    expect(api.citas.disponibilidad).toHaveBeenCalledWith('2', '2027-03-08', '1');
    expect(api.citas.reprogramar).toHaveBeenCalledWith(9, { fechaHora: '2027-03-08T10:30', idBarbero: 2, idServicio: 1 });
    expect(avisar).toHaveBeenCalledWith('Cita reprogramada correctamente.', 'exito');
  });

  it('avisa cuando el barbero no atiende ese dia', async () => {
    api.citas.disponibilidad.mockResolvedValue({ horas: [], atiende: false });
    enRuta(<FormularioReserva cita={cita} />);
    expect(await screen.findByText('El barbero no atiende ese dia. Elija otra fecha.')).toBeInTheDocument();
  });

  it('avisa cuando no quedan horas libres', async () => {
    api.citas.disponibilidad.mockResolvedValue({ horas: [], atiende: true });
    enRuta(<FormularioReserva cita={cita} />);
    expect(await screen.findByText(/No quedan horas libres/)).toBeInTheDocument();
  });

  it('muestra el error de la API si la hora ya fue tomada', async () => {
    api.citas.disponibilidad.mockResolvedValue({ horas: ['09:00'], atiende: true });
    api.citas.reprogramar.mockRejectedValue(new Error('Esa hora ya fue reservada'));
    enRuta(<FormularioReserva cita={cita} />);
    await userEvent.click(await screen.findByRole('button', { name: '09:00' }));
    await userEvent.click(screen.getByRole('button', { name: 'Guardar nueva fecha' }));
    expect(await screen.findByText('Esa hora ya fue reservada')).toBeInTheDocument();
  });
});
