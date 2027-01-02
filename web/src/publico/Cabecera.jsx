import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icono from '../componentes/Icono.jsx';
import Redes from '../componentes/Redes.jsx';
import Buscador from './Buscador.jsx';
import CabeceraMovil from './CabeceraMovil.jsx';
import MenuPanel from './MenuPanel.jsx';
import { CONTACTO } from './datos.js';
import { ENLACES, GRUPOS } from './navegacion.js';

export function Marca({ claro = false }) {
  return (
    <span className="flex items-center gap-2 font-display text-xl font-extrabold">
      <span className="grid size-9 place-items-center rounded-xl bg-ticket text-white shadow-lg shadow-ticket/30">
        <Icono nombre="ReceiptText" className="size-5" />
      </span>
      <span className={claro ? 'text-white' : 'text-tinta'}>Negocio<span className="text-ticket">Smart</span></span>
    </span>
  );
}

/** Header pegajoso con grupos desplegables, botón redondo de ingreso y llamado principal. */
export default function Cabecera() {
  const [abierto, setAbierto] = useState(null);
  const [movil, setMovil] = useState(false);
  const [scroll, setScroll] = useState(false);
  const botones = useRef({});
  const temporizador = useRef(null);

  useEffect(() => {
    const alScroll = () => setScroll(window.scrollY > 40);
    window.addEventListener('scroll', alScroll, { passive: true });
    return () => window.removeEventListener('scroll', alScroll);
  }, []);
  useEffect(() => {
    if (!abierto) return undefined;
    const tecla = (e) => { if (e.key === 'Escape') { botones.current[abierto]?.focus(); setAbierto(null); } };
    document.addEventListener('keydown', tecla);
    return () => document.removeEventListener('keydown', tecla);
  }, [abierto]);
  useEffect(() => () => clearTimeout(temporizador.current), []);

  const abrir = (id) => {
    clearTimeout(temporizador.current);
    setAbierto(id);
  };
  const cerrarLuego = () => { clearTimeout(temporizador.current); temporizador.current = setTimeout(() => setAbierto(null), 160); };

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden bg-tinta text-xs text-white/80 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-1.5">
          <span className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><Icono nombre="Phone" className="size-3.5 text-etiqueta" />{CONTACTO.telefono}</span>
            <span className="flex items-center gap-1.5"><Icono nombre="Clock" className="size-3.5 text-etiqueta" />{CONTACTO.horario}</span>
          </span>
          <Redes tema="claro" tamano="size-7" centrado={false} />
        </div>
      </div>
      <nav aria-label="Principal" className={`border-b border-tinta/10 backdrop-blur transition-all duration-300 ${scroll ? 'bg-papel/95 py-1 shadow-lg shadow-tinta/10' : 'bg-papel/85 py-2'}`}>
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link to="/" aria-label="NegocioSmart, inicio" className="rounded-lg focus-visible:outline-2 focus-visible:outline-ticket"><Marca /></Link>
          <ul className="hidden items-center gap-0.5 lg:flex" onMouseLeave={cerrarLuego}>
            {GRUPOS.map((g) => (
              <li key={g.id} className="relative" onMouseEnter={() => abrir(g.id)}>
                <button ref={(el) => { botones.current[g.id] = el; }} type="button" aria-haspopup="menu" aria-expanded={abierto === g.id}
                  onClick={() => (abierto === g.id ? setAbierto(null) : abrir(g.id))} onFocus={() => abrir(g.id)}
                  className={`flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-ticket ${abierto === g.id ? 'bg-tinta/5 text-ticket-osc' : 'text-tinta/80 hover:bg-tinta/5'}`}>
                  {g.texto}<Icono nombre="ChevronDown" className={`size-4 transition ${abierto === g.id ? 'rotate-180' : ''}`} />
                </button>
                {abierto === g.id && <MenuPanel grupo={g} onElegir={() => setAbierto(null)} />}
              </li>
            ))}
            {ENLACES.map((e) => <li key={e.texto}><Link to={e.a} className="rounded-xl px-3 py-2 text-sm font-semibold text-tinta/80 transition hover:bg-tinta/5 focus-visible:outline-2 focus-visible:outline-ticket">{e.texto}</Link></li>)}
          </ul>
          <div className="flex items-center gap-2">
            <Buscador />
            <Link to="/ingresar" aria-label="Entrar al panel" title="Entrar al panel" className="grid size-10 place-items-center rounded-full border-2 border-tinta/15 bg-white transition hover:border-ticket hover:text-ticket focus-visible:outline-2 focus-visible:outline-ticket"><Icono nombre="User" className="size-5" /></Link>
            <Link to="/#demo" className="hidden items-center gap-2 rounded-full bg-ticket px-5 py-2.5 text-sm font-extrabold uppercase tracking-wide text-white shadow-lg shadow-ticket/30 transition hover:-translate-y-0.5 hover:bg-ticket-osc sm:flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ticket">
              <Icono nombre="Sparkles" className="size-4" />Demo gratis<Icono nombre="ArrowRight" className="size-4" />
            </Link>
            <button type="button" onClick={() => setMovil(true)} aria-label="Abrir menú" className="grid size-10 place-items-center rounded-xl bg-tinta text-white lg:hidden"><Icono nombre="Menu" /></button>
          </div>
        </div>
      </nav>
      <CabeceraMovil abierto={movil} onCerrar={() => setMovil(false)} />
    </header>
  );
}
