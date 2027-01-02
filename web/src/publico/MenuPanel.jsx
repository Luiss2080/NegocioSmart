import { Link } from 'react-router-dom';
import Icono from '../componentes/Icono.jsx';
import { wa } from './datos.js';

/** Panel desplegable de un grupo del header: ítems con icono y descripción corta. */
export default function MenuPanel({ grupo, onElegir }) {
  return (
    <div role="menu" aria-label={grupo.texto} className="animate-entrar absolute left-1/2 top-full z-50 w-[34rem] max-w-[92vw] -translate-x-1/2 pt-3">
      <div className="relative overflow-hidden rounded-3xl bg-white p-3 shadow-2xl shadow-tinta/25 ring-1 ring-tinta/10">
        <span aria-hidden="true" className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-papel ring-1 ring-tinta/10" />
        <div className="fondo-puntos pointer-events-none absolute inset-0 text-ticket/[0.07]" />
        <p className="relative px-3 pb-2 pt-1 text-center font-display text-xs font-bold uppercase tracking-widest text-ticket-osc">{grupo.titulo} <span className="ml-1 rounded-full bg-tinta/10 px-2 py-0.5 font-mono text-[10px] text-tinta/60">{grupo.items.length}</span></p>
        <ul className="relative grid gap-1 sm:grid-cols-2">
          {grupo.items.map((it, i) => (
            <li key={it.titulo} style={{ animationDelay: `${i * 40}ms` }} className="animate-entrar">
              <Link role="menuitem" to={it.a} onClick={onElegir} className="group flex items-center gap-3 rounded-2xl p-3 transition hover:bg-papel focus-visible:outline-2 focus-visible:outline-ticket">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ticket-claro text-ticket-osc transition group-hover:scale-110 group-hover:bg-ticket group-hover:text-white"><Icono nombre={it.icono} className="size-5" /></span>
                <span className="min-w-0"><b className="block font-display text-sm">{it.titulo}</b><span className="block text-xs leading-snug text-tinta/60">{it.texto}</span></span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="relative mt-2 flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-ticket-claro via-etiqueta-claro to-menta-claro px-4 py-2.5">
          <p className="flex items-center gap-2 text-xs font-semibold text-tinta/70"><i className="animate-latido size-2 rounded-full bg-menta" />Funciona sin internet</p>
          <a href={wa('Hola, quiero una demo de NegocioSmart')} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-full bg-tinta px-4 py-1.5 text-xs font-bold text-white hover:bg-ticket-osc">Pedir demo<Icono nombre="ArrowRight" className="size-3.5" /></a>
        </div>
      </div>
    </div>
  );
}
