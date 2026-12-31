import Icono from '../../componentes/Icono.jsx';
import { color } from './colores.js';

function Anillo({ pct, tono }) {
  const r = 18; const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 44 44" className="size-14 -rotate-90" role="img" aria-label={`${pct}%`}>
      <circle cx="22" cy="22" r={r} fill="none" stroke="#14233a14" strokeWidth="5" />
      <circle cx="22" cy="22" r={r} fill="none" stroke={color(tono).anillo} strokeWidth="5" strokeLinecap="round"
        strokeDasharray={`${(Math.min(Math.max(pct, 0), 100) / 100) * c} ${c}`} />
    </svg>
  );
}

/** Cuatro cifras altas con icono, número grande, anillo calculado con datos reales y pastilla de contexto. */
export default function Cifras({ cifras }) {
  return (
    <section className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Cifras">
      {cifras.map((c) => {
        const t = color(c.tono);
        return (
          <article key={c.titulo} className={`relative overflow-hidden rounded-2xl border-b-4 bg-white p-4 shadow-md transition hover:-translate-y-1 ${t.borde}`}>
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-tinta/55">{c.titulo}</p>
                <p className="mt-1 whitespace-nowrap font-display text-2xl font-extrabold sm:text-3xl">{c.valor}</p>
              </div>
              {c.pct != null ? <Anillo pct={c.pct} tono={c.tono} /> : <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${t.suave}`}><Icono nombre={c.icono} className="size-6" /></span>}
            </div>
            <p className={`mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${t.suave}`}><Icono nombre={c.icono} className="size-3.5" />{c.detalle}</p>
          </article>
        );
      })}
    </section>
  );
}
