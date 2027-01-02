import { bs } from './formato.js';

/** Enlace de WhatsApp al teléfono anotado (solo dígitos). */
export function enlaceWa(telefono, texto) {
  const numero = String(telefono || '').replace(/\D/g, '');
  return numero ? `https://wa.me/${numero}?text=${encodeURIComponent(texto)}` : null;
}

export const recordatorioFiado = (nombre, saldo) =>
  `Hola ${nombre}, le saluda su tienda. En la libreta tiene pendiente ${bs(saldo)}. Cuando pueda pasar a cancelar, se lo agradecemos.`;

export const pedidoProveedor = (grupo) =>
  [`Hola ${grupo.contacto || grupo.proveedor}, quisiera hacer este pedido:`, ...grupo.items.map((i) => `• ${i.pedir} × ${i.nombre} (${i.codigo})`), '¿Me confirma precio y fecha de entrega? Gracias.'].join('\n');
