/**
 * Pruebas unitarias del modulo lib/formato.js
 * Modulo: utilidades de presentacion (moneda, fechas e iniciales).
 */
import { describe, expect, it } from 'vitest';
import { formatoFecha, formatoFechaHora, formatoPesos, hoyTexto, iniciales } from '../lib/formato';

describe('formatoPesos', () => {
  it('da formato de pesos colombianos sin decimales', () => {
    expect(formatoPesos(25000).replace(/ /g, ' ')).toMatch(/25\.000/);
  });

  it('acepta el monto como texto, tal como lo envia la API', () => {
    expect(formatoPesos('40000')).toMatch(/40\.000/);
  });

  it('devuelve cero cuando el valor es nulo o no numerico', () => {
    expect(formatoPesos(null)).toMatch(/0/);
    expect(formatoPesos('abc')).toMatch(/0/);
  });
});

describe('formatoFechaHora', () => {
  it('convierte la fecha de MySQL en texto legible con hora', () => {
    const texto = formatoFechaHora('2027-01-15 10:30:00');
    expect(texto).toContain('2027');
    expect(texto).toContain('10:30');
  });

  it('acepta tambien el formato con T que usa el formulario de reserva', () => {
    expect(formatoFechaHora('2027-01-15T10:30')).toContain('2027');
  });

  it('devuelve un guion cuando la fecha es nula o invalida', () => {
    expect(formatoFechaHora(null)).toBe('-');
    expect(formatoFechaHora('no-es-fecha')).toBe('-');
  });
});

describe('formatoFecha', () => {
  it('muestra la fecha sin la hora', () => {
    const texto = formatoFecha('2027-01-15 10:30:00');
    expect(texto).toContain('2027');
    expect(texto).not.toContain(':');
  });
});

describe('hoyTexto', () => {
  it('entrega la fecha de hoy en formato AAAA-MM-DD', () => {
    expect(hoyTexto()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe('iniciales', () => {
  it('toma la inicial del nombre y del apellido', () => {
    expect(iniciales('Juan Cliente')).toBe('JC');
  });

  it('usa solo las dos primeras palabras', () => {
    expect(iniciales('Andres Felipe Cardenas Arroyo')).toBe('AF');
  });

  it('no falla con cadena vacia', () => {
    expect(iniciales('')).toBe('');
  });
});
