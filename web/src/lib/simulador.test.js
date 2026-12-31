import { billeteSugerido, cambio, desglosarCambio, gananciaMensual, totalCarrito } from './simulador.js';

describe('simulador de caja', () => {
  it('suma el carrito sin residuos binarios', () => {
    expect(totalCarrito([{ precio: 0.1, cantidad: 1 }, { precio: 0.2, cantidad: 1 }])).toBe(0.3);
  });
  it('sugiere el billete más chico que alcanza', () => {
    expect(billeteSugerido(37.5)).toBe(50);
    expect(billeteSugerido(250)).toBeNull();
  });
  it('calcula y desglosa el cambio', () => {
    expect(cambio(50, 37.5)).toBe(12.5);
    expect(desglosarCambio(12.5)).toEqual([{ den: 10, n: 1 }, { den: 2, n: 1 }, { den: 0.5, n: 1 }]);
  });
  it('estima la ganancia mensual', () => {
    const r = gananciaMensual({ ventaDiaria: 1000, margen: 20, diasAbierto: 30, mermaPct: 5 });
    expect(r).toEqual({ ventas: 30000, ganancia: 6000, recuperado: 900 });
  });
});
