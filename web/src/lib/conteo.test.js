import { componer, partir } from './conteo.js';

const ida = (t) => componer(partir(t), partir(t).numero);

describe('conteo de cifras', () => {
  it('conserva el formato boliviano', () => {
    for (const t of ['Bs\u00A01.015,10', '16', '25.2%', '-Bs\u00A05,00', '12 u.']) expect(ida(t)).toBe(t);
  });
  it('deja quieto lo que no es número', () => {
    expect(partir('Bebidas')).toBeNull();
  });
});
