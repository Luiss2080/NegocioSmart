import { render, screen } from '@testing-library/react';
import Tabla, { EstadoVacio } from './Tabla.jsx';

const columnas = [{ clave: 'nombre', titulo: 'Producto', icono: 'Package' }];

describe('Tabla', () => {
  it('muestra Ver, Editar y Borrar por fila y nunca N/A', () => {
    const acciones = ['ver', 'editar', 'borrar'].map((id) => ({ id, etiqueta: id[0].toUpperCase() + id.slice(1), icono: 'Eye', alHacer: () => {} }));
    render(<Tabla columnas={columnas} filas={[{ id: 1, nombre: 'Leche', otro: null }]} acciones={acciones} vacio={null} />);
    expect(screen.getByText('Leche')).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(3);
    expect(document.body.textContent).not.toMatch(/N\/A/);
  });
  it('sin filas muestra el estado vacío con acción', () => {
    render(<Tabla columnas={columnas} filas={[]} acciones={[]} vacio={<EstadoVacio titulo="Nada aquí" texto="Crea uno" accion="Nuevo" onAccion={() => {}} />} />);
    expect(screen.getByText('Nada aquí')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Nuevo' })).toBeInTheDocument();
  });
});
