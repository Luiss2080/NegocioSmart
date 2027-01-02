import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Buscador from './Buscador.jsx';

describe('buscador de la web', () => {
  it('se abre con Ctrl K, filtra sin tildes y cierra con Escape', () => {
    render(<MemoryRouter><Buscador /></MemoryRouter>);
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    fireEvent.change(screen.getByLabelText('Buscar'), { target: { value: 'agil' } });
    expect(screen.getByText('Caja ágil')).toBeInTheDocument();
    expect(screen.queryByText('Libreta de fiado')).toBeNull();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
