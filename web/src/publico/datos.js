export const WHATSAPP = '59170000000';
export const wa = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

export const NAV = [
  { href: '#funciones', texto: 'Funciones' },
  { href: '#probar', texto: 'Pruébalo' },
  { href: '#modulos', texto: 'Módulos' },
  { href: '#planes', texto: 'Planes' },
  { href: '#preguntas', texto: 'Preguntas' },
];

export const CINTA = ['Cobra en efectivo, QR y tarjeta', 'Funciona sin internet', 'Stock que se descuenta solo',
  'Cierre de caja por billetes', 'Aviso de producto por agotarse', 'Reportes de ganancia real',
  'Hecho para tiendas de barrio de Santa Cruz', 'Respaldo automático de tu información'];

export const FUNCIONES = [
  { icono: 'ReceiptText', titulo: 'Caja ágil', texto: 'Toca el producto, suma al ticket y cobra en segundos, sin curva de aprendizaje.', color: 'ticket' },
  { icono: 'Boxes', titulo: 'Inventario vivo', texto: 'Cada venta descuenta stock y te avisa antes de que se acabe la leche o el arroz.', color: 'menta' },
  { icono: 'Coins', titulo: 'Arqueo por billetes', texto: 'Cuenta tus billetes de Bs 200 a monedas de 50 centavos y mira si sobra o falta.', color: 'etiqueta' },
  { icono: 'WifiOff', titulo: 'Sin internet', texto: 'Todo vive en tu computadora. Si se corta la señal, tu tienda sigue vendiendo.', color: 'tinta' },
  { icono: 'Truck', titulo: 'Compras y proveedores', texto: 'Registra lo que te trae cada distribuidor y el costo se actualiza solo.', color: 'ticket' },
  { icono: 'ChartNoAxesCombined', titulo: 'Ganancia real', texto: 'No solo cuánto vendiste: cuánto te quedó después de lo que costó la mercadería.', color: 'menta' },
];

export const MODULOS = [
  { icono: 'ShoppingCart', titulo: 'Caja y ventas', texto: 'Cobro rápido, historial y anulación con devolución de stock.' },
  { icono: 'Package', titulo: 'Inventario', texto: 'Productos, categorías, mínimos y alertas de stock.' },
  { icono: 'Users', titulo: 'Clientes', texto: 'Quién compra, cuánto y cuándo volvió por última vez.' },
  { icono: 'Truck', titulo: 'Proveedores', texto: 'Contactos, rubros y lo invertido con cada uno.' },
  { icono: 'ClipboardList', titulo: 'Compras', texto: 'Ingresa mercadería y actualiza costos en un paso.' },
  { icono: 'ChartPie', titulo: 'Reportes', texto: 'Ventas, ganancia, horas fuertes y productos estrella.' },
  { icono: 'ShieldCheck', titulo: 'Usuarios y roles', texto: 'Dueño, cajero y almacenero, cada uno con lo suyo.' },
  { icono: 'Settings', titulo: 'Ajustes', texto: 'Datos del negocio, impuesto y pie del ticket.' },
  { icono: 'Wallet', titulo: 'Libreta de fiado', texto: 'Quién debe, desde cuándo y su recordatorio.' },
  { icono: 'PackagePlus', titulo: 'Pedido sugerido', texto: 'Qué reponer y a qué proveedor pedirlo.' },
];

export const PASOS = [
  { n: '1', icono: 'Download', titulo: 'Instala en minutos', texto: 'Un solo programa en tu computadora. Sin servidores ni cuotas escondidas.' },
  { n: '2', icono: 'PackagePlus', titulo: 'Carga tus productos', texto: 'Escribe los de siempre o impórtalos. Te dejamos categorías típicas de barrio.' },
  { n: '3', icono: 'BadgeCheck', titulo: 'Vende y cuadra', texto: 'Cobra, mira el stock bajar y cierra la caja sabiendo que cuadra.' },
];

export const PLANES = [
  { nombre: 'Barrio', precio: 149, texto: 'Para la tienda de la esquina', items: ['1 caja', '500 productos', 'Respaldo diario', 'Soporte por WhatsApp'], color: 'menta' },
  { nombre: 'Esquina', precio: 249, texto: 'El favorito de las tiendas con ayudante', items: ['3 usuarios con roles', 'Productos sin límite', 'Compras y proveedores', 'Reportes de ganancia'], color: 'ticket', destacado: true },
  { nombre: 'Mercado', precio: 399, texto: 'Para minimarkets con varias cajas', items: ['Cajas ilimitadas', 'Cierres y arqueos por cajero', 'Capacitación en tienda', 'Prioridad en soporte'], color: 'etiqueta' },
];

export const CASOS = [
  { rol: 'Dueña o dueño', icono: 'ShieldCheck', escena: 'grafico', pasos: [['08:00', 'Miras qué se está acabando y mandas el pedido por WhatsApp.'], ['14:00', 'Revisas quién te debe en la libreta y les recuerdas con buen trato.'], ['21:00', 'Cierras la caja por billetes y ves la ganancia real del día.']] },
  { rol: 'Cajera o cajero', icono: 'ShoppingCart', escena: 'caja', pasos: [['07:30', 'Entras con tu usuario y solo ves la caja y tus clientes.'], ['12:00', 'Cobras con efectivo o QR y el cambio sale calculado.'], ['19:00', 'Anotas el fiado del vecino sin buscar el cuaderno.']] },
  { rol: 'Almacén', icono: 'Boxes', escena: 'camion', pasos: [['09:00', 'Recibes la mercadería y registras la compra: el stock sube solo.'], ['11:00', 'Ves los productos bajo el mínimo, ordenados por urgencia.'], ['16:00', 'Comparas lo invertido con cada proveedor.']] },
];

export const PREGUNTAS = [
  ['¿Necesito internet para vender?', 'No. NegocioSmart guarda todo en tu computadora y funciona aunque se corte la señal. Solo usas internet si quieres respaldos en la nube.'],
  ['¿Sirve para una tienda pequeña de barrio?', 'Está pensado para eso: pocos clics, productos de barrio ya sugeridos y precios en bolivianos.'],
  ['¿Emite facturas?', 'En esta versión la facturación es simulada y está rotulada así. Guarda una tasa de impuesto configurable para cuando quieras conectarla.'],
  ['¿Cómo cobro con QR o tarjeta?', 'Registras el método de pago en la caja. Los cobros de esta demo son simulados; no se conecta a ningún banco.'],
  ['¿Qué pasa si mi ayudante se equivoca?', 'La venta se puede anular y el stock vuelve solo. Además queda anotado quién hizo cada acción.'],
  ['¿Puedo probarlo antes de pagar?', 'Sí. Pide una demo gratis desde esta página o escríbenos por WhatsApp.'],
];

export const CONTACTO = {
  telefono: '+591 70000000', correo: 'hola@negociosmart.ejemplo', ciudad: 'Santa Cruz de la Sierra, Bolivia',
  horario: 'Lunes a sábado, 8:00 a 19:00',
};
