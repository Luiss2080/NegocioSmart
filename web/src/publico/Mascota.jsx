import { useEffect, useRef, useState } from 'react';
import Icono from '../componentes/Icono.jsx';
import { IconoRed, REDES } from '../componentes/Redes.jsx';
import { api } from '../lib/api.js';
import { wa } from './datos.js';

const SUGERENCIAS = ['¿Cuánto cuesta?', '¿Funciona sin internet?', '¿Cómo es el cierre de caja?'];

function Tico({ className = 'size-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M14 6h36v50l-6-4-6 4-6-4-6 4-6-4-6 4z" fill="#fff7e8" stroke="#14233a" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="25" cy="24" r="4" fill="#14233a" /><circle cx="39" cy="24" r="4" fill="#14233a" />
      <circle cx="26" cy="23" r="1.3" fill="#fff" /><circle cx="40" cy="23" r="1.3" fill="#fff" />
      <path d="M24 34q8 8 16 0" fill="none" stroke="#ff6b35" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="19" cy="31" r="3" fill="#ffc93c" opacity=".7" /><circle cx="45" cy="31" r="3" fill="#ffc93c" opacity=".7" />
    </svg>
  );
}

/** Mascota «Tico» con chat en ventana (izquierda) y botón de WhatsApp (derecha). */
export default function Mascota() {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState([{ de: 'tico', texto: 'Hola, soy Tico. Te cuento de precios, caja o inventario. ¿Qué quieres saber?' }]);
  const [texto, setTexto] = useState('');
  const fin = useRef(null);

  useEffect(() => { fin.current?.scrollIntoView({ block: 'end' }); }, [mensajes, abierto]);
  useEffect(() => {
    const cerrar = (e) => { if (e.key === 'Escape') setAbierto(false); };
    window.addEventListener('keydown', cerrar);
    return () => window.removeEventListener('keydown', cerrar);
  }, []);

  const enviar = async (valor) => {
    const t = (valor ?? texto).trim();
    if (!t) return;
    setTexto('');
    setMensajes((m) => [...m, { de: 'yo', texto: t }]);
    try {
      const r = await api('/publico/chat', { metodo: 'POST', cuerpo: { mensaje: t } });
      setMensajes((m) => [...m, { de: 'tico', texto: r.respuesta }]);
    } catch {
      setMensajes((m) => [...m, { de: 'tico', texto: 'No puedo responder ahora. Escríbenos por WhatsApp y te atendemos.' }]);
    }
  };

  return (
    <>
      {abierto && (
        <div role="dialog" aria-label="Chat con Tico" className="animate-entrar fixed bottom-24 left-3 z-50 flex max-h-[min(30rem,70vh)] w-[calc(100vw-1.5rem)] max-w-sm flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-tinta/15 sm:left-5">
          <div className="flex items-center gap-3 bg-tinta px-4 py-3 text-white">
            <span className="grid size-10 place-items-center rounded-full bg-papel"><Tico className="size-8" /></span>
            <div className="flex-1"><p className="font-display font-bold leading-tight">Tico</p><p className="text-xs text-menta">En línea · asistente de ejemplo</p></div>
            <button type="button" onClick={() => setAbierto(false)} aria-label="Cerrar chat" className="grid size-8 place-items-center rounded-lg hover:bg-white/15"><Icono nombre="X" className="size-4" /></button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto bg-papel px-4 py-4" aria-live="polite">
            {mensajes.map((m, i) => (
              <p key={i} className={`w-fit max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${m.de === 'yo' ? 'ml-auto bg-ticket text-white' : 'bg-white shadow ring-1 ring-tinta/10'}`}>{m.texto}</p>
            ))}
            <div ref={fin} />
          </div>
          <div className="flex flex-wrap justify-center gap-2 border-t border-tinta/10 bg-white px-3 pt-3">
            {SUGERENCIAS.map((s) => <button key={s} type="button" onClick={() => enviar(s)} className="rounded-full bg-menta-claro px-3 py-1 text-xs font-bold text-menta-osc hover:bg-menta hover:text-white">{s}</button>)}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); enviar(); }} className="flex gap-2 bg-white p-3">
            <input value={texto} onChange={(e) => setTexto(e.target.value)} aria-label="Tu mensaje" placeholder="Escribe tu pregunta"
              className="min-w-0 flex-1 rounded-xl border-2 border-tinta/10 px-3 py-2 text-sm focus:border-ticket focus:outline-none" />
            <button aria-label="Enviar" className="grid size-10 place-items-center rounded-xl bg-ticket text-white hover:bg-ticket-osc"><Icono nombre="Send" className="size-4" /></button>
          </form>
        </div>
      )}
      <button type="button" onClick={() => setAbierto(!abierto)} aria-label={abierto ? 'Cerrar el chat' : 'Abrir el chat con Tico'} aria-expanded={abierto}
        className="animate-latido fixed bottom-4 left-3 z-50 grid size-16 place-items-center rounded-full bg-papel shadow-xl ring-4 ring-ticket sm:left-5">
        <Tico className="size-12" />
      </button>
      <a href={wa('Hola, vi la web de NegocioSmart')} aria-label="Escribir por WhatsApp" target="_blank" rel="noreferrer"
        className="animate-latido fixed bottom-4 right-3 z-50 grid size-16 place-items-center rounded-full bg-[#25D366] text-white shadow-xl sm:right-5">
        <IconoRed red={REDES[1]} className="size-8" />
      </a>
    </>
  );
}
