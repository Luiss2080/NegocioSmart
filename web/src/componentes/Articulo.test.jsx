import { formaDe } from './Articulo.jsx';

describe('artículos dibujados', () => {
  it('reconoce el tipo por el nombre', () => {
    expect(formaDe('Leche entera 1 litro')).toBe('carton');
    expect(formaDe('Maple de huevos x 30')).toBe('huevos');
    expect(formaDe('Pan de batalla (unidad)')).toBe('pan');
    expect(formaDe('Cerveza pacueña 620 ml')).toBe('botella');
    expect(formaDe('Arroz grano de oro')).toBe('bolsa');
  });
});
