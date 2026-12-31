import { describe, expect, it } from 'vitest';
import { citaUrl, formatDate, formatWeekday, whatsappNumber, whatsappUrl } from '../src/lib/format';

describe('fechas', () => {
  it('formatea en castellano', () => {
    expect(formatDate('2027-01-23')).toBe('23 de enero de 2027');
    expect(formatWeekday('2027-01-23')).toBe('sábado, 23 de enero');
  });

  it('devuelve vacío con fechas no válidas', () => {
    expect(formatDate(undefined)).toBe('');
    expect(formatDate('no-es-fecha')).toBe('');
  });
});

describe('WhatsApp', () => {
  it('añade el prefijo de España a números de 9 cifras', () => {
    expect(whatsappNumber('633 09 03 03')).toBe('34633090303');
    expect(whatsappNumber('+34 633 09 03 03')).toBe('34633090303');
  });

  it('codifica el mensaje', () => {
    expect(whatsappUrl('633090303', 'Hola, ¿qué tal?')).toBe('https://wa.me/34633090303?text=Hola%2C%20%C2%BFqu%C3%A9%20tal%3F');
    expect(whatsappUrl(undefined)).toBeUndefined();
  });
});

describe('citaUrl', () => {
  it('usa la página de reserva del panel si existe', () => {
    expect(citaUrl({ whatsapp: '633 09 03 03', reserva: 'https://example.com/cita' })).toBe('https://example.com/cita');
    expect(citaUrl({ reserva: ' https://example.com/cita ' }, 'Hola')).toBe('https://example.com/cita');
  });

  it('si no hay página de reserva, abre WhatsApp', () => {
    expect(citaUrl({ whatsapp: '633090303' }, 'Hola')).toBe(whatsappUrl('633090303', 'Hola'));
    expect(citaUrl({ whatsapp: '633090303', reserva: '   ' })).toBe('https://wa.me/34633090303');
    expect(citaUrl({})).toBeUndefined();
  });
});
