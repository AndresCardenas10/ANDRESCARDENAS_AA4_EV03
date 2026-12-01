/**
 * Modulo: lib/formato.js
 * Proposito: dar formato colombiano a montos y fechas en un solo lugar,
 *            para que todas las pantallas muestren los datos igual.
 */

export function formatoPesos(valor) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency', currency: 'COP', maximumFractionDigits: 0,
  }).format(Number(valor) || 0);
}

/** '2026-12-05 10:00:00' o '2026-12-05T10:00' -> '5 de diciembre de 2026, 10:00' */
export function formatoFechaHora(valor) {
  const fecha = aFecha(valor);
  if (!fecha) return '-';
  return new Intl.DateTimeFormat('es-CO', {
    day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(fecha);
}

export function formatoFecha(valor) {
  const fecha = aFecha(valor);
  if (!fecha) return '-';
  return new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric' }).format(fecha);
}

/** Convierte el texto de fecha que entrega la API en un objeto Date. */
function aFecha(valor) {
  if (!valor) return null;
  const texto = String(valor).replace(' ', 'T');
  const fecha = new Date(texto);
  return Number.isNaN(fecha.getTime()) ? null : fecha;
}

/** Fecha de hoy en formato AAAA-MM-DD, util como minimo de los campos de fecha. */
export function hoyTexto() {
  const ahora = new Date();
  const mes = String(ahora.getMonth() + 1).padStart(2, '0');
  const dia = String(ahora.getDate()).padStart(2, '0');
  return `${ahora.getFullYear()}-${mes}-${dia}`;
}

/** Iniciales para el avatar: 'Juan Perez' -> 'JP' */
export function iniciales(nombreCompleto = '') {
  return nombreCompleto.trim().split(/\s+/).slice(0, 2).map((p) => p[0] || '').join('').toUpperCase();
}
