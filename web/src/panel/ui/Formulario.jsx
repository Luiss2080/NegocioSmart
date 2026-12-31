import { useEffect, useState } from 'react';
import Icono from '../../componentes/Icono.jsx';
import { api } from '../../lib/api.js';

function Selector({ campo, valor, onChange }) {
  const [opciones, setOpciones] = useState(campo.opciones || []);
  useEffect(() => {
    if (!campo.opcionesDe) return;
    api(campo.opcionesDe, { params: { por_pagina: 100 } }).then((r) => setOpciones(r.items.map((i) => ({ valor: i.id, texto: i.nombre })))).catch(() => {});
  }, [campo]);
  return (
    <select value={valor ?? ''} onChange={(e) => onChange(e.target.value === '' ? null : (campo.numero ? Number(e.target.value) : e.target.value))} className="w-full rounded-xl border-2 border-tinta/10 bg-white py-2.5 pl-10 pr-3 font-semibold focus:border-ticket focus:outline-none">
      {!campo.requerido && <option value="">Sin elegir</option>}
      {opciones.map((o) => <option key={o.valor} value={o.valor}>{o.texto}</option>)}
    </select>
  );
}

/** Formulario generado desde la definición de campos del módulo. */
export default function Formulario({ campos, valores, onChange, errores = {} }) {
  const cls = 'w-full rounded-xl border-2 border-tinta/10 bg-white py-2.5 pl-10 pr-3 font-semibold focus:border-ticket focus:outline-none';
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {campos.map((c) => (
        <label key={c.clave} className={`block ${c.ancho === 'completo' ? 'sm:col-span-2' : ''}`}>
          <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-tinta/60">{c.etiqueta}{c.requerido && <span className="text-ticket"> *</span>}</span>
          <span className="relative block">
            <Icono nombre={c.icono} className="pointer-events-none absolute left-3 top-1/2 z-10 size-4 -translate-y-1/2 text-ticket" />
            {c.tipo === 'select' ? <Selector campo={c} valor={valores[c.clave]} onChange={(v) => onChange(c.clave, v)} /> : (
              <input className={cls} type={c.tipo || 'text'} step={c.paso} min={c.min} placeholder={c.ayuda} value={valores[c.clave] ?? ''}
                onChange={(e) => onChange(c.clave, c.tipo === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value)} />
            )}
          </span>
          {errores[c.clave] && <span className="mt-1 block text-xs font-semibold text-ticket-osc">{errores[c.clave]}</span>}
        </label>
      ))}
    </div>
  );
}
