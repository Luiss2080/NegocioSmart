/** Formatos bolivianos: montos en Bs, fechas y horas legibles (la API ya entrega hora de Bolivia). */
export function bs(valor) {
  const n = Number(valor || 0);
  const [ent, dec] = Math.abs(n).toFixed(2).split('.');
  const miles = ent.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${n < 0 ? '-' : ''}Bs\u00A0${miles},${dec}`;
}

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export function fecha(iso) {
  if (!iso) return 'Sin registro';
  const [a, m, d] = iso.slice(0, 10).split('-');
  return `${Number(d)} ${MESES[Number(m) - 1]} ${a}`;
}

export function hora(iso) {
  return iso && iso.length > 10 ? iso.slice(11, 16) : '';
}

export function fechaHora(iso) {
  return iso ? `${fecha(iso)} · ${hora(iso)}` : 'Sin registro';
}

export function hoyIso() {
  const d = new Date(Date.now() - 4 * 3600 * 1000);
  return d.toISOString().slice(0, 10);
}

export const ETIQUETAS = {
  efectivo: 'Efectivo', qr: 'QR', tarjeta: 'Tarjeta', completada: 'Completada', anulada: 'Anulada',
  recibida: 'Recibida', admin: 'Dueño', vendedor: 'Cajero', almacen: 'Almacenero', agotado: 'Agotado',
  bajo: 'Stock bajo', normal: 'Stock normal', cuadrado: 'Cuadrado', sobrante: 'Sobrante',
  faltante: 'Faltante', ingreso: 'Ingreso', crear: 'Creación', editar: 'Edición', desactivar: 'Baja',
  venta: 'Venta', fiado: 'Fiado', cargo: 'Fiado anotado', abono: 'Abono', anular: 'Anulación', compra: 'Compra', cierre: 'Cierre de caja', demo: 'Pedido de demo',
};

export const etiqueta = (clave) => ETIQUETAS[clave] || clave || 'Sin dato';
