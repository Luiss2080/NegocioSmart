import { fechaHora } from '../../lib/formato.js';
import { CeldaIdentidad, Pildora } from '../ui/Tabla.jsx';
import { borrarActivo, estadoActivo, etiqueta, inicial, orden, PESTANAS_ACTIVO } from './comun.js';

const ROLES = [{ valor: 'admin', texto: 'Dueño' }, { valor: 'vendedor', texto: 'Cajero' }, { valor: 'almacen', texto: 'Almacenero' }];
const TONO = { admin: 'ticket', vendedor: 'menta', almacen: 'etiqueta' };

export default {
  id: 'usuarios', modulo: 'usuarios', ruta: '/usuarios', rutaDetalle: '/usuarios', grupo: 'Administración', icono: 'UserCog',
  antetitulo: 'Administración · accesos', titulo: 'Usuarios', resalte: 'y roles', singular: 'usuario',
  texto: 'Dueño, cajero y almacenero: cada uno ve y hace solo lo que le toca.',
  pestanas: PESTANAS_ACTIVO, camposSoloCrear: ['usuario', 'clave'],
  filtros: [{ param: 'rol', etiqueta: 'Rol', icono: 'ShieldCheck', opciones: ROLES }],
  ordenes: [orden('nombre', 'Nombre', 'A → Z', 'Z → A'), orden('rol', 'Rol', 'A → Z', 'Z → A'), orden('acceso', 'Último acceso', 'Más antiguo', 'Más reciente')],
  cifras: (r) => [
    { titulo: 'Usuarios', valor: r.n, icono: 'Users', detalle: 'activos', tono: 'ticket' },
    { titulo: 'Dueños', valor: r.duenos, icono: 'ShieldCheck', detalle: 'acceso total', tono: 'tinta' },
    { titulo: 'Cajeros', valor: r.cajeros, icono: 'ShoppingCart', detalle: 'cobran en caja', tono: 'menta' },
    { titulo: 'Almaceneros', valor: r.almaceneros, icono: 'Boxes', detalle: 'cuidan el stock', tono: 'etiqueta' },
  ],
  columnas: [
    { clave: 'nombre', titulo: 'Persona', icono: 'User', render: (f) => <CeldaIdentidad inicial={inicial(f.nombre)} tono="etiqueta" titulo={f.nombre} subtitulo={`@${f.usuario}`} /> },
    { clave: 'rol', titulo: 'Rol', icono: 'ShieldCheck', render: (f) => <Pildora tono={TONO[f.rol]}>{etiqueta(f.rol)}</Pildora>, csv: (f) => etiqueta(f.rol) },
    { clave: 'email', titulo: 'Correo', icono: 'Mail', render: (f) => f.email || 'Sin correo' },
    { clave: 'ultimo_acceso', titulo: 'Último acceso', icono: 'Clock', render: (f) => <span className="whitespace-nowrap">{f.ultimo_acceso ? fechaHora(f.ultimo_acceso) : 'Aún no ingresa'}</span>, csv: (f) => f.ultimo_acceso || '' },
    { clave: 'activo', titulo: 'Estado', icono: 'CircleCheck', render: (f) => <Pildora tono={f.activo ? 'menta' : 'ticket'}>{estadoActivo(f)}</Pildora>, csv: estadoActivo },
  ],
  campos: [
    { clave: 'nombre', etiqueta: 'Nombre completo', icono: 'User', requerido: true }, { clave: 'usuario', etiqueta: 'Usuario de acceso', icono: 'Hash', requerido: true },
    { clave: 'rol', etiqueta: 'Rol', icono: 'ShieldCheck', tipo: 'select', opciones: ROLES, requerido: true, porDefecto: 'vendedor' },
    { clave: 'email', etiqueta: 'Correo', icono: 'Mail', tipo: 'email' },
    { clave: 'clave', etiqueta: 'Contraseña (mínimo 6)', icono: 'Lock', tipo: 'password', ancho: 'completo' },
  ],
  guia: [{ icono: 'ShieldCheck', etiqueta: 'Seguridad', valor: 'La clave se guarda cifrada' }],
  ver: (f) => ({
    tono: TONO[f.rol] === 'ticket' ? 'ticket' : TONO[f.rol] === 'menta' ? 'menta' : 'etiqueta', inicial: inicial(f.nombre), titulo: f.nombre, subtitulo: `@${f.usuario}`,
    panel: [{ icono: 'ShieldCheck', etiqueta: 'Rol', valor: etiqueta(f.rol) }, { icono: 'CircleCheck', etiqueta: 'Estado', valor: estadoActivo(f) }],
    detalle: [
      { icono: 'Mail', etiqueta: 'Correo', valor: f.email || 'Sin correo' }, { icono: 'Clock', etiqueta: 'Último acceso', valor: f.ultimo_acceso ? fechaHora(f.ultimo_acceso) : 'Aún no ingresa' },
      { icono: 'CalendarDays', etiqueta: 'Creado', valor: fechaHora(f.fecha_creacion), ancho: 'completo' },
    ],
  }),
  borrar: borrarActivo('usuario'),
};
