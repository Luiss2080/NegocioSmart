import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icono from '../componentes/Icono.jsx';
import Redes from '../componentes/Redes.jsx';
import { CONTACTO, NAV, wa } from './datos.js';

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

export default function Cabecera() {
  const [abierto, setAbierto] = useState(false);
  return (
    <header className="sticky top-0 z-40">
      <div className="hidden bg-tinta text-xs text-white/80 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2">
          <span className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><Icono nombre="Phone" className="size-3.5 text-etiqueta" />{CONTACTO.telefono}</span>
            <span className="flex items-center gap-1.5"><Icono nombre="Clock" className="size-3.5 text-etiqueta" />{CONTACTO.horario}</span>
            <span className="flex items-center gap-1.5"><Icono nombre="MapPin" className="size-3.5 text-etiqueta" />Santa Cruz de la Sierra</span>
          </span>
          <Redes tema="claro" tamano="size-7" centrado={false} />
        </div>
      </div>
      <nav className="border-b border-tinta/10 bg-papel/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#inicio" aria-label="NegocioSmart, inicio"><Marca /></a>
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <li key={n.href}><a href={n.href} className="rounded-lg px-3 py-2 text-sm font-semibold text-tinta/80 transition hover:bg-tinta/5 hover:text-ticket-osc">{n.texto}</a></li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <Link to="/ingresar" className="hidden items-center gap-2 rounded-xl border-2 border-tinta px-4 py-2 text-sm font-bold transition hover:bg-tinta hover:text-white sm:flex">
              <Icono nombre="Lock" className="size-4" />Entrar al panel
            </Link>
            <a href={wa('Hola, quiero una demo de NegocioSmart')} className="hidden items-center gap-2 rounded-xl bg-menta px-4 py-2 text-sm font-bold text-white transition hover:bg-menta-osc md:flex">
              <Icono nombre="MessageCircle" className="size-4" />WhatsApp
            </a>
            <button type="button" onClick={() => setAbierto(!abierto)} aria-expanded={abierto} aria-label="Abrir menú"
              className="grid size-10 place-items-center rounded-xl bg-tinta text-white lg:hidden">
              <Icono nombre={abierto ? 'X' : 'Menu'} />
            </button>
          </div>
        </div>
        {abierto && (
          <div className="border-t border-tinta/10 bg-papel px-4 pb-5 lg:hidden">
            <ul className="grid gap-1 py-3">
              {NAV.map((n) => (
                <li key={n.href}><a onClick={() => setAbierto(false)} href={n.href} className="block rounded-lg px-3 py-3 text-center font-semibold hover:bg-tinta/5">{n.texto}</a></li>
              ))}
            </ul>
            <Link to="/ingresar" className="flex items-center justify-center gap-2 rounded-xl bg-tinta py-3 font-bold text-white"><Icono nombre="Lock" className="size-4" />Entrar al panel</Link>
          </div>
        )}
      </nav>
    </header>
  );
}
