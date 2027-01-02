import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Icono from '../componentes/Icono.jsx';
import Redes from '../componentes/Redes.jsx';
import { useSesion } from '../lib/sesion.jsx';
import { Marca } from '../publico/Cabecera.jsx';
import { filtrarMenu } from './menu.js';
import { color } from './ui/colores.js';

/** Menú lateral: categorías plegables con subtítulo, árbol punteado, contadores y usuario abajo. */
export default function Sidebar({ contadores, abierto, onCerrar }) {
  const { usuario, puede, salir } = useSesion();
  const categorias = filtrarMenu(puede);
  const [cerradas, setCerradas] = useState({});
  const [plegado, setPlegado] = useState(false);
  const alternar = (id) => setCerradas((c) => ({ ...c, [id]: !c[id] }));

  return (
    <>
      {abierto && <button type="button" aria-label="Cerrar menú" onClick={onCerrar} className="fixed inset-0 z-40 bg-tinta/60 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex flex-col gap-3 [&>*]:shrink-0 overflow-y-auto bg-papel-2 p-3 shadow-2xl transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:shadow-none ${plegado ? 'w-[4.75rem]' : 'w-72'} ${abierto ? 'translate-x-0' : '-translate-x-full'}`} aria-label="Menú principal">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-tinta to-tinta-3 p-3 text-white">
          <div className="fondo-puntos absolute inset-0 text-white/10" />
          <span aria-hidden="true" className="animate-brillo absolute inset-y-0 left-0 w-10 bg-white/10" />
          <div className="relative flex items-center justify-between gap-2">
            {plegado ? <Icono nombre="ReceiptText" className="mx-auto size-6 text-ticket" /> : <Marca claro />}
            <button type="button" onClick={() => setPlegado(!plegado)} aria-label={plegado ? 'Ampliar menú' : 'Plegar menú'} className="hidden size-8 place-items-center rounded-lg bg-white/15 hover:bg-white/25 lg:grid"><Icono nombre={plegado ? 'ChevronRight' : 'ChevronLeft'} className="size-4" /></button>
          </div>
        </div>
        <nav className="flex-1 space-y-2 [&>*]:shrink-0">
          {categorias.map((c) => {
            const t = color(c.tono);
            const cerrada = cerradas[c.id];
            return (
              <div key={c.id} className="rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-tinta/5">
                <button type="button" onClick={() => alternar(c.id)} aria-expanded={!cerrada} className="flex w-full items-center gap-3 rounded-xl p-1.5 text-left hover:bg-papel">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${t.panel}`}><Icono nombre={c.icono} className="size-5" /></span>
                  {!plegado && <><span className="min-w-0 flex-1"><b className="block font-display text-sm leading-tight">{c.titulo}</b><span className="block truncate text-[11px] text-tinta/55">{c.subtitulo}</span></span>
                    <Icono nombre="ChevronDown" className={`size-4 text-tinta/50 transition ${cerrada ? '-rotate-90' : ''}`} /></>}
                </button>
                {!cerrada && (
                  <ul className={`animate-entrar mt-1 space-y-0.5 ${plegado ? '' : 'ml-5 border-l-2 border-dotted border-tinta/20 pl-2'}`}>
                    {c.modulos.map((m) => (
                      <li key={m.ruta}>
                        <NavLink to={`/panel/${m.ruta}`} end onClick={onCerrar} title={m.titulo}
                          className={({ isActive }) => `group flex items-center gap-2.5 rounded-lg border-l-4 px-2 py-1.5 text-sm font-semibold transition ${isActive ? `${t.borde} bg-papel text-tinta` : 'border-transparent text-tinta/70 hover:bg-papel'} ${plegado ? 'justify-center' : ''}`}>
                          {({ isActive }) => (<>
                          <span className={`grid size-7 shrink-0 place-items-center rounded-lg transition group-hover:-rotate-6 group-hover:scale-110 ${isActive ? t.solido : t.suave}`}><Icono nombre={m.icono} className="size-4" /></span>
                          {!plegado && <><span className="flex-1 truncate">{m.titulo}</span>
                            {m.contador && contadores?.[m.contador] != null && <span className="rounded-full bg-tinta/10 px-2 py-0.5 text-[11px] font-bold">{contadores[m.contador]}</span>}</>}
                          </>)}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
        {!plegado && <div className="rounded-2xl bg-white p-3 text-center ring-1 ring-tinta/5"><Redes tema="oscuro" tamano="size-8" /><p className="mt-1 text-[10px] text-tinta/50">Perfiles de ejemplo</p></div>}
        <div className="rounded-2xl bg-white p-3 ring-1 ring-tinta/5">
          <div className={`flex items-center gap-3 ${plegado ? 'justify-center' : ''}`}>
            <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-ticket font-display font-extrabold text-white">{usuario?.nombre?.[0]}<i className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-menta ring-2 ring-white" /></span>
            {!plegado && <span className="min-w-0"><b className="block truncate text-sm">{usuario?.nombre}</b><span className="text-xs text-tinta/55">{usuario?.rol_etiqueta}</span></span>}
          </div>
          <button type="button" onClick={salir} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-tinta py-2.5 text-sm font-bold text-white hover:bg-ticket-osc"><Icono nombre="LogOut" className="size-4" />{!plegado && 'Cerrar sesión'}</button>
        </div>
      </aside>
    </>
  );
}
