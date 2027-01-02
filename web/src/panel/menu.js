/** Menú del panel por categorías plegables. `contador` es la clave de /api/contadores. */
export const CATEGORIAS = [
  { id: 'resumen', titulo: 'Resumen', subtitulo: 'Cómo va el día', icono: 'LayoutDashboard', tono: 'ticket', modulos: [
    { ruta: '', titulo: 'Panel de control', icono: 'LayoutDashboard', permiso: 'dashboard' },
  ] },
  { id: 'ventas', titulo: 'Ventas', subtitulo: 'Caja y tickets', icono: 'ShoppingCart', tono: 'menta', modulos: [
    { ruta: 'caja', titulo: 'Caja', icono: 'ShoppingCart', permiso: 'caja' },
    { ruta: 'ventas', titulo: 'Historial', icono: 'ReceiptText', permiso: 'ventas', contador: 'ventas' },
    { ruta: 'arqueo', titulo: 'Arqueo y cierre', icono: 'Coins', permiso: 'cierres' },
    { ruta: 'cierres', titulo: 'Cierres hechos', icono: 'History', permiso: 'cierres', contador: 'cierres' },
  ] },
  { id: 'inventario', titulo: 'Inventario', subtitulo: 'Estantes y compras', icono: 'Boxes', tono: 'etiqueta', modulos: [
    { ruta: 'productos', titulo: 'Productos', icono: 'Package', permiso: 'productos', contador: 'productos' },
    { ruta: 'categorias', titulo: 'Categorías', icono: 'Layers', permiso: 'categorias', contador: 'categorias' },
    { ruta: 'compras', titulo: 'Compras', icono: 'ClipboardList', permiso: 'compras', contador: 'compras' },
    { ruta: 'reposicion', titulo: 'Pedido sugerido', icono: 'PackagePlus', permiso: 'compras' },
  ] },
  { id: 'personas', titulo: 'Personas', subtitulo: 'Clientes y proveedores', icono: 'Users', tono: 'tinta', modulos: [
    { ruta: 'clientes', titulo: 'Clientes', icono: 'Users', permiso: 'clientes', contador: 'clientes' },
    { ruta: 'fiado', titulo: 'Libreta de fiado', icono: 'Wallet', permiso: 'clientes' },
    { ruta: 'proveedores', titulo: 'Proveedores', icono: 'Truck', permiso: 'proveedores', contador: 'proveedores' },
  ] },
  { id: 'analisis', titulo: 'Análisis', subtitulo: 'Ganancia y tendencias', icono: 'ChartPie', tono: 'menta', modulos: [
    { ruta: 'reportes', titulo: 'Reportes', icono: 'ChartNoAxesCombined', permiso: 'reportes' },
  ] },
  { id: 'admin', titulo: 'Administración', subtitulo: 'Accesos y negocio', icono: 'Settings', tono: 'ticket', modulos: [
    { ruta: 'usuarios', titulo: 'Usuarios y roles', icono: 'UserCog', permiso: 'usuarios', contador: 'usuarios' },
    { ruta: 'actividad', titulo: 'Actividad', icono: 'Activity', permiso: 'ajustes', contador: 'actividad' },
    { ruta: 'ajustes', titulo: 'Ajustes', icono: 'Settings', permiso: 'ajustes' },
  ] },
];

export const filtrarMenu = (puede) => CATEGORIAS
  .map((c) => ({ ...c, modulos: c.modulos.filter((m) => puede(m.permiso)) }))
  .filter((c) => c.modulos.length > 0);
