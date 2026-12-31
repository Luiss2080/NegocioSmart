import { useMemo, useState } from 'react';
import Icono from '../componentes/Icono.jsx';
import { bs } from '../lib/formato.js';
import { billeteSugerido, cambio, desglosarCambio, totalCarrito } from '../lib/simulador.js';

const PRODUCTOS = [
  { id: 1, nombre: 'Leche 1 L', precio: 9, icono: 'Package' }, { id: 2, nombre: 'Pan de batalla', precio: 0.6, icono: 'Package' },
  { id: 3, nombre: 'Gaseosa 2 L', precio: 12, icono: 'Package' }, { id: 4, nombre: 'Arroz 1 kg', precio: 10.5, icono: 'Package' },
  { id: 5, nombre: 'Aceite 900 ml', precio: 20, icono: 'Package' }, { id: 6, nombre: 'Huevos x 30', precio: 30, icono: 'Package' },
];

/** Pieza interactiva: arma un ticket, elige el billete y mira el cambio. */
export default function SimuladorCaja() {
  const [carrito, setCarrito] = useState([]);
  const [pago, setPago] = useState(null);
  const total = totalCarrito(carrito);
  const sugerido = billeteSugerido(total);
  const vuelto = pago ? cambio(pago, total) : 0;
  const desglose = useMemo(() => desglosarCambio(vuelto), [vuelto]);

  const agregar = (p) => {
    setPago(null);
    setCarrito((c) => (c.find((l) => l.id === p.id) ? c.map((l) => (l.id === p.id ? { ...l, cantidad: l.cantidad + 1 } : l)) : [...c, { ...p, cantidad: 1 }]));
  };
  const quitar = (id) => { setPago(null); setCarrito((c) => c.flatMap((l) => (l.id !== id ? [l] : l.cantidad > 1 ? [{ ...l, cantidad: l.cantidad - 1 }] : []))); };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-3xl bg-white p-5 shadow-xl ring-1 ring-tinta/10 sm:p-7">
        <h3 className="mb-1 flex items-center justify-center gap-2 text-center font-display text-xl font-extrabold"><Icono nombre="ShoppingCart" className="size-5 text-ticket" />Toca para vender</h3>
        <p className="mb-5 text-center text-sm text-tinta/60">Productos de ejemplo de una tienda de barrio</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {PRODUCTOS.map((p) => (
            <button key={p.id} type="button" onClick={() => agregar(p)}
              className="group flex flex-col items-center gap-1 rounded-2xl border-2 border-tinta/10 bg-papel px-2 py-4 text-center transition hover:-translate-y-1 hover:border-ticket hover:shadow-lg active:scale-95">
              <span className="grid size-11 place-items-center rounded-xl bg-ticket-claro text-ticket-osc transition group-hover:bg-ticket group-hover:text-white"><Icono nombre={p.icono} /></span>
              <span className="text-sm font-bold leading-tight">{p.nombre}</span>
              <span className="font-mono text-sm text-menta-osc">{bs(p.precio)}</span>
            </button>
          ))}
        </div>
        <div className="mt-6 text-center">
          <p className="mb-2 text-sm font-bold">Cliente paga con</p>
          <div className="flex flex-wrap justify-center gap-2">
            {[10, 20, 50, 100, 200].map((b) => (
              <button key={b} type="button" disabled={!total || b < total} onClick={() => setPago(b)}
                className={`rounded-xl px-4 py-2 font-mono text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-30 ${pago === b ? 'bg-menta text-white' : 'bg-tinta/5 hover:bg-tinta hover:text-white'} ${sugerido === b && !pago ? 'ring-2 ring-etiqueta' : ''}`}>
                Bs {b}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto w-full max-w-sm">
        <div className="borde-ticket rounded-t-xl bg-papel-2 px-6 pb-9 pt-6 font-mono text-[13px] shadow-2xl ring-1 ring-tinta/10">
          <p className="text-center font-display text-lg font-extrabold">Tu ticket</p>
          <hr className="my-3 border-dashed border-tinta/30" />
          {carrito.length === 0 ? (
            <p className="py-6 text-center text-tinta/60">Aún no hay productos. Toca uno para empezar.</p>
          ) : (
            <ul className="space-y-2">
              {carrito.map((l) => (
                <li key={l.id} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <button type="button" onClick={() => quitar(l.id)} aria-label={`Quitar ${l.nombre}`} className="grid size-6 place-items-center rounded-full bg-tinta/10 hover:bg-ticket hover:text-white"><Icono nombre="Minus" className="size-3" /></button>
                    {l.cantidad} × {l.nombre}
                  </span>
                  <span className="whitespace-nowrap">{bs(l.precio * l.cantidad)}</span>
                </li>
              ))}
            </ul>
          )}
          <hr className="my-3 border-dashed border-tinta/30" />
          <p className="flex justify-between text-lg font-bold"><span>TOTAL</span><span className="whitespace-nowrap">{bs(total)}</span></p>
          {pago && (
            <div className="mt-3 rounded-xl bg-menta-claro p-3 text-menta-osc">
              <p className="flex justify-between font-bold"><span>Cambio</span><span className="whitespace-nowrap">{bs(vuelto)}</span></p>
              <p className="mt-1 text-xs">{desglose.length ? desglose.map((d) => `${d.n} × Bs ${d.den}`).join(' + ') : 'Pago exacto'}</p>
            </div>
          )}
          <p className="mt-4 text-center text-[11px] text-tinta/50">Simulación: no se cobra ni se factura nada</p>
        </div>
      </div>
    </div>
  );
}
