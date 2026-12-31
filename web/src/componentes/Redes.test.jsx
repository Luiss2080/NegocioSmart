import { render, screen } from '@testing-library/react';
import Redes, { REDES } from './Redes.jsx';

describe('Redes', () => {
  it('incluye las cinco redes con iconos reales y rótulo de ejemplo', () => {
    render(<Redes />);
    expect(REDES.map((r) => r.nombre)).toEqual(['TikTok', 'WhatsApp', 'Instagram', 'Facebook', 'X']);
    for (const n of REDES.map((r) => r.nombre)) {
      expect(screen.getByLabelText(`${n} (perfil de ejemplo)`)).toBeInTheDocument();
    }
    expect(document.querySelectorAll('svg path').length).toBe(5);
  });
});
