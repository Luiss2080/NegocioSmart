import { useEffect, useRef, useState } from 'react';
import Icono from '../../componentes/Icono.jsx';
import { IconoRed, REDES } from '../../componentes/Redes.jsx';
import Tico from '../Tico.jsx';
import { wa } from '../datos.js';
import { FAQ, RAPIDAS } from './preguntas.js';
import { useChat } from './useChat.js';

const Avatar = () => <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-papel ring-2 ring-ticket"><Tico className="size-8" /><i className="absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full bg-menta ring-2 ring-tinta" /></span>;

function Escribiendo() {
  return <p className="flex w-fit items-center gap-1 rounded-2xl bg-white px-4 py-3 shadow ring-1 ring-tinta/10" aria-label="Tico está escribiendo">{[0, 1, 2].map((i) => <i key={i} style={{ animationDelay: `${i * 160}ms` }} className="animate-latido size-2 rounded-full bg-ticket" />)}</p>;
}

/** Ventana del chat: dos columnas en escritorio (preguntas | respuesta) y pantalla completa en celular. */
export default function VentanaChat({ onCerrar }) {
  const { mensajes, escribiendo, actual, preguntar, siguiente, escribir, reiniciar } = useChat();
  const [texto, setTexto] = useState('');
  const fin = useRef(null);
  useEffect(() => { fin.current?.scrollIntoView({ block: 'end' }); }, [mensajes, escribiendo]);
  useEffect(() => {
    const tecla = (e) => { if (e.key === 'Escape') onCerrar(); };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [onCerrar]);

  const rapida = (r) => {
    if (r === 'Hablar por WhatsApp') window.open(wa('Hola, vi la web de NegocioSmart'), '_blank', 'noopener');
    else escribir(r);
  };
  const enviar = (e) => { e.preventDefault(); escribir(texto); setTexto(''); };

  return (
    <div role="dialog" aria-label="Chat con Tico" className="animate-entrar fixed inset-0 z-[60] flex flex-col overflow-hidden bg-tinta text-white shadow-2xl ring-1 ring-white/10 sm:inset-auto sm:bottom-24 sm:left-5 sm:h-[min(38rem,82vh)] sm:w-[min(58rem,calc(100vw-2.5rem))] sm:rounded-3xl">
      <header className="flex shrink-0 items-center gap-3 border-b border-white/10 bg-tinta-2 px-4 py-3">
        <Avatar />
        <div className="min-w-0 flex-1"><p className="truncate font-display font-extrabold leading-tight">Tico<span className="hidden sm:inline"> · NegocioSmart</span></p><p className="flex items-center gap-1.5 text-xs text-menta"><i className="size-2 rounded-full bg-menta" />en línea · <span className="truncate">asistente de ejemplo</span></p></div>
        <a href={wa('Hola, vi la web de NegocioSmart')} target="_blank" rel="noreferrer" aria-label="Seguir por WhatsApp" className="grid size-10 place-items-center rounded-full bg-[#25D366] text-white"><IconoRed red={REDES[1]} className="size-5" /></a>
        <button type="button" onClick={reiniciar} aria-label="Reiniciar la conversación" title="Reiniciar" className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white hover:text-tinta"><Icono nombre="RefreshCw" className="size-4" /></button>
        <button type="button" onClick={onCerrar} aria-label="Cerrar chat" className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white hover:text-tinta focus-visible:outline-2 focus-visible:outline-etiqueta"><Icono nombre="X" /></button>
      </header>
      <div className="grid min-h-0 flex-1 grid-cols-1 sm:grid-cols-[19rem_1fr]">
        <aside className="hidden min-h-0 overflow-y-auto border-r border-white/10 bg-tinta p-3 sm:block" aria-label="Preguntas frecuentes">
          <p className="mb-3 px-1 text-center text-xs font-bold uppercase tracking-widest text-etiqueta">Preguntas frecuentes</p>
          <ul className="space-y-2">
            {FAQ.map((f, i) => (
              <li key={f.id}><button type="button" onClick={() => preguntar(i)} aria-current={actual === i} className={`group flex w-full items-center gap-3 rounded-2xl border p-2.5 text-left transition focus-visible:outline-2 focus-visible:outline-etiqueta ${actual === i ? 'border-ticket bg-ticket/15' : 'border-white/10 bg-white/5 hover:border-ticket/60 hover:bg-white/10'}`}>
                <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${actual === i ? 'bg-ticket text-white' : 'bg-white/10 text-etiqueta'}`}><Icono nombre={f.icono} className="size-4" /></span>
                <span className="flex-1 text-sm font-semibold leading-snug">{f.pregunta}</span>
                <Icono nombre="ChevronRight" className="size-4 text-white/50 transition group-hover:translate-x-0.5" />
              </button></li>
            ))}
          </ul>
        </aside>
        <section className="flex min-h-0 min-w-0 flex-col bg-gradient-to-b from-tinta-2 to-tinta">
          <div className="flex shrink-0 gap-2 overflow-x-auto border-b border-white/10 p-2 sm:hidden" aria-label="Preguntas frecuentes">
            {FAQ.map((f, i) => <button key={f.id} type="button" onClick={() => preguntar(i)} className="flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold"><Icono nombre={f.icono} className="size-3.5 text-etiqueta" />{f.pregunta}</button>)}
          </div>
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {mensajes.map((m, i) => <p key={i} className={`w-fit max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.de === 'yo' ? 'ml-auto bg-ticket text-white' : 'bg-white text-tinta shadow'}`}>{m.texto}</p>)}
            {escribiendo && <Escribiendo />}
            <div ref={fin} />
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-white/10 px-4 py-2.5">
            <button type="button" onClick={siguiente} className="flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-xs font-extrabold uppercase tracking-wide hover:bg-white hover:text-tinta focus-visible:outline-2 focus-visible:outline-etiqueta">Siguiente pregunta<Icono nombre="ArrowRight" className="size-3.5" /></button>
            <a href={wa('Hola, vi la web de NegocioSmart')} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid size-9 place-items-center rounded-full border border-menta text-menta hover:bg-menta hover:text-white"><IconoRed red={REDES[1]} className="size-4" /></a>
            <a href="#demo" onClick={onCerrar} className="flex items-center gap-2 rounded-full bg-ticket px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-white hover:bg-ticket-osc"><Icono nombre="Sparkles" className="size-3.5" />Pedir demo</a>
          </div>
          <div className="shrink-0 border-t border-white/10 bg-tinta px-3 pb-3 pt-2">
            <div className="mb-2 flex flex-wrap justify-center gap-1.5">{RAPIDAS.map((r) => <button key={r} type="button" onClick={() => rapida(r)} className="rounded-full bg-menta/20 px-3 py-1 text-xs font-bold text-menta hover:bg-menta hover:text-white">{r}</button>)}</div>
            <form onSubmit={enviar} className="flex gap-2">
              <input value={texto} onChange={(e) => setTexto(e.target.value)} aria-label="Tu mensaje" placeholder="Escribe tu pregunta…" className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-ticket focus:outline-none" />
              <button aria-label="Enviar" className="grid size-11 place-items-center rounded-full bg-ticket text-white hover:bg-ticket-osc"><Icono nombre="Send" className="size-4" /></button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
