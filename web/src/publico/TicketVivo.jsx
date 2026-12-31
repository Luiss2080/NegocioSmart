import { bs } from '../lib/formato.js';

const LINEAS = [['Leche entera 1 L', 2, 9], ['Pan de batalla', 6, 0.6], ['Gaseosa cola 2 L', 1, 12], ['Arroz grano de oro 1 kg', 1, 10.5]];

/** Ticket térmico que se «imprime» en el hero (metáfora de la marca). */
export default function TicketVivo({ className = '' }) {
  const total = LINEAS.reduce((s, [, c, p]) => s + c * p, 0);
  return (
    <div className={`relative ${className}`}>
      <div className="animate-imprimir borde-ticket relative w-full max-w-xs rounded-t-xl bg-papel px-6 pb-8 pt-6 font-mono text-[13px] text-tinta shadow-2xl shadow-black/40">
        <p className="text-center font-display text-lg font-extrabold">TIENDA LA ESQUINITA</p>
        <p className="text-center text-[11px] text-tinta/60">Ticket de ejemplo · Hamacas, Santa Cruz</p>
        <hr className="my-3 border-dashed border-tinta/30" />
        <ul className="space-y-1.5">
          {LINEAS.map(([n, c, p]) => (
            <li key={n} className="flex justify-between gap-2">
              <span>{c} × {n}</span><span className="whitespace-nowrap">{bs(c * p)}</span>
            </li>
          ))}
        </ul>
        <hr className="my-3 border-dashed border-tinta/30" />
        <p className="flex justify-between text-base font-bold"><span>TOTAL</span><span className="whitespace-nowrap">{bs(total)}</span></p>
        <p className="mt-1 flex justify-between text-tinta/70"><span>Pago QR (simulado)</span><span>listo</span></p>
        <div className="mt-4 flex h-10 items-end justify-center gap-[3px]" aria-hidden="true">
          {Array.from({ length: 34 }).map((_, i) => <span key={i} className="bg-tinta" style={{ width: i % 3 ? 2 : 4, height: `${55 + ((i * 37) % 45)}%` }} />)}
        </div>
      </div>
    </div>
  );
}
