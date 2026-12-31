import { bs, fecha } from '../../lib/formato.js';
import { CeldaIdentidad, Pildora } from '../ui/Tabla.jsx';
import { borrarActivo, estadoActivo, inicial, nombreCompleto, orden, pct, PESTANAS_ACTIVO } from './comun.js';

export default {
  id: 'clientes', modulo: 'clientes', ruta: '/clientes', rutaDetalle: '/clientes', grupo: 'Personas', icono: 'Users',
  antetitulo: 'Personas · vecinos', titulo: 'Clientes', resalte: 'de la tienda', singular: 'cliente',
  texto: 'Quién te compra, cuánto gastó y cuándo volvió por última vez. Datos de ejemplo.',
  pestanas: PESTANAS_ACTIVO, filtros: [],
  ordenes: [orden('nombre', 'Nombre', 'A → Z', 'Z → A'), orden('gastado', 'Total gastado', 'Menos a más', 'Más a menos', 'desc'), orden('compras', 'Compras', 'Menos a más', 'Más a menos'), orden('ultima', 'Última compra', 'Más antigua', 'Más reciente')],
  cifras: (r) => [
    { titulo: 'Clientes', valor: r.n, icono: 'Users', detalle: 'registrados', tono: 'ticket' },
    { titulo: 'Con compras', valor: r.activos, icono: 'ShoppingCart', detalle: 'han comprado', tono: 'menta', pct: pct(r.activos, r.n) },
    { titulo: 'Total vendido', valor: bs(r.gastado), icono: 'Coins', detalle: 'a clientes anotados', tono: 'etiqueta' },
    { titulo: 'Compras anotadas', valor: r.compras, icono: 'ReceiptText', detalle: 'tickets con cliente', tono: 'tinta' },
  ],
  columnas: [
    { clave: 'nombre', titulo: 'Cliente', icono: 'User', render: (f) => <CeldaIdentidad inicial={inicial(f.nombre)} tono="menta" titulo={nombreCompleto(f)} subtitulo={f.codigo} />, csv: nombreCompleto },
    { clave: 'telefono', titulo: 'Teléfono', icono: 'Phone', render: (f) => <span className="whitespace-nowrap">{f.telefono || 'Sin teléfono'}</span> },
    { clave: 'compras', titulo: 'Compras', icono: 'ShoppingCart', render: (f) => <Pildora tono={f.compras ? 'menta' : 'etiqueta'}>{f.compras}</Pildora> },
    { clave: 'gastado', titulo: 'Total gastado', icono: 'Coins', render: (f) => <b className="whitespace-nowrap">{bs(f.gastado)}</b>, csv: (f) => f.gastado },
    { clave: 'ultima', titulo: 'Última compra', icono: 'CalendarDays', render: (f) => <span className="whitespace-nowrap">{f.ultima ? fecha(f.ultima) : 'Aún no compra'}</span>, csv: (f) => f.ultima || '' },
  ],
  campos: [
    { clave: 'nombre', etiqueta: 'Nombre', icono: 'User', requerido: true }, { clave: 'apellidos', etiqueta: 'Apellidos', icono: 'User' },
    { clave: 'telefono', etiqueta: 'Teléfono', icono: 'Phone', tipo: 'tel', ayuda: '+591 70000000' }, { clave: 'email', etiqueta: 'Correo', icono: 'Mail', tipo: 'email' },
    { clave: 'rfc', etiqueta: 'CI o NIT', icono: 'IdCard' }, { clave: 'direccion', etiqueta: 'Dirección', icono: 'MapPin' },
  ],
  guia: [{ icono: 'Info', etiqueta: 'Consejo', valor: 'Con teléfono puedes avisarle' }],
  ver: (f) => ({
    tono: 'menta', inicial: inicial(f.nombre), titulo: nombreCompleto(f), subtitulo: f.codigo,
    panel: [{ icono: 'ShoppingCart', etiqueta: 'Compras', valor: String(f.compras) }, { icono: 'Coins', etiqueta: 'Total gastado', valor: bs(f.gastado) }, { icono: 'CalendarDays', etiqueta: 'Última compra', valor: f.ultima ? fecha(f.ultima) : 'Aún no compra' }],
    detalle: [
      { icono: 'Phone', etiqueta: 'Teléfono', valor: f.telefono || 'Sin teléfono' }, { icono: 'Mail', etiqueta: 'Correo', valor: f.email || 'Sin correo' },
      { icono: 'IdCard', etiqueta: 'CI o NIT', valor: f.rfc || 'Sin registro' }, { icono: 'CircleCheck', etiqueta: 'Estado', valor: estadoActivo(f) },
      { icono: 'MapPin', etiqueta: 'Dirección', valor: f.direccion || 'Sin dirección', ancho: 'completo' },
    ],
  }),
  borrar: borrarActivo('cliente', nombreCompleto),
};
