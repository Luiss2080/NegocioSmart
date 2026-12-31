import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import VentanaChat from './VentanaChat.jsx';
import CabeceraMovil from '../CabeceraMovil.jsx';

Element.prototype.scrollIntoView = vi.fn();

describe('chat y cajón móvil', () => {
  it('Escape cierra el chat', () => {
    const cerrar = vi.fn();
    render(<VentanaChat onCerrar={cerrar} />);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(cerrar).toHaveBeenCalled();
  });
  it('el cajón despliega y pliega un grupo', () => {
    render(<MemoryRouter><CabeceraMovil abierto onCerrar={() => {}} /></MemoryRouter>);
    const g = screen.getByRole('button', { name: /^Producto/ });
    expect(g).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(g);
    expect(g).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Caja ágil')).toBeInTheDocument();
    fireEvent.click(g);
    expect(g).toHaveAttribute('aria-expanded', 'false');
  });
});
