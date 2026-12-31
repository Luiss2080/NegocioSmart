import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icono from '../componentes/Icono.jsx';
import { useSesion } from '../lib/sesion.jsx';
import { filtrarMenu } from './menu.js';
import Modal from './ui/Modal.jsx';

/** Buscador de módulos con Ctrl K. */
export default function Paleta({ onCerrar }) {
  const ir = useNavigate();
  const { puede } = useSesion();
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef(null);
  const todos = useMemo(() => filtrarMenu(puede).flatMap((c) => c.modulos.map((m) => ({ ...m, grupo: c.titulo }))), [puede]);
  const lista = todos.filter((m) => `${m.titulo} ${m.grupo}`.toLowerCase().includes(q.toLowerCase()));
  useEffect(() => { input.current?.focus(); }, []);
  const abrir = (m) => { ir(`/panel/${m.ruta}`); onCerrar(); };
  const teclas = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, lista.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    if (e.key === 'Enter' && lista[sel]) abrir(lista[sel]);
  };
  return (
    <Modal onCerrar={onCerrar} etiqueta="Buscar en el panel" ancho="max-w-xl">
      <div className="p-4">
        <label className="relative block">
          <Icono nombre="Search" className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ticket" />
          <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} onKeyDown={teclas} placeholder="Ir a un módulo…" aria-label="Buscar módulo"
            className="w-full rounded-xl border-2 border-tinta/10 py-3 pl-12 pr-4 text-center font-semibold focus:border-ticket focus:outline-none" />
        </label>
        <ul className="mt-3 max-h-80 overflow-y-auto" role="listbox">
          {lista.map((m, i) => (
            <li key={m.ruta} role="option" aria-selected={i === sel}>
              <button type="button" onClick={() => abrir(m)} onMouseEnter={() => setSel(i)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${i === sel ? 'bg-ticket-claro' : ''}`}>
                <span className="grid size-9 place-items-center rounded-lg bg-tinta/10"><Icono nombre={m.icono} className="size-5" /></span>
                <b className="flex-1">{m.titulo}</b><span className="text-xs text-tinta/50">{m.grupo}</span>
              </button>
            </li>
          ))}
          {lista.length === 0 && <li className="py-6 text-center text-tinta/60">No encontramos ese módulo.</li>}
        </ul>
      </div>
    </Modal>
  );
}
