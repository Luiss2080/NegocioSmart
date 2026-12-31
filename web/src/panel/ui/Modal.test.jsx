import { fireEvent, render, screen } from '@testing-library/react';
import Modal from './Modal.jsx';

describe('Modal', () => {
  it('Escape cierra solo el modal de encima', () => {
    const abajo = vi.fn();
    const arriba = vi.fn();
    render(<><Modal onCerrar={abajo} etiqueta="Abajo"><p>uno</p></Modal><Modal onCerrar={arriba} etiqueta="Arriba"><p>dos</p></Modal></>);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(arriba).toHaveBeenCalledTimes(1);
    expect(abajo).not.toHaveBeenCalled();
  });
  it('muestra el contenido como diálogo accesible', () => {
    render(<Modal onCerrar={() => {}} etiqueta="Prueba"><p>hola</p></Modal>);
    expect(screen.getByRole('dialog', { name: 'Prueba' })).toBeInTheDocument();
  });
});
