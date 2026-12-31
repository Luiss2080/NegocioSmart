import { bs, etiqueta, fechaHora } from '../../lib/formato.js';
import { CeldaIdentidad, Pildora } from '../ui/Tabla.jsx';
import { orden } from './comun.js';

const TONO = { recibida: 'menta', anulada: 'ticket' };

export default {
  id: 'compras', modulo: 'compras', ruta: '/compras', rutaDetalle: '/compras', grupo: 'Inventario', icono: 'ClipboardList', editable: false,
  antetitulo: 'Inventario · abastecimiento', titulo: 'Compras', resalte: 'a proveedores', singular: 'compra',
  texto: 'Cada pedido recibido suma stock y actualiza el costo de tus productos.',
  fechas: true,
  pestanas: [{ id: 'todos', etiqueta: 'Todas', icono: 'Layers' }, { id: 'recibida', etiqueta: 'Recibidas', icono: 'CircleCheck' }, { id: 'anulada', etiqueta: 'Anuladas', icono: 'CircleX' }],
  filtros: [{ param: 'proveedor_id', etiqueta: 'Proveedor', icono: 'Truck', opcionesDe: { ruta: '/proveedores' } }],
  ordenes: [orden('fecha', 'Fecha', 'Más antigua', 'Más reciente', 'desc'), orden('total', 'Total', 'Menor a mayor', 'Mayor a menor'), orden('proveedor', 'Proveedor', 'A → Z', 'Z → A')],
  cifras: (r) => [
    { titulo: 'Pedidos', valor: r.n, icono: 'ClipboardList', detalle: 'registrados', tono: 'ticket' },
    { titulo: 'Monto recibido', valor: bs(r.total), icono: 'Coins', detalle: 'sin contar anuladas', tono: 'menta' },
    { titulo: 'Unidades', valor: r.unidades, icono: 'Boxes', detalle: 'ingresadas', tono: 'etiqueta' },
    { titulo: 'Anuladas', valor: r.anuladas, icono: 'CircleX', detalle: 'quitaron stock', tono: 'tinta' },
  ],
  columnas: [
    { clave: 'folio', titulo: 'Pedido', icono: 'ClipboardList', render: (f) => <CeldaIdentidad icono="ClipboardList" tono="menta" titulo={f.proveedor} subtitulo={`N.º ${f.folio.slice(-6)}`} />, csv: (f) => f.folio },
    { clave: 'fecha_compra', titulo: 'Fecha y hora', icono: 'CalendarDays', render: (f) => <span className="whitespace-nowrap">{fechaHora(f.fecha_compra)}</span> },
    { clave: 'unidades', titulo: 'Unidades', icono: 'Package' },
    { clave: 'total', titulo: 'Total', icono: 'Coins', render: (f) => <b className="whitespace-nowrap">{bs(f.total)}</b>, csv: (f) => f.total },
    { clave: 'estado', titulo: 'Estado', icono: 'CircleCheck', render: (f) => <Pildora tono={TONO[f.estado]}>{etiqueta(f.estado)}</Pildora>, csv: (f) => etiqueta(f.estado) },
  ],
  ver: (f) => ({
    tono: f.estado === 'anulada' ? 'ticket' : 'menta', icono: 'ClipboardList', titulo: f.proveedor, subtitulo: `Pedido N.º ${f.folio.slice(-6)}`,
    panel: [{ icono: 'Coins', etiqueta: 'Total', valor: bs(f.total) }, { icono: 'Package', etiqueta: 'Unidades', valor: String(f.unidades) }],
    detalle: [{ icono: 'CalendarDays', etiqueta: 'Recibida', valor: fechaHora(f.fecha_compra) }, { icono: 'CircleCheck', etiqueta: 'Estado', valor: etiqueta(f.estado) }, { icono: 'ClipboardList', etiqueta: 'Nota', valor: f.nota || 'Sin nota', ancho: 'completo' }],
  }),
  borrar: {
    boton: 'Anular', titulo: 'Anular compra', accion: 'Anular compra', hecho: 'Compra anulada y stock descontado', mostrar: (f) => f.estado === 'recibida',
    mensaje: (f) => `¿Anular el pedido a ${f.proveedor}?`,
    detalle: (f) => [{ icono: 'Coins', etiqueta: 'Total', valor: bs(f.total) }, { icono: 'Package', etiqueta: 'Stock a descontar', valor: `${f.unidades} unidades` }],
  },
};
