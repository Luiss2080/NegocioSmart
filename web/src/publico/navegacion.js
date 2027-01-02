/** Navegación del header: grupos con ítems (icono + descripción corta). `a` es una ruta con hash. */
export const GRUPOS = [
  { id: 'producto', texto: 'Producto', titulo: 'Todo para tu mostrador', items: [
    { icono: 'ShoppingCart', titulo: 'Caja ágil', texto: 'Cobra en segundos con efectivo, QR o tarjeta', a: '/#funciones' },
    { icono: 'Boxes', titulo: 'Inventario vivo', texto: 'Stock que baja solo y avisa antes de agotarse', a: '/#modulos' },
    { icono: 'Coins', titulo: 'Arqueo por billetes', texto: 'Cuenta Bs 200 a 50 centavos y cuadra la caja', a: '/#funciones' },
    { icono: 'ChartNoAxesCombined', titulo: 'Ganancia real', texto: 'Ventas menos costo, por día y por producto', a: '/#ganancia' },
    { icono: 'Wallet', titulo: 'Libreta de fiado', texto: 'Quién debe y desde cuándo', a: '/#barrio' },
    { icono: 'PackagePlus', titulo: 'Pedido sugerido', texto: 'Qué reponer y a quién pedirlo', a: '/#barrio' },
  ] },
  { id: 'pruebalo', texto: 'Pruébalo', titulo: 'Míralo funcionando', items: [
    { icono: 'ReceiptText', titulo: 'Simulador de caja', texto: 'Arma un ticket y mira el cambio', a: '/#probar' },
    { icono: 'Calculator', titulo: 'Calculadora de ganancia', texto: 'Cuánto te deja tu tienda al mes', a: '/#ganancia' },
    { icono: 'LayoutDashboard', titulo: 'Panel de ejemplo', texto: 'Entra con datos ficticios de Santa Cruz', a: '/ingresar' },
  ] },
  { id: 'tiendas', texto: 'Para quién', titulo: 'Hecho para el barrio', items: [
    { icono: 'Store', titulo: 'Tiendas de barrio', texto: 'La esquina de siempre, con orden', a: '/#planes' },
    { icono: 'ShoppingCart', titulo: 'Minimarkets', texto: 'Varias cajas y cierres por cajero', a: '/#casos' },
    { icono: 'Truck', titulo: 'Con proveedores', texto: 'Compras que suman stock solas', a: '/#modulos' },
  ] },
  { id: 'ayuda', texto: 'Ayuda', titulo: 'Resolvemos tus dudas', items: [
    { icono: 'MessageCircle', titulo: 'Preguntas frecuentes', texto: 'Lo que más nos preguntan', a: '/#preguntas' },
    { icono: 'Phone', titulo: 'Habla con nosotros', texto: 'Por WhatsApp, de lunes a sábado', a: '/#contacto' },
    { icono: 'Shield', titulo: 'Privacidad', texto: 'Tu información se queda en tu computadora', a: '/privacidad' },
  ] },
];

export const ENLACES = [{ texto: 'Planes', a: '/#planes' }];
