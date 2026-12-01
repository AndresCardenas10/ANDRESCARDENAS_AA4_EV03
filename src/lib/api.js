/**
 * Modulo: lib/api.js
 * Proposito: unico punto de contacto con la API REST del SGB
 *            (evidencia GA7-220501096-AA5-EV04).
 *
 * Centralizar aqui el acceso HTTP evita repetir la URL base, el token y el
 * manejo de errores en cada componente: los componentes solo llaman funciones
 * con nombre de negocio, por ejemplo api.citas.listar().
 */

// En desarrollo Vite reenvia /api al backend (vite.config.js).
// En produccion se toma de la variable de entorno VITE_API_URL.
const URL_BASE = import.meta.env.VITE_API_URL || '/api';

const CLAVE_TOKEN = 'sgb_token';

/** Funcion que se ejecuta cuando la API responde 401 (sesion vencida). */
let alExpirarSesion = null;
export function configurarSesionExpirada(funcion) {
  alExpirarSesion = funcion;
}

export function obtenerToken() {
  return localStorage.getItem(CLAVE_TOKEN);
}

export function guardarToken(token) {
  localStorage.setItem(CLAVE_TOKEN, token);
}

export function borrarToken() {
  localStorage.removeItem(CLAVE_TOKEN);
}

/** Error con el mensaje que envia la API, para mostrarlo tal cual al usuario. */
export class ErrorApi extends Error {
  constructor(mensaje, estado, errores) {
    super(mensaje);
    this.name = 'ErrorApi';
    this.estado = estado;
    this.errores = errores || null;
  }
}

/**
 * Realiza una peticion a la API.
 * @param {string} ruta      Ruta relativa, por ejemplo '/citas'.
 * @param {object} opciones  metodo, cuerpo (JSON) o formData (multipart).
 */
async function peticion(ruta, { metodo = 'GET', cuerpo = null, formData = null } = {}) {
  const cabeceras = {};
  const token = obtenerToken();
  if (token) cabeceras.Authorization = `Bearer ${token}`;
  if (cuerpo) cabeceras['Content-Type'] = 'application/json';

  let respuesta;
  try {
    respuesta = await fetch(`${URL_BASE}${ruta}`, {
      method: metodo,
      headers: cabeceras,
      body: formData || (cuerpo ? JSON.stringify(cuerpo) : undefined),
    });
  } catch {
    throw new ErrorApi('No se pudo conectar con el servidor. Verifique que la API este encendida.', 0);
  }

  if (respuesta.status === 204) return null;

  let datos = null;
  try {
    datos = await respuesta.json();
  } catch {
    datos = null;
  }

  if (!respuesta.ok) {
    if (respuesta.status === 401 && alExpirarSesion) alExpirarSesion();
    throw new ErrorApi(datos?.mensaje || 'Ocurrio un error inesperado', respuesta.status, datos?.errores);
  }
  return datos?.datos !== undefined ? datos.datos : datos;
}

/** Arma una cadena de consulta (?a=1&b=2) omitiendo los valores vacios. */
function consulta(parametros = {}) {
  const limpios = Object.entries(parametros).filter(([, valor]) => valor !== undefined && valor !== null && valor !== '');
  return limpios.length ? `?${new URLSearchParams(limpios)}` : '';
}

export const api = {
  autenticacion: {
    registrar: (datos) => peticion('/auth/registro', { metodo: 'POST', cuerpo: datos }),
    iniciarSesion: (correo, contrasena) => peticion('/auth/login', { metodo: 'POST', cuerpo: { correo, contrasena } }),
    perfil: () => peticion('/auth/perfil'),
    actualizarPerfil: (datos) => peticion('/auth/perfil', { metodo: 'PUT', cuerpo: datos }),
    cambiarContrasena: (datos) => peticion('/auth/contrasena', { metodo: 'PUT', cuerpo: datos }),
    recuperar: (correo) => peticion('/auth/recuperar', { metodo: 'POST', cuerpo: { correo } }),
    restablecer: (datos) => peticion('/auth/restablecer', { metodo: 'POST', cuerpo: datos }),
  },
  servicios: {
    listar: () => peticion('/servicios'),
  },
  usuarios: {
    barberos: () => peticion('/usuarios/barberos'),
  },
  citas: {
    listar: (filtros) => peticion(`/citas${consulta(filtros)}`),
    disponibilidad: (idBarbero, fecha, idServicio) =>
      peticion(`/citas/disponibilidad${consulta({ idBarbero, fecha, idServicio })}`),
    crear: (datos) => peticion('/citas', { metodo: 'POST', cuerpo: datos }),
    reprogramar: (id, datos) => peticion(`/citas/${id}`, { metodo: 'PUT', cuerpo: datos }),
    cambiarEstado: (id, estado) => peticion(`/citas/${id}/estado`, { metodo: 'PATCH', cuerpo: { estado } }),
  },
  pagos: {
    listar: () => peticion('/pagos'),
    registrar: (idCita, metodoPago, comprobante) => {
      if (metodoPago === 'transferencia') {
        const formulario = new FormData();
        formulario.append('idCita', String(idCita));
        formulario.append('metodoPago', metodoPago);
        formulario.append('comprobante', comprobante);
        return peticion('/pagos', { metodo: 'POST', formData: formulario });
      }
      return peticion('/pagos', { metodo: 'POST', cuerpo: { idCita, metodoPago } });
    },
  },
  notificaciones: {
    // Este servicio responde { noLeidas, notificaciones: [...] } en lugar de un
    // arreglo simple, asi que aqui se extrae la lista para que los componentes
    // siempre reciban el mismo tipo de dato.
    listar: async () => {
      const datos = await peticion('/notificaciones');
      if (Array.isArray(datos)) return datos;
      return Array.isArray(datos?.notificaciones) ? datos.notificaciones : [];
    },
    marcarLeida: (id) => peticion(`/notificaciones/${id}/leida`, { metodo: 'PATCH' }),
    marcarTodas: () => peticion('/notificaciones/leidas', { metodo: 'PATCH' }),
  },
};
