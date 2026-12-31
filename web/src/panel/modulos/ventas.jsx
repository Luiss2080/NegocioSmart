import { bs, etiqueta, fechaHora } from '../../lib/formato.js';
import { CeldaIdentidad, Pildora } from '../ui/Tabla.jsx';
import { orden, pct } from './comun.js';

const TONO = { completada: 'menta', anulada: 'ticket' };
const METODO = { efectivo: 'Banknote', qr: 'QrCode', tarjeta: 'CreditCard' };

export default {
  id: 'ventas', modulo: 'ventas', ruta: '/ventas', rutaDetalle: '/ventas', grupo: 'Ventas', icono: 'ReceiptText', editable: false,
  antetitulo: 'Ventas · historial', titulo: 'Ventas', resalte: 'del negocio', singular: 'venta',
  texto: 'Cada ticket que salió de tu caja. Si hubo error, anula y el stock vuelve solo.',
  fechas: true,
  pestanas: [{ id: 'todos', etiqueta: 'Todas', icono: 'Layers' }, { id: 'completada', etiqueta: 'Completadas', icono: 'CircleCheck' }, { id: 'anulada', etiqueta: 'Anuladas', icono: 'CircleX' }],
  filtros: [{ param: 'metodo_pago', etiqueta: 'Método de pago', icono: 'Wallet', opciones: [{ valor: 'efectivo', texto: 'Efectivo' }, { valor: 'qr', texto: 'QR' }, { valor: 'tarjeta', texto: 'Tarjeta' }] }],
  ordenes: [orden('fecha', 'Fecha', 'Más antigua', 'Más reciente', 'desc'), orden('total', 'Total', 'Menor a mayor', 'Mayor a menor'), orden('cliente', 'Cliente', 'A → Z', 'Z → A')],
  cifras: (r) => [
    { titulo: 'Tickets', valor: r.n, icono: 'ReceiptText', detalle: 'registrados', tono: 'ticket' },
    { titulo: 'Total vendido', valor: bs(r.total), icono: 'Coins', detalle: 'sin contar anuladas', tono: 'menta' },
    { titulo: 'Pagos con QR', valor: r.qr, icono: 'QrCode', detalle: 'de todos los tickets', tono: 'etiqueta', pct: pct(r.qr, r.n) },
    { titulo: 'Anuladas', valor: r.anuladas, icono: 'CircleX', detalle: 'devolvieron stock', tono: 'tinta', pct: pct(r.anuladas, r.n) },
  ],
  columnas: [
    { clave: 'folio', titulo: 'Ticket', icono: 'ReceiptText', render: (f) => <CeldaIdentidad icono="ReceiptText" titulo={`N.º ${f.folio.slice(-6)}`} subtitulo={f.cliente} />, csv: (f) => f.folio },
    { clave: 'fecha_venta', titulo: 'Fecha y hora', icono: 'CalendarDays', render: (f) => <span className="whitespace-nowrap">{fechaHora(f.fecha_venta)}</span> },
    { clave: 'unidades', titulo: 'Unidades', icono: 'Package' },
    { clave: 'metodo_pago', titulo: 'Pago', icono: 'Wallet', render: (f) => <Pildora tono="tinta" icono={METODO[f.metodo_pago]}>{etiqueta(f.metodo_pago)}</Pildora>, csv: (f) => etiqueta(f.metodo_pago) },
    { clave: 'total', titulo: 'Total', icono: 'Coins', render: (f) => <b className="whitespace-nowrap">{bs(f.total)}</b>, csv: (f) => f.total },
    { clave: 'estado', titulo: 'Estado', icono: 'CircleCheck', render: (f) => <Pildora tono={TONO[f.estado]}>{etiqueta(f.estado)}</Pildora>, csv: (f) => etiqueta(f.estado) },
  ],
  ver: (f) => ({
    tono: f.estado === 'anulada' ? 'ticket' : 'menta', icono: 'ReceiptText', titulo: `Ticket N.º ${f.folio.slice(-6)}`, subtitulo: fechaHora(f.fecha_venta),
    panel: [{ icono: 'Coins', etiqueta: 'Total', valor: bs(f.total) }, { icono: 'Package', etiqueta: 'Unidades', valor: String(f.unidades) }, { icono: METODO[f.metodo_pago], etiqueta: 'Pago', valor: etiqueta(f.metodo_pago) }],
    detalle: [{ icono: 'User', etiqueta: 'Cliente', valor: f.cliente }, { icono: 'CircleCheck', etiqueta: 'Estado', valor: etiqueta(f.estado) }, { icono: 'Percent', etiqueta: 'Descuento', valor: bs(f.descuento) }, { icono: 'Hash', etiqueta: 'Folio completo', valor: f.folio }],
  }),
  borrar: {
    boton: 'Anular', titulo: 'Anular venta', accion: 'Anular venta', hecho: 'Venta anulada y stock devuelto', mostrar: (f) => f.estado === 'completada',
    mensaje: (f) => `¿Anular el ticket N.º ${f.folio.slice(-6)}?`,
    detalle: (f) => [{ icono: 'Coins', etiqueta: 'Total', valor: bs(f.total) }, { icono: 'Package', etiqueta: 'Stock a devolver', valor: `${f.unidades} unidades` }],
  },
};
