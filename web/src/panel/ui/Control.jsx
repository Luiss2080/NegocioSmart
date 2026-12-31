import { useEffect, useState } from 'react';
import Icono from '../../componentes/Icono.jsx';
import { api } from '../../lib/api.js';

function Selector({ filtro, valor, onChange }) {
  const [opciones, setOpciones] = useState(filtro.opciones || []);
  useEffect(() => {
    if (!filtro.opcionesDe) return;
    api(filtro.opcionesDe.ruta, { params: { por_pagina: 100 } }).then((r) => setOpciones(r.items.map((i) => ({ valor: i[filtro.opcionesDe.valor || 'id'], texto: i[filtro.opcionesDe.texto || 'nombre'] })))).catch(() => {});
  }, [filtro]);
  return (
    <select value={valor ?? ''} onChange={(e) => onChange(e.target.value)} aria-label={filtro.etiqueta} className="w-full rounded-xl border-2 border-tinta/10 bg-white py-2.5 pl-10 pr-3 font-semibold focus:border-ticket focus:outline-none">
      <option value="">Todos</option>
      {opciones.map((o) => <option key={o.valor} value={o.valor}>{o.texto}</option>)}
    </select>
  );
}

const Etq = ({ icono, texto: t, children }) => (
  <label className="block text-xs font-bold uppercase tracking-wider text-tinta/60">
    <span className="mb-1 block text-center">{t}</span>
    <span className="relative block"><Icono nombre={icono} className="pointer-events-none absolute left-3 top-1/2 z-10 size-4 -translate-y-1/2 text-ticket" />{children}</span>
  </label>
);

/** Bloque «Control de…»: filtros, «Ordenar por» real sobre toda la lista y botón Buscar. */
export default function Control({ titulo, texto, filtros = [], ordenes, params, onCambiar, onBuscar, onCopiar, onExportar, fechas }) {
  const campo = 'w-full rounded-xl border-2 border-tinta/10 bg-white py-2.5 pl-10 pr-3 font-semibold focus:border-ticket focus:outline-none';
  return (
    <section className="mb-6 rounded-3xl bg-white p-5 shadow-md ring-1 ring-tinta/10" aria-label={titulo}>
      <div className="mb-4 flex flex-col items-center justify-between gap-3 text-center lg:flex-row lg:text-left">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-menta-claro text-menta-osc"><Icono nombre="Filter" className="size-6" /></span>
          <div><h2 className="font-display text-lg font-extrabold">{titulo}</h2><p className="text-sm text-tinta/60">{texto}</p></div>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={onCopiar} className="flex items-center gap-2 rounded-xl border-2 border-tinta/15 px-3 py-2 text-sm font-bold hover:bg-tinta/5"><Icono nombre="Link2" className="size-4" />Copiar enlace</button>
          <button type="button" onClick={onExportar} className="flex items-center gap-2 rounded-xl border-2 border-tinta/15 px-3 py-2 text-sm font-bold hover:bg-tinta/5"><Icono nombre="FileDown" className="size-4" />Exportar</button>
        </div>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); onBuscar(); }} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <div className={fechas ? "" : "lg:col-span-2"}><Etq icono="Search" texto="Buscar"><input className={campo} placeholder="Escribe para buscar" value={params.q || ''} onChange={(e) => onCambiar({ q: e.target.value })} /></Etq></div>
        {filtros.map((f) => <Etq key={f.param} icono={f.icono} texto={f.etiqueta}><Selector filtro={f} valor={params[f.param]} onChange={(v) => onCambiar({ [f.param]: v })} /></Etq>)}
        {fechas && (
          <>
            <Etq icono="CalendarDays" texto="Desde"><input type="date" className={campo} value={params.desde || ''} onChange={(e) => onCambiar({ desde: e.target.value })} /></Etq>
            <Etq icono="CalendarDays" texto="Hasta"><input type="date" className={campo} value={params.hasta || ''} onChange={(e) => onCambiar({ hasta: e.target.value })} /></Etq>
          </>
        )}
        <div className="lg:col-span-2"><Etq icono="ArrowDownUp" texto="Ordenar por">
          <select className={campo} aria-label="Ordenar por" value={`${params.orden}|${params.dir}`} onChange={(e) => { const [orden, dir] = e.target.value.split('|'); onCambiar({ orden, dir }); }}>
            {ordenes.flatMap((o) => [[o, 'asc', o.asc || 'A → Z'], [o, 'desc', o.desc || 'Z → A']]).map(([o, d, t]) => <option key={`${o.id}|${d}`} value={`${o.id}|${d}`}>{o.etiqueta}: {t}</option>)}
          </select>
        </Etq></div>
        <button className="flex items-center justify-center gap-2 justify-self-center rounded-xl bg-tinta px-10 py-2.5 font-bold text-white transition hover:bg-tinta-3 sm:col-span-2 lg:col-span-full"><Icono nombre="Search" className="size-4" />Buscar</button>
      </form>
    </section>
  );
}
