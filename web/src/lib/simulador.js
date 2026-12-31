/** Cálculos del simulador de caja y de la calculadora de ganancia (puros, con pruebas). */
export const BILLETES = [200, 100, 50, 20, 10];

export const redondear = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

export function totalCarrito(carrito) {
  return redondear(carrito.reduce((s, l) => s + l.precio * l.cantidad, 0));
}

/** Menor billete que cubre el total; null si ninguno alcanza. */
export function billeteSugerido(total) {
  return [...BILLETES].reverse().find((b) => b >= total) ?? null;
}

export function cambio(pagado, total) {
  return redondear(Math.max(pagado - total, 0));
}

/** Descompone el cambio en billetes y monedas bolivianos. */
export function desglosarCambio(monto) {
  let resto = Math.round(monto * 100);
  const res = [];
  for (const den of [200, 100, 50, 20, 10, 5, 2, 1, 0.5]) {
    const c = Math.round(den * 100);
    const n = Math.floor(resto / c);
    if (n > 0) { res.push({ den, n }); resto -= n * c; }
  }
  return res;
}

/** Ganancia mensual estimada: ventas diarias x margen, más lo que se evita perder por faltantes. */
export function gananciaMensual({ ventaDiaria, margen, diasAbierto, mermaPct }) {
  const ventas = ventaDiaria * diasAbierto;
  const ganancia = ventas * (margen / 100);
  const recuperado = ventas * (mermaPct / 100) * 0.6;
  return { ventas: redondear(ventas), ganancia: redondear(ganancia), recuperado: redondear(recuperado) };
}
