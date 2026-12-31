import { bs, etiqueta, fechaHora } from '../../lib/formato.js';
import { CeldaIdentidad, Pildora } from '../ui/Tabla.jsx';
import { orden, pct } from './comun.js';

const TONO = { cuadrado: 'menta', sobrante: 'etiqueta', faltante: 'ticket' };

export default {
  id: 'cierres', modulo: 'cierres', ruta: '/caja/cierres', grupo: 'Ventas', icono: 'Coins', editable: false,
  antetitulo: 'Ventas · arqueo', titulo: 'Cierres', resalte: 'de caja', singular: 'cierre',
  texto: 'El efectivo contado billete por billete frente a lo que dice el sistema.',
  pestanas: [{ id: 'todos', etiqueta: 'Todos', icono: 'Layers' }, { id: 'cuadrado', etiqueta: 'Cuadrados', icono: 'CircleCheck' }, { id: 'sobrante', etiqueta: 'Sobrantes', icono: 'TrendingUp' }, { id: 'faltante', etiqueta: 'Faltantes', icono: 'AlertTriangle' }],
  filtros: [],
  ordenes: [orden('fecha', 'Fecha', 'Más antiguo', 'Más reciente', 'desc'), orden('diferencia', 'Diferencia', 'Menor a mayor', 'Mayor a menor')],
  cifras: (r) => [
    { titulo: 'Cierres', valor: r.n, icono: 'Coins', detalle: 'hechos', tono: 'ticket' },
    { titulo: 'Cuadraron', valor: r.cuadrados, icono: 'CircleCheck', detalle: 'al centavo', tono: 'menta', pct: pct(r.cuadrados, r.n) },
    { titulo: 'Diferencia acumulada', valor: bs(r.diferencia), icono: 'ArrowDownUp', detalle: 'sobrantes menos faltantes', tono: 'etiqueta' },
    { titulo: 'Efectivo contado', valor: bs(r.contado), icono: 'Banknote', detalle: 'en todos los cierres', tono: 'tinta' },
  ],
  columnas: [
    { clave: 'fecha_cierre', titulo: 'Cierre', icono: 'CalendarDays', render: (f) => <CeldaIdentidad icono="Coins" tono="etiqueta" titulo={fechaHora(f.fecha_cierre)} subtitulo={f.cajero} />, csv: (f) => f.fecha_cierre },
    { clave: 'cantidad_ventas', titulo: 'Ventas', icono: 'ReceiptText' },
    { clave: 'esperado_efectivo', titulo: 'Esperado', icono: 'Calculator', render: (f) => <span className="whitespace-nowrap">{bs(f.esperado_efectivo)}</span>, csv: (f) => f.esperado_efectivo },
    { clave: 'contado_efectivo', titulo: 'Contado', icono: 'Banknote', render: (f) => <b className="whitespace-nowrap">{bs(f.contado_efectivo)}</b>, csv: (f) => f.contado_efectivo },
    { clave: 'estado', titulo: 'Resultado', icono: 'CircleCheck', render: (f) => <Pildora tono={TONO[f.estado]}>{etiqueta(f.estado)} {f.diferencia ? bs(f.diferencia) : ''}</Pildora>, csv: (f) => `${etiqueta(f.estado)} ${f.diferencia}` },
  ],
  ver: (f) => ({
    tono: f.estado === 'cuadrado' ? 'menta' : f.estado === 'sobrante' ? 'etiqueta' : 'ticket', icono: 'Coins', titulo: etiqueta(f.estado), subtitulo: fechaHora(f.fecha_cierre),
    panel: [{ icono: 'ArrowDownUp', etiqueta: 'Diferencia', valor: bs(f.diferencia) }, { icono: 'User', etiqueta: 'Cajero', valor: f.cajero }],
    detalle: [
      { icono: 'Calculator', etiqueta: 'Esperado en efectivo', valor: bs(f.esperado_efectivo) }, { icono: 'Banknote', etiqueta: 'Contado', valor: bs(f.contado_efectivo) },
      { icono: 'QrCode', etiqueta: 'Ventas por QR', valor: bs(f.ventas_qr) }, { icono: 'CreditCard', etiqueta: 'Ventas con tarjeta', valor: bs(f.ventas_tarjeta) },
      { icono: 'ClipboardList', etiqueta: 'Nota', valor: f.nota || 'Sin nota', ancho: 'completo' },
    ],
  }),
};
