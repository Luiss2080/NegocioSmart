import { bs } from '../../lib/formato.js';
import { CeldaIdentidad, Pildora } from '../ui/Tabla.jsx';
import { borrarActivo, estadoActivo, orden, pct, PESTANAS_ACTIVO } from './comun.js';

const NIVEL = { agotado: ['ticket', 'CircleX', 'Agotado'], bajo: ['etiqueta', 'AlertTriangle', 'Stock bajo'], normal: ['menta', 'CircleCheck', 'Stock normal'] };

export default {
  id: 'productos', modulo: 'productos', ruta: '/productos', rutaDetalle: '/productos', grupo: 'Inventario', icono: 'Package',
  antetitulo: 'Inventario · catálogo', titulo: 'Productos', resalte: 'de la tienda', singular: 'producto',
  texto: 'Precios, costos y stock de todo lo que vendes, con alerta antes de que se acabe.',
  pestanas: PESTANAS_ACTIVO,
  ordenes: [orden('nombre', 'Nombre', 'A → Z', 'Z → A'), orden('precio', 'Precio', 'Menor a mayor', 'Mayor a menor'), orden('stock', 'Stock', 'Menor a mayor', 'Mayor a menor'), orden('margen', 'Ganancia por unidad', 'Menor a mayor', 'Mayor a menor')],
  filtros: [
    { param: 'categoria_id', etiqueta: 'Categoría', icono: 'Layers', opcionesDe: { ruta: '/categorias' } },
    { param: 'nivel', etiqueta: 'Nivel de stock', icono: 'Boxes', opciones: [{ valor: 'normal', texto: 'Stock normal' }, { valor: 'bajo', texto: 'Stock bajo' }, { valor: 'agotado', texto: 'Agotado' }] },
  ],
  cifras: (r) => [
    { titulo: 'Productos activos', valor: r.n, icono: 'Package', detalle: 'en el catálogo', tono: 'ticket' },
    { titulo: 'Valor del inventario', valor: bs(r.valor), icono: 'Coins', detalle: 'a precio de costo', tono: 'menta' },
    { titulo: 'Por reponer', valor: r.criticos, icono: 'AlertTriangle', detalle: `${r.agotados} agotados`, tono: 'etiqueta', pct: pct(r.criticos, r.n) },
    { titulo: 'Margen promedio', valor: `${r.margen}%`, icono: 'TrendingUp', detalle: 'sobre el precio', tono: 'tinta', pct: Math.round(r.margen) },
  ],
  columnas: [
    { clave: 'nombre', titulo: 'Producto', icono: 'Package', render: (f) => <CeldaIdentidad icono="Package" titulo={f.nombre} subtitulo={f.codigo} /> },
    { clave: 'categoria', titulo: 'Categoría', icono: 'Layers' },
    { clave: 'precio_venta', titulo: 'Precio', icono: 'Tag', render: (f) => <b className="whitespace-nowrap">{bs(f.precio_venta)}</b>, csv: (f) => f.precio_venta },
    { clave: 'stock_actual', titulo: 'Stock', icono: 'Boxes', render: (f) => <span className="inline-flex flex-col items-center gap-1"><b>{f.stock_actual} {f.unidad_medida}</b><Pildora tono={NIVEL[f.nivel][0]} icono={NIVEL[f.nivel][1]}>{NIVEL[f.nivel][2]}</Pildora></span>, csv: (f) => f.stock_actual },
    { clave: 'margen', titulo: 'Ganancia', icono: 'TrendingUp', render: (f) => <span className="whitespace-nowrap font-bold text-menta-osc">{bs(f.margen)}</span>, csv: (f) => f.margen },
  ],
  campos: [
    { clave: 'codigo', etiqueta: 'Código', icono: 'Barcode', requerido: true, ayuda: 'ARR-001' },
    { clave: 'nombre', etiqueta: 'Nombre', icono: 'Package', requerido: true },
    { clave: 'categoria_id', etiqueta: 'Categoría', icono: 'Layers', tipo: 'select', opcionesDe: '/categorias', numero: true },
    { clave: 'unidad_medida', etiqueta: 'Unidad', icono: 'Scale', porDefecto: 'pza', ayuda: 'pza, kg, litro' },
    { clave: 'precio_compra', etiqueta: 'Costo (Bs)', icono: 'Coins', tipo: 'number', paso: '0.1', min: 0, porDefecto: 0 },
    { clave: 'precio_venta', etiqueta: 'Precio de venta (Bs)', icono: 'Tag', tipo: 'number', paso: '0.1', min: 0, requerido: true },
    { clave: 'stock_actual', etiqueta: 'Stock actual', icono: 'Boxes', tipo: 'number', min: 0, porDefecto: 0 },
    { clave: 'stock_minimo', etiqueta: 'Aviso de stock mínimo', icono: 'Bell', tipo: 'number', min: 0, porDefecto: 5 },
    { clave: 'descripcion', etiqueta: 'Descripción', icono: 'ClipboardList', ancho: 'completo' },
  ],
  guia: [{ icono: 'Info', etiqueta: 'Consejo', valor: 'Costo y precio en Bs' }, { icono: 'Bell', etiqueta: 'Alerta', valor: 'Aviso al llegar al mínimo' }],
  ver: (f) => ({
    tono: f.nivel === 'agotado' ? 'ticket' : f.nivel === 'bajo' ? 'etiqueta' : 'menta', icono: 'Package', titulo: f.nombre, subtitulo: f.categoria,
    panel: [{ icono: 'Tag', etiqueta: 'Precio de venta', valor: bs(f.precio_venta) }, { icono: 'Boxes', etiqueta: 'Stock', valor: `${f.stock_actual} ${f.unidad_medida}` }, { icono: 'TrendingUp', etiqueta: 'Ganancia por unidad', valor: bs(f.margen) }],
    detalle: [
      { icono: 'Barcode', etiqueta: 'Código', valor: f.codigo }, { icono: 'Coins', etiqueta: 'Costo', valor: bs(f.precio_compra) },
      { icono: 'Bell', etiqueta: 'Aviso de stock mínimo', valor: `${f.stock_minimo} ${f.unidad_medida}` }, { icono: 'CircleCheck', etiqueta: 'Estado', valor: estadoActivo(f) },
      { icono: 'ClipboardList', etiqueta: 'Descripción', valor: f.descripcion || 'Sin descripción', ancho: 'completo' },
    ],
  }),
  borrar: borrarActivo('producto'),
};
