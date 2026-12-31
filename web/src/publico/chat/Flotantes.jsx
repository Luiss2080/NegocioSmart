import { useState } from 'react';
import { IconoRed, REDES } from '../../componentes/Redes.jsx';
import Tico from '../Tico.jsx';
import { wa } from '../datos.js';
import VentanaChat from './VentanaChat.jsx';

/** Botón de la mascota (abajo a la izquierda, con punto en línea) y botón de WhatsApp (derecha). */
export default function Flotantes() {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      {abierto && <VentanaChat onCerrar={() => setAbierto(false)} />}
      {!abierto && (
        <button type="button" onClick={() => setAbierto(true)} aria-label="Abrir el chat con Tico" aria-expanded={false}
          className="animate-latido group fixed bottom-4 left-3 z-50 grid size-16 place-items-center rounded-full bg-papel shadow-xl shadow-tinta/30 ring-4 ring-ticket transition hover:ring-etiqueta focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-etiqueta sm:left-5">
          <Tico className="size-12" />
          <i className="absolute bottom-0.5 right-0.5 size-4 rounded-full bg-menta ring-2 ring-papel" />
          <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-xl bg-tinta px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-lg transition group-hover:opacity-100 sm:block">¿Dudas? Pregúntale a Tico</span>
        </button>
      )}
      <a href={wa('Hola, vi la web de NegocioSmart')} aria-label="Escribir por WhatsApp" target="_blank" rel="noreferrer"
        className="animate-latido fixed bottom-4 right-3 z-50 grid size-16 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-tinta/30 transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-etiqueta sm:right-5">
        <IconoRed red={REDES[1]} className="size-8" />
      </a>
    </>
  );
}
