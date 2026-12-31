import { bs, fecha, hora, etiqueta } from './formato.js';

describe('formato', () => {
  it('muestra montos en Bs con miles y sin partirse', () => {
    expect(bs(1234.5)).toBe('Bs\u00A01.234,50');
    expect(bs(0)).toBe('Bs\u00A00,00');
    expect(bs(-5)).toBe('-Bs\u00A05,00');
  });
  it('formatea fechas y horas', () => {
    expect(fecha('2026-12-31T08:05:00')).toBe('31 dic 2026');
    expect(hora('2026-12-31T08:05:00')).toBe('08:05');
    expect(fecha(null)).toBe('Sin registro');
  });
  it('traduce códigos a etiquetas legibles', () => {
    expect(etiqueta('admin')).toBe('Dueño');
    expect(etiqueta('qr')).toBe('QR');
  });
});
