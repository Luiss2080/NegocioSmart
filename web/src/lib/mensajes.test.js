import { enlaceWa, pedidoProveedor, recordatorioFiado } from './mensajes.js';

describe('mensajes de WhatsApp', () => {
  it('limpia el teléfono y codifica el texto', () => {
    expect(enlaceWa('+591 7000-0010', 'hola vecino')).toBe('https://wa.me/59170000010?text=hola%20vecino');
    expect(enlaceWa('', 'hola')).toBeNull();
  });
  it('arma el recordatorio y el pedido', () => {
    expect(recordatorioFiado('Rosa', 66.5)).toContain('Bs\u00A066,50');
    const texto = pedidoProveedor({ proveedor: 'El Trébol', items: [{ pedir: 12, nombre: 'Arroz', codigo: 'ARR-001' }] });
    expect(texto).toContain('• 12 × Arroz (ARR-001)');
  });
});
