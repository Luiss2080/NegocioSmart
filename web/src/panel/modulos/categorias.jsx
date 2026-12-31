import { CeldaIdentidad, Pildora } from '../ui/Tabla.jsx';
import { borrarActivo, estadoActivo, orden, pct, PESTANAS_ACTIVO } from './comun.js';

export default {
  id: 'categorias', modulo: 'categorias', ruta: '/categorias', grupo: 'Inventario', icono: 'Layers',
  antetitulo: 'Inventario · orden', titulo: 'Categorías', resalte: 'de productos', singular: 'categoría',
  texto: 'Agrupa tus productos como están en tus estantes: abarrotes, bebidas, lácteos.',
  pestanas: PESTANAS_ACTIVO, filtros: [],
  ordenes: [orden('nombre', 'Nombre', 'A → Z', 'Z → A'), orden('productos', 'Cantidad de productos', 'Menos a más', 'Más a menos')],
  cifras: (r) => [
    { titulo: 'Categorías', valor: r.n, icono: 'Layers', detalle: 'activas', tono: 'ticket' },
    { titulo: 'Productos clasificados', valor: r.productos, icono: 'Package', detalle: 'en todas', tono: 'menta' },
    { titulo: 'Categorías vacías', valor: r.vacias, icono: 'AlertTriangle', detalle: 'sin productos', tono: 'etiqueta', pct: pct(r.vacias, r.n) },
    { titulo: 'La más grande', valor: r.mayor, icono: 'TrendingUp', detalle: 'productos en una sola', tono: 'tinta', pct: pct(r.mayor, r.productos) },
  ],
  columnas: [
    { clave: 'nombre', titulo: 'Categoría', icono: 'Layers', render: (f) => <CeldaIdentidad icono="Layers" tono="etiqueta" titulo={f.nombre} /> },
    { clave: 'descripcion', titulo: 'Descripción', icono: 'ClipboardList', render: (f) => f.descripcion || 'Sin descripción' },
    { clave: 'productos', titulo: 'Productos', icono: 'Package', render: (f) => <Pildora tono={f.productos ? 'menta' : 'etiqueta'} icono="Package">{f.productos}</Pildora> },
    { clave: 'activo', titulo: 'Estado', icono: 'CircleCheck', render: (f) => <Pildora tono={f.activo ? 'menta' : 'ticket'}>{estadoActivo(f)}</Pildora>, csv: estadoActivo },
  ],
  campos: [
    { clave: 'nombre', etiqueta: 'Nombre', icono: 'Layers', requerido: true, ancho: 'completo' },
    { clave: 'descripcion', etiqueta: 'Descripción', icono: 'ClipboardList', ancho: 'completo' },
  ],
  guia: [{ icono: 'Info', etiqueta: 'Consejo', valor: 'Usa nombres cortos' }],
  ver: (f) => ({
    tono: 'etiqueta', icono: 'Layers', titulo: f.nombre, subtitulo: 'Categoría de productos',
    panel: [{ icono: 'Package', etiqueta: 'Productos activos', valor: String(f.productos) }, { icono: 'CircleCheck', etiqueta: 'Estado', valor: estadoActivo(f) }],
    detalle: [{ icono: 'ClipboardList', etiqueta: 'Descripción', valor: f.descripcion || 'Sin descripción', ancho: 'completo' }],
  }),
  borrar: borrarActivo('categoría'),
};
