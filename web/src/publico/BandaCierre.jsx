import { useEffect, useState } from 'react';
import Icono from '../componentes/Icono.jsx';
import { IconoRed, REDES } from '../componentes/Redes.jsx';
import Tico from './Tico.jsx';
import { wa } from './datos.js';

const FRASES = ['cobrar sin calculadora ni cuaderno…', 'saber qué producto se me está acabando…', 'cuadrar mi caja al centavo todos los días…', 'ver cuánto gano de verdad cada mes…'];

/** Banda de cierre «completa la frase»: el campo cambia solo y envía el mensaje por WhatsApp. */
export default function BandaCierre() {
  const [i, setI] = useState(0);
  const [texto, setTexto] = useState('');
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % FRASES.length), 3200);
    return () => clearInterval(t);
  }, []);
  const enviar = (e) => {
    e.preventDefault();
    window.open(wa(`Hola, necesito ${texto.trim() || FRASES[i].replace('…', '')}`), '_blank', 'noopener');
  };
  return (
    <section id="contacto" className="relative isolate overflow-hidden bg-gradient-to-br from-tinta via-tinta-2 to-tinta px-4 pb-14 pt-16 sm:px-6">
      <div className="fondo-cuadricula absolute inset-0 -z-10 text-white/[0.04]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ticket to-transparent" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="text-center lg:text-left">
          <h2 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            Cuéntanos tu tienda.<br /><span className="text-etiqueta">Armamos tu caja.</span>
          </h2>
          <p className="mt-3 text-white/75">Completa la frase y seguimos la charla por WhatsApp.</p>
        </div>
        <form onSubmit={enviar} className="relative mt-6 lg:mt-0">
          <span className="animate-flotar absolute -top-10 left-8 z-10 grid size-14 place-items-center rounded-full bg-papel ring-4 ring-ticket"><Tico className="size-10" /></span>
          <div className="flex flex-col gap-3 rounded-3xl border-2 border-ticket/60 bg-tinta-2/80 p-2 shadow-2xl shadow-black/30 backdrop-blur sm:flex-row sm:items-center sm:rounded-full">
            <label className="flex min-w-0 flex-1 items-center gap-2 px-4 py-2 sm:py-0">
              <b className="font-display text-etiqueta">Necesito</b>
              <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder={FRASES[i]} aria-label="Completa la frase: Necesito…" className="min-w-0 flex-1 bg-transparent py-2 text-white placeholder:text-white/55 focus:outline-none" />
            </label>
            <button className="flex items-center justify-center gap-2 rounded-full bg-menta px-6 py-3 font-bold text-white transition hover:bg-menta-osc focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <IconoRed red={REDES[1]} className="size-5" />Enviar por WhatsApp<Icono nombre="ArrowRight" className="size-4" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
