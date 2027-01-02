import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import Icono from '../componentes/Icono.jsx';
import Redes from '../componentes/Redes.jsx';
import { ENLACES, GRUPOS } from './navegacion.js';
import { wa } from './datos.js';

/** Cajón del celular: grupos plegables, llamado principal, ingreso y redes. */
export default function CabeceraMovil({ abierto, onCerrar }) {
  const [grupo, setGrupo] = useState(null);
  useEffect(() => {
    if (!abierto) return undefined;
    const tecla = (e) => { if (e.key === 'Escape') onCerrar(); };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [abierto, onCerrar]);
  if (!abierto) return null;
  return createPortal(
    <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Menú">
      <button type="button" aria-label="Cerrar menú" onClick={onCerrar} className="absolute inset-0 bg-tinta/70 backdrop-blur-sm" />
      <div className="animate-entrar absolute inset-y-0 right-0 flex w-[min(22rem,92vw)] flex-col overflow-y-auto bg-papel shadow-2xl">
        <div className="toldo shrink-0" aria-hidden="true" />
        <div className="flex items-center justify-between border-b border-tinta/10 p-4">
          <b className="font-display text-lg">Menú</b>
          <button type="button" onClick={onCerrar} aria-label="Cerrar" className="grid size-10 place-items-center rounded-xl bg-tinta text-white"><Icono nombre="X" /></button>
        </div>
        <ul className="flex-1 space-y-2 p-4">
          {GRUPOS.map((g) => (
            <li key={g.id} className="overflow-hidden rounded-2xl bg-white ring-1 ring-tinta/10">
              <button type="button" aria-expanded={grupo === g.id} onClick={() => setGrupo(grupo === g.id ? null : g.id)} className="flex w-full items-center justify-between px-4 py-3.5 font-display font-bold">
                {g.texto}<Icono nombre="ChevronDown" className={`size-5 text-ticket transition ${grupo === g.id ? 'rotate-180' : ''}`} />
              </button>
              {grupo === g.id && (
                <ul className="animate-entrar space-y-1 border-t border-tinta/10 p-2">
                  {g.items.map((it) => (
                    <li key={it.titulo}><Link to={it.a} onClick={onCerrar} className="flex items-center gap-3 rounded-xl p-2.5 active:bg-papel">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-ticket-claro text-ticket-osc"><Icono nombre={it.icono} className="size-5" /></span>
                      <span><b className="block text-sm">{it.titulo}</b><span className="text-xs text-tinta/60">{it.texto}</span></span>
                    </Link></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          {ENLACES.map((e) => <li key={e.texto}><Link to={e.a} onClick={onCerrar} className="block rounded-2xl bg-white px-4 py-3.5 font-display font-bold ring-1 ring-tinta/10">{e.texto}</Link></li>)}
        </ul>
        <div className="space-y-3 border-t border-tinta/10 p-4">
          <a href={wa('Hola, quiero una demo de NegocioSmart')} className="flex items-center justify-center gap-2 rounded-xl bg-ticket py-3 font-bold text-white"><Icono nombre="Sparkles" className="size-5" />Pedir demo gratis</a>
          <Link to="/ingresar" onClick={onCerrar} className="flex items-center justify-center gap-2 rounded-xl border-2 border-tinta py-3 font-bold"><Icono nombre="Lock" className="size-4" />Entrar al panel</Link>
          <Redes tema="oscuro" />
        </div>
      </div>
    </div>,
    document.body,
  );
}
