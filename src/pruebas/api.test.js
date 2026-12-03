/**
 * Pruebas unitarias del modulo lib/api.js
 * Modulo: cliente HTTP que comunica el front-end con la API REST del SGB.
 * La funcion fetch se reemplaza por una simulacion para no depender del servidor.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ErrorApi, api, borrarToken, guardarToken, obtenerToken } from '../lib/api';

function respuesta(cuerpo, { ok = true, status = 200 } = {}) {
  return Promise.resolve({ ok, status, json: () => Promise.resolve(cuerpo) });
}

describe('manejo del token', () => {
  it('guarda, lee y borra el token de la sesion', () => {
    expect(obtenerToken()).toBeNull();
    guardarToken('abc123');
    expect(obtenerToken()).toBe('abc123');
    borrarToken();
    expect(obtenerToken()).toBeNull();
  });
});

describe('peticiones a la API', () => {
  beforeEach(() => {
    globalThis.fetch = vi.fn();
  });

  it('devuelve el contenido del campo datos de la respuesta', async () => {
    fetch.mockReturnValue(respuesta({ exito: true, datos: [{ id: 1, nombre: 'Corte Clasico' }] }));
    const servicios = await api.servicios.listar();
    expect(servicios).toEqual([{ id: 1, nombre: 'Corte Clasico' }]);
  });

  it('envia el token en el encabezado Authorization cuando hay sesion', async () => {
    guardarToken('token-de-prueba');
    fetch.mockReturnValue(respuesta({ exito: true, datos: [] }));
    await api.citas.listar();
    const [, opciones] = fetch.mock.calls[0];
    expect(opciones.headers.Authorization).toBe('Bearer token-de-prueba');
  });

  it('no envia Authorization cuando no hay sesion', async () => {
    fetch.mockReturnValue(respuesta({ exito: true, datos: [] }));
    await api.servicios.listar();
    const [, opciones] = fetch.mock.calls[0];
    expect(opciones.headers.Authorization).toBeUndefined();
  });

  it('arma la cadena de consulta de la disponibilidad', async () => {
    guardarToken('t');
    fetch.mockReturnValue(respuesta({ exito: true, datos: { horas: [], atiende: true } }));
    await api.citas.disponibilidad(2, '2027-02-10', 3);
    const [url] = fetch.mock.calls[0];
    expect(url).toContain('idBarbero=2');
    expect(url).toContain('fecha=2027-02-10');
    expect(url).toContain('idServicio=3');
  });

  it('envia el cuerpo en JSON al crear una cita', async () => {
    guardarToken('t');
    fetch.mockReturnValue(respuesta({ exito: true, datos: { id: 9 } }));
    await api.citas.crear({ idBarbero: 2, idServicio: 1, fechaHora: '2027-02-10T10:00' });
    const [, opciones] = fetch.mock.calls[0];
    expect(opciones.method).toBe('POST');
    expect(opciones.headers['Content-Type']).toBe('application/json');
    expect(JSON.parse(opciones.body).idBarbero).toBe(2);
  });

  it('extrae la lista cuando notificaciones responde un objeto', async () => {
    guardarToken('t');
    fetch.mockReturnValue(respuesta({
      exito: true,
      datos: { noLeidas: 1, notificaciones: [{ id: 1, mensaje: 'Cita registrada' }] },
    }));
    const lista = await api.notificaciones.listar();
    expect(Array.isArray(lista)).toBe(true);
    expect(lista).toHaveLength(1);
  });

  it('lanza ErrorApi con el mensaje que envia el servidor', async () => {
    fetch.mockReturnValue(respuesta({ exito: false, mensaje: 'Correo o contrasena incorrectos' }, { ok: false, status: 401 }));
    await expect(api.autenticacion.iniciarSesion('x@x.com', 'mala'))
      .rejects.toThrowError('Correo o contrasena incorrectos');
  });

  it('informa un error claro cuando el servidor no responde', async () => {
    fetch.mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(api.servicios.listar()).rejects.toBeInstanceOf(ErrorApi);
    await expect(api.servicios.listar()).rejects.toThrowError(/No se pudo conectar/);
  });
});
