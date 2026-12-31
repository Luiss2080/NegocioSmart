import { etiqueta, fechaHora } from '../../lib/formato.js';
import { CeldaIdentidad, Pildora } from '../ui/Tabla.jsx';
import { orden } from './comun.js';

export default {
  id: 'actividad', modulo: 'ajustes', ruta: '/actividad', grupo: 'Administración', icono: 'Activity', editable: false,
  antetitulo: 'Administración · bitácora', titulo: 'Actividad', resalte: 'del sistema', singular: 'registro',
  texto: 'Quién hizo qué y cuándo: ventas, anulaciones, cambios y accesos.',
  pestanas: [{ id: 'todos', etiqueta: 'Todo', icono: 'Layers' }, { id: 'venta', etiqueta: 'Ventas', icono: 'ReceiptText' }, { id: 'anular', etiqueta: 'Anulaciones', icono: 'CircleX' }, { id: 'ingreso', etiqueta: 'Ingresos', icono: 'Lock' }],
  filtros: [],
  ordenes: [orden('fecha', 'Fecha', 'Más antigua', 'Más reciente', 'desc')],
  cifras: (r) => [
    { titulo: 'Registros', valor: r.n, icono: 'Activity', detalle: 'en la bitácora', tono: 'ticket' },
    { titulo: 'Ventas', valor: r.ventas, icono: 'ReceiptText', detalle: 'cobradas desde el panel', tono: 'menta' },
    { titulo: 'Anulaciones', valor: r.anulaciones, icono: 'CircleX', detalle: 'revisadas', tono: 'etiqueta' },
    { titulo: 'Personas', valor: r.personas, icono: 'Users', detalle: 'con actividad', tono: 'tinta' },
  ],
  columnas: [
    { clave: 'usuario', titulo: 'Quién', icono: 'User', render: (f) => <CeldaIdentidad icono="User" tono="tinta" titulo={f.usuario || 'Sistema'} /> },
    { clave: 'accion', titulo: 'Acción', icono: 'Activity', render: (f) => <Pildora tono="etiqueta">{etiqueta(f.accion)}</Pildora>, csv: (f) => etiqueta(f.accion) },
    { clave: 'entidad', titulo: 'Sobre', icono: 'Tag', render: (f) => f.entidad || 'General' },
    { clave: 'detalle', titulo: 'Detalle', icono: 'ClipboardList', render: (f) => <span className="inline-block max-w-[16rem] truncate">{f.detalle || 'Sin detalle'}</span> },
    { clave: 'fecha', titulo: 'Cuándo', icono: 'Clock', render: (f) => <span className="whitespace-nowrap">{fechaHora(f.fecha)}</span> },
  ],
  ver: (f) => ({
    tono: 'tinta', icono: 'Activity', titulo: etiqueta(f.accion), subtitulo: fechaHora(f.fecha),
    panel: [{ icono: 'User', etiqueta: 'Quién', valor: f.usuario || 'Sistema' }],
    detalle: [{ icono: 'Tag', etiqueta: 'Sobre', valor: f.entidad || 'General' }, { icono: 'ClipboardList', etiqueta: 'Detalle', valor: f.detalle || 'Sin detalle', ancho: 'completo' }],
  }),
};
