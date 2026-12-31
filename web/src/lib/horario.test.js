import { atendiendoAhora } from './horario.js';

describe('horario de atención (Bolivia)', () => {
  it('atiende un martes a las 10:00 de Bolivia', () => {
    expect(atendiendoAhora(new Date('2026-12-29T14:00:00Z'))).toBe(true);
  });
  it('no atiende un domingo', () => {
    expect(atendiendoAhora(new Date('2026-12-27T15:00:00Z'))).toBe(false);
  });
  it('no atiende de noche ni antes de abrir', () => {
    expect(atendiendoAhora(new Date('2026-12-29T01:00:00Z'))).toBe(false);
    expect(atendiendoAhora(new Date('2026-12-29T11:00:00Z'))).toBe(false);
  });
  it('usa la hora de Bolivia y no la UTC', () => {
    expect(atendiendoAhora(new Date('2026-12-29T23:30:00Z'))).toBe(true);
    expect(atendiendoAhora(new Date('2026-12-30T00:00:00Z'))).toBe(false);
  });
});
