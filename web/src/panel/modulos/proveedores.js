import { bs } from '../../lib/formato.js';
import { CeldaIdentidad, Pildora } from '../ui/Tabla.jsx';
import { borrarActivo, estadoActivo, orden, pct, PESTANAS_ACTIVO } from './comun.js';

const RUBROS = ['Abarrotes', 'Bebidas', 'Lácteos', 'Panadería', 'Limpieza', 'Snacks', 'Higiene'].map((r) => ({ valor: r, texto: r }));

export default {
  id: 'proveedores', modulo: 'proveedores', ruta: '/proveedores', rutaDetalle: '/proveedores', grupo: 'Personas', icono: 'Truck',
  antetitulo: 'Personas · abastecimiento', titulo: 'Proveedores', resalte: 'y distribuidores', singular: 'proveedor',
  texto: 'Quién te trae la mercadería, cuánto le compraste y cómo contactarlo. Datos de ejemplo.',
  pestanas: PESTANAS_ACTIVO,
  filtros: [{ param: 'rubro', etiqueta: 'Rubro', icono: 'Tag', opciones: RUBROS }],
  ordenes: [orden('nombre', 'Nombre', 'A → Z', 'Z → A'), orden('invertido', 'Monto comprado', 'Menos a más', 'Más a menos', 'desc'), orden('compras', 'Compras', 'Menos a más', 'Más a menos')],
  cifras: (r) => [
    { titulo: 'Proveedores', valor: r.n, icono: 'Truck', detalle: 'activos', tono: 'ticket' },
    { titulo: 'Compras recibidas', valor: r.compras, icono: 'ClipboardList', detalle: 'pedidos', tono: 'menta' },
    { titulo: 'Monto comprado', valor: bs(r.invertido), icono: 'Coins', detalle: 'a todos', tono: 'etiqueta' },
    { titulo: 'Rubros', valor: r.rubros, icono: 'Tag', detalle: 'distintos', tono: 'tinta', pct: pct(r.rubros, r.n) },
  ],
  columnas: [
    { clave: 'nombre', titulo: 'Proveedor', icono: 'Building2', render: (f) => <CeldaIdentidad icono="Truck" tono="tinta" titulo={f.nombre} subtitulo={f.contacto || 'Sin contacto'} /> },
    { clave: 'rubro', titulo: 'Rubro', icono: 'Tag', render: (f) => <Pildora tono="etiqueta">{f.rubro || 'Sin rubro'}</Pildora> },
    { clave: 'telefono', titulo: 'Teléfono', icono: 'Phone', render: (f) => <span className="whitespace-nowrap">{f.telefono || 'Sin teléfono'}</span> },
    { clave: 'compras', titulo: 'Compras', icono: 'ClipboardList' },
    { clave: 'invertido', titulo: 'Monto comprado', icono: 'Coins', render: (f) => <b className="whitespace-nowrap">{bs(f.invertido)}</b>, csv: (f) => f.invertido },
  ],
  campos: [
    { clave: 'nombre', etiqueta: 'Empresa', icono: 'Building2', requerido: true }, { clave: 'contacto', etiqueta: 'Persona de contacto', icono: 'User' },
    { clave: 'telefono', etiqueta: 'Teléfono', icono: 'Phone', tipo: 'tel' }, { clave: 'email', etiqueta: 'Correo', icono: 'Mail', tipo: 'email' },
    { clave: 'rubro', etiqueta: 'Rubro', icono: 'Tag', tipo: 'select', opciones: RUBROS }, { clave: 'nit', etiqueta: 'NIT', icono: 'IdCard' },
    { clave: 'direccion', etiqueta: 'Dirección', icono: 'MapPin', ancho: 'completo' },
  ],
  guia: [{ icono: 'Info', etiqueta: 'Consejo', valor: 'Anota el rubro para filtrar' }],
  ver: (f) => ({
    tono: 'tinta', icono: 'Truck', titulo: f.nombre, subtitulo: f.rubro || 'Sin rubro',
    panel: [{ icono: 'ClipboardList', etiqueta: 'Compras', valor: String(f.compras) }, { icono: 'Coins', etiqueta: 'Monto comprado', valor: bs(f.invertido) }],
    detalle: [
      { icono: 'User', etiqueta: 'Contacto', valor: f.contacto || 'Sin contacto' }, { icono: 'Phone', etiqueta: 'Teléfono', valor: f.telefono || 'Sin teléfono' },
      { icono: 'Mail', etiqueta: 'Correo', valor: f.email || 'Sin correo' }, { icono: 'IdCard', etiqueta: 'NIT', valor: f.nit || 'Sin registro' },
      { icono: 'MapPin', etiqueta: 'Dirección', valor: f.direccion || 'Sin dirección', ancho: 'completo' }, { icono: 'CircleCheck', etiqueta: 'Estado', valor: estadoActivo(f), ancho: 'completo' },
    ],
  }),
  borrar: borrarActivo('proveedor'),
};
