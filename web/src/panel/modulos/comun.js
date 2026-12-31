import { etiqueta } from '../../lib/formato.js';

export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
export const PESTANAS_ACTIVO = [
  { id: 'activos', etiqueta: 'Activos', icono: 'CircleCheck' },
  { id: 'inactivos', etiqueta: 'Inactivos', icono: 'CircleX' },
  { id: 'todos', etiqueta: 'Todos', icono: 'Layers' },
];
export const inicial = (t) => (t || '?').trim()[0]?.toUpperCase();
export const nombreCompleto = (f) => [f.nombre, f.apellidos].filter(Boolean).join(' ');
export const orden = (id, etiquetaTxt, asc, desc, dir) => ({ id, etiqueta: etiquetaTxt, asc, desc, dir });
export const estadoActivo = (f) => (f.activo ? 'Activo' : 'Inactivo');
export { etiqueta };

export const borrarActivo = (singular, nombreDe = (f) => f.nombre) => ({
  boton: 'Borrar', titulo: `Desactivar ${singular}`, accion: 'Desactivar', hecho: `${singular[0].toUpperCase()}${singular.slice(1)} desactivado`,
  mensaje: (f) => `¿Desactivar ${singular} «${nombreDe(f)}»?`,
  detalle: (f) => [{ icono: 'Tag', etiqueta: singular[0].toUpperCase() + singular.slice(1), valor: nombreDe(f) }, { icono: 'Info', etiqueta: 'Estado actual', valor: estadoActivo(f) }],
  mostrar: (f) => Boolean(f.activo),
});
