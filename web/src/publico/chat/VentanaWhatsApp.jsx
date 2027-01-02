import { useEffect, useState } from 'react';
import Icono from '../../componentes/Icono.jsx';
import { IconoRed, REDES } from '../../componentes/Redes.jsx';
import { wa } from '../datos.js';

const CONSULTAS = [
  ['Store', 'Tengo una tienda de barrio', 'Hola, tengo una tienda de barrio y quiero ordenar mi caja e inventario.'],
  ['ShoppingCart', 'Tengo un minimarket', 'Hola, tengo un minimarket con varias cajas y quiero una demo.'],
  ['Wallet', 'Quiero ordenar el fiado', 'Hola, quiero dejar el cuaderno y llevar la libreta de fiado en el sistema.'],
  ['CircleDollarSign', 'Cotizar un plan', 'Hola, quiero cotizar un plan de NegocioSmart.'],
];

/** Ventana previa a WhatsApp: consultas del rubro, borrador editable y vista «así llega». */
export default function VentanaWhatsApp({ mensaje, setMensaje, onCerrar }) {
  const [escribiendo, setEscribiendo] = useState(true);
  useEffect(() => { const t = setTimeout(() => setEscribiendo(false), 800); return () => clearTimeout(t); }, []);
  useEffect(() => {
    const tecla = (e) => { if (e.key === 'Escape') onCerrar(); };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [onCerrar]);
  const listo = Boolean(mensaje.trim());
  const enviar = (e) => {
    e.preventDefault();
    if (!listo) return;
    window.open(wa(mensaje.trim()), '_blank', 'noopener,noreferrer');
    setMensaje('');
    onCerrar();
  };

  return (
    <div role="dialog" aria-label="Escribir por WhatsApp" className="animate-entrar fixed inset-x-2 bottom-2 z-[60] flex max-h-[85dvh] flex-col overflow-hidden rounded-3xl bg-papel text-tinta shadow-2xl ring-1 ring-tinta/15 sm:inset-x-auto sm:bottom-24 sm:right-5 sm:w-96">
      <header className="flex items-center gap-3 bg-gradient-to-r from-menta-osc to-menta px-4 py-3 text-white">
        <span className="grid size-11 place-items-center rounded-full bg-[#25D366]"><IconoRed red={REDES[1]} className="size-6" /></span>
        <div className="min-w-0 flex-1"><p className="font-display font-extrabold leading-tight">NegocioSmart</p><p className="text-xs text-white/80">{escribiendo ? 'escribiendo…' : 'WhatsApp · número de ejemplo'}</p></div>
        <button type="button" onClick={onCerrar} aria-label="Cerrar WhatsApp" className="grid size-9 place-items-center rounded-full bg-white/15 transition hover:rotate-90"><Icono nombre="X" className="size-4" /></button>
      </header>
      <div className="toldo shrink-0" aria-hidden="true" />
      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-3 py-3">
        {!escribiendo && (
          <>
            <p className="animate-entrar w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-sm shadow">Hola, vecino. ¿Sobre qué quieres consultar?</p>
            {CONSULTAS.map(([ic, t, texto], i) => (
              <button key={t} type="button" aria-pressed={mensaje === texto} onClick={() => setMensaje(texto)} style={{ animationDelay: `${i * 70}ms` }}
                className={`animate-entrar flex w-full items-center gap-3 rounded-2xl border-2 px-3 py-2 text-left text-sm font-bold transition ${mensaje === texto ? 'border-menta bg-menta-claro' : 'border-transparent bg-white hover:border-menta'}`}>
                <span className="grid size-8 place-items-center rounded-xl bg-menta-claro text-menta-osc"><Icono nombre={ic} className="size-4" /></span><span className="flex-1">{t}</span><Icono nombre="ChevronRight" className="size-4" />
              </button>
            ))}
            {listo && <p className="animate-entrar ml-auto w-fit max-w-[88%] break-words rounded-2xl rounded-br-md bg-[#d9fdd3] px-3.5 py-2 text-sm">{mensaje}<span className="block text-right text-[10px] font-bold text-tinta/55">Así llega a WhatsApp</span></p>}
          </>
        )}
      </div>
      <form onSubmit={enviar} className="flex shrink-0 gap-2 border-t border-tinta/10 bg-white p-3">
        <input value={mensaje} onChange={(e) => setMensaje(e.target.value)} aria-label="Tu mensaje de WhatsApp" placeholder="Escribe tu mensaje…" className="min-w-0 flex-1 rounded-full border border-tinta/20 px-4 py-2.5 text-sm focus:border-menta focus:outline-none" />
        <button disabled={!listo} aria-label="Abrir WhatsApp con este mensaje" className="grid size-11 place-items-center rounded-full bg-[#25D366] text-white disabled:bg-tinta/20"><Icono nombre="Send" className="size-4" /></button>
      </form>
    </div>
  );
}
