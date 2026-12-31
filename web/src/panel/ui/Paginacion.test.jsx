import { fireEvent, render, screen } from '@testing-library/react';
import Paginacion from './Paginacion.jsx';

describe('Paginacion', () => {
  it('muestra el rango y avanza de página', () => {
    const onPagina = vi.fn();
    render(<Paginacion pagina={2} porPagina={10} total={43} onPagina={onPagina} onPorPagina={() => {}} />);
    expect(screen.getByText('11-20')).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText('Página siguiente'));
    expect(onPagina).toHaveBeenCalledWith(3);
  });
  it('desactiva anterior en la primera página', () => {
    render(<Paginacion pagina={1} porPagina={10} total={5} onPagina={() => {}} onPorPagina={() => {}} />);
    expect(screen.getByLabelText('Página anterior')).toBeDisabled();
  });
});
