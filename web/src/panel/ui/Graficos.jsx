import { bs } from '../../lib/formato.js';

/** Barras verticales por día (SVG). Todo valor viene de la API. */
export function Barras({ datos, etiquetaDe, valorDe, alto = 180 }) {
  const max = Math.max(...datos.map(valorDe), 1);
  return (
    <div className="overflow-x-auto"><div className="flex items-end justify-between gap-1.5" style={{ height: alto, minWidth: datos.length * 20 }} role="img" aria-label="Gráfico de barras de ventas">
      {datos.map((d, i) => (
        <div key={i} className="group flex h-full flex-1 flex-col items-center justify-end gap-1" title={`${etiquetaDe(d)}: ${bs(valorDe(d))}`}>
          <span className="hidden text-[10px] font-bold group-hover:block">{bs(valorDe(d))}</span>
          <div className="animate-subir w-full origin-bottom rounded-t-lg bg-gradient-to-t from-ticket to-etiqueta transition-all group-hover:brightness-110" style={{ height: `${Math.max((valorDe(d) / max) * 100, 3)}%`, animationDelay: `${i * 40}ms` }} />
          <span className="text-[10px] font-semibold text-tinta/55">{etiquetaDe(d)}</span>
        </div>
      ))}
    </div></div>
  );
}

/** Lista de barras horizontales. */
export function BarrasH({ datos, nombreDe, valorDe, formato = String, tono = 'bg-menta' }) {
  const max = Math.max(...datos.map(valorDe), 1);
  return (
    <ul className="space-y-3">
      {datos.map((d, i) => (
        <li key={i}>
          <p className="mb-1 flex justify-between gap-2 text-sm"><span className="truncate font-semibold">{nombreDe(d)}</span><b className="whitespace-nowrap">{formato(valorDe(d))}</b></p>
          <div className="h-2.5 overflow-hidden rounded-full bg-tinta/10"><div className={`animate-trazo h-full origin-left rounded-full ${tono}`} style={{ width: `${(valorDe(d) / max) * 100}%` }} /></div>
        </li>
      ))}
    </ul>
  );
}

const COLORES = ['#ff6b35', '#0fa37a', '#ffc93c', '#14233a', '#2c4a75'];

/** Dona con leyenda. */
export function Dona({ datos, nombreDe, valorDe }) {
  const total = datos.reduce((s, d) => s + valorDe(d), 0) || 1;
  const inicios = datos.map((_, i) => datos.slice(0, i).reduce((s, d) => s + (valorDe(d) / total) * 100, 0));
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row">
      <svg viewBox="0 0 42 42" className="size-36 -rotate-90" role="img" aria-label="Gráfico de dona">
        <circle cx="21" cy="21" r="15.9" fill="none" stroke="#14233a10" strokeWidth="6" />
        {datos.map((d, i) => {
          const pct = (valorDe(d) / total) * 100;
          return <circle key={i} cx="21" cy="21" r="15.9" fill="none" stroke={COLORES[i % COLORES.length]} strokeWidth="6" strokeDasharray={`${pct} ${100 - pct}`} strokeDashoffset={-inicios[i]} />;
        })}
      </svg>
      <ul className="space-y-1.5 text-sm">
        {datos.map((d, i) => <li key={i} className="flex items-center gap-2"><i className="size-3 rounded-full" style={{ background: COLORES[i % COLORES.length] }} /><span className="font-semibold">{nombreDe(d)}</span><span className="text-tinta/60">{Math.round((valorDe(d) / total) * 100)}%</span></li>)}
      </ul>
    </div>
  );
}

export function Tarjeta({ titulo, children, className = '' }) {
  return (
    <section className={`animate-entrar min-w-0 rounded-3xl bg-white p-5 shadow-md ring-1 ring-tinta/10 ${className}`}>
      <h2 className="mb-4 flex flex-col items-center gap-1.5 text-center font-display text-lg font-extrabold">{titulo}<span aria-hidden="true" className="h-1 w-12 rounded-full bg-gradient-to-r from-ticket via-etiqueta to-menta" /></h2>
      {children}
    </section>
  );
}
