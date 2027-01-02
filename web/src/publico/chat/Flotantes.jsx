import { useEffect, useState } from 'react';
import { IconoRed, REDES } from '../../componentes/Redes.jsx';
import Tico from '../Tico.jsx';
import VentanaChat from './VentanaChat.jsx';
import VentanaWhatsApp from './VentanaWhatsApp.jsx';

const boton = 'fixed bottom-4 z-50 grid size-16 place-items-center rounded-full shadow-xl shadow-tinta/30 transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-etiqueta';

/** Mascota con globo de saludo (izquierda) y ventana de WhatsApp (derecha). */
export default function Flotantes() {
  const [abierta, setAbierta] = useState(null);
  const [saludo, setSaludo] = useState(false);
  const [visto, setVisto] = useState(() => sessionStorage.getItem('tico-visto') === '1');
  const [borrador, setBorrador] = useState('');

  useEffect(() => {
    if (visto) return undefined;
    const aparece = setTimeout(() => setSaludo(true), 2500);
    const seVa = setTimeout(() => setSaludo(false), 9000);
    return () => { clearTimeout(aparece); clearTimeout(seVa); };
  }, [visto]);

  const abrirChat = () => { sessionStorage.setItem('tico-visto', '1'); setVisto(true); setSaludo(false); setAbierta('chat'); };

  return (
    <>
      {abierta === 'chat' && <VentanaChat onCerrar={() => setAbierta(null)} />}
      {abierta === 'wa' && <VentanaWhatsApp mensaje={borrador} setMensaje={setBorrador} onCerrar={() => setAbierta(null)} />}
      {abierta !== 'chat' && (
        <>
          {saludo && <button type="button" onClick={abrirChat} className="animate-entrar fixed bottom-[5.6rem] left-3 z-50 hidden max-w-52 sm:block rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-left text-sm font-bold text-tinta shadow-xl ring-1 ring-tinta/10 sm:left-5">¡Hola! Soy Tico. ¿Cuadramos tu caja?</button>}
          <button type="button" onClick={abrirChat} aria-label="Abrir el chat con Tico" aria-expanded={false} className={`${boton} animate-latido left-3 bg-papel ring-4 ring-ticket hover:ring-etiqueta sm:left-5`}>
            <Tico className="size-12" sigue />
            {visto ? <i className="absolute bottom-0.5 right-0.5 size-4 rounded-full bg-menta ring-2 ring-papel" />
              : <i aria-label="1 mensaje nuevo" className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-ticket text-xs font-extrabold not-italic text-white ring-2 ring-papel">1</i>}
          </button>
        </>
      )}
      <button type="button" onClick={() => setAbierta(abierta === 'wa' ? null : 'wa')} aria-label="Escribir por WhatsApp" aria-expanded={abierta === 'wa'} className={`${boton} right-3 bg-[#25D366] text-white sm:right-5 ${abierta === 'chat' ? 'hidden' : ''}`}>
        <IconoRed red={REDES[1]} className="size-8" />
      </button>
    </>
  );
}
