import Icono from '../../componentes/Icono.jsx';
import { useConteo } from '../../lib/conteo.js';
import { color } from './colores.js';

function Anillo({ pct, tono, icono }) {
  const r = 19; const c = 2 * Math.PI * r;
  const avance = Number(useConteo(String(Math.round(Math.min(Math.max(pct, 0), 100)))));
  return (
    <span className="relative grid size-12 shrink-0 place-items-center">
      <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" role="img" aria-label={`${pct}%`}>
        <circle cx="24" cy="24" r={r} fill="none" stroke="#14233a14" strokeWidth="6" />
        <circle cx="24" cy="24" r={r} fill="none" stroke={color(tono).anillo} strokeWidth="6" strokeLinecap="round" strokeDasharray={`${(avance / 100) * c} ${c}`} />
      </svg>
      <Icono nombre={icono} className="size-5 text-tinta/70" />
    </span>
  );
}

function Cifra({ c, orden }) {
  const t = color(c.tono);
  const valor = useConteo(c.valor);
  const corte = /\d/.test(String(c.valor)) ? 'whitespace-nowrap' : 'break-words';
  return (
    <article style={{ animationDelay: `${orden * 80}ms` }} className={`animate-entrar group relative overflow-hidden rounded-3xl border-b-4 bg-white p-4 shadow-md transition hover:-translate-y-1 hover:shadow-xl ${t.borde}`}>
      <span aria-hidden="true" className={`absolute -right-8 -top-8 size-28 rounded-full opacity-60 transition group-hover:scale-125 ${t.suave}`} />
      <div className="relative flex flex-col-reverse items-center gap-1 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-tinta/55">{c.titulo}</p>
          <p className={`mt-1 ${corte} font-display text-lg font-extrabold tabular-nums sm:text-xl 2xl:text-3xl`}>{valor}</p>
        </div>
        {c.pct != null ? <Anillo pct={c.pct} tono={c.tono} icono={c.icono} /> : <span className={`grid size-10 shrink-0 place-items-center rounded-xl transition group-hover:rotate-6 ${t.solido}`}><Icono nombre={c.icono} className="size-6" /></span>}
      </div>
      <p className={`relative mx-auto mt-2 flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold sm:mx-0 ${t.suave}`}><Icono nombre={c.icono} className="size-3.5 shrink-0" />{c.detalle}</p>
    </article>
  );
}

/** Cuatro cifras con icono, conteo animado, anillo con datos reales y pastilla de contexto. */
export default function Cifras({ cifras }) {
  return (
    <section className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Cifras">
      {cifras.map((c, i) => <Cifra key={c.titulo} c={c} orden={i} />)}
    </section>
  );
}
