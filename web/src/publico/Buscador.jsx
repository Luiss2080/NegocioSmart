import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import Icono from '../componentes/Icono.jsx';
import Vacio from '../componentes/Vacio.jsx';
import Modal from '../panel/ui/Modal.jsx';
import { GRUPOS } from './navegacion.js';

const TODOS = GRUPOS.flatMap((g) => g.items.map((i) => ({ ...i, grupo: g.texto })));
const plano = (t) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

function Ventana({ onCerrar }) {
  const ir = useNavigate();
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const lista = TODOS.filter((i) => plano(`${i.titulo} ${i.texto} ${i.grupo}`).includes(plano(q)));
  const abrir = (i) => { ir(i.a); onCerrar(); };
  const teclas = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, lista.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    if (e.key === 'Enter' && lista[sel]) abrir(lista[sel]);
  };
  return (
    <Modal onCerrar={onCerrar} etiqueta="Buscar en la página" ancho="max-w-xl">
      <div className="toldo" aria-hidden="true" />
      <div className="p-4">
        <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} onKeyDown={teclas} aria-label="Buscar" placeholder="¿Qué quieres saber?" className="w-full rounded-xl border-2 border-tinta/10 bg-papel px-4 py-3 text-center font-semibold focus:border-ticket focus:outline-none" />
        <ul className="mt-3 max-h-80 overflow-y-auto">
          {lista.map((i, n) => (
            <li key={i.titulo}>
              <button type="button" onClick={() => abrir(i)} onMouseEnter={() => setSel(n)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${n === sel ? 'bg-ticket-claro' : ''}`}>
                <span className="grid size-10 place-items-center rounded-lg bg-tinta/10"><Icono nombre={i.icono} className="size-5" /></span>
                <span className="min-w-0 flex-1"><b className="block text-sm">{i.titulo}</b><span className="block text-xs text-tinta/60">{i.texto}</span></span>
              </button>
            </li>
          ))}
        </ul>
        {lista.length === 0 && <Vacio titulo="Sin resultados" texto="Prueba con «caja», «fiado» o «pedido»." />}
      </div>
    </Modal>
  );
}

/** Buscador de la web: botón en la cabecera y atajo Ctrl K. */
export default function Buscador() {
  const [abierto, setAbierto] = useState(false);
  useEffect(() => {
    const tecla = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setAbierto((a) => !a); } };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, []);
  return (
    <>
      <button type="button" onClick={() => setAbierto(true)} aria-label="Buscar (Ctrl K)" title="Buscar · Ctrl K" className="grid size-10 place-items-center rounded-full border-2 border-tinta/15 bg-white transition hover:border-ticket hover:text-ticket"><Icono nombre="Search" className="size-5" /></button>
      {abierto && createPortal(<Ventana onCerrar={() => setAbierto(false)} />, document.body)}
    </>
  );
}
