import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icono from '../componentes/Icono.jsx';
import Redes from '../componentes/Redes.jsx';
import { useSesion } from '../lib/sesion.jsx';

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

function Reloj() {
  const [ahora, setAhora] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setAhora(new Date()), 30000); return () => clearInterval(t); }, []);
  const b = new Date(ahora.getTime() - 4 * 3600000);
  const dd = String(b.getUTCDate()).padStart(2, '0'); const mm = String(b.getUTCMonth() + 1).padStart(2, '0');
  const h = `${String(b.getUTCHours()).padStart(2, '0')}:${String(b.getUTCMinutes()).padStart(2, '0')}`;
  return <span className="hidden items-center gap-2 text-xs font-semibold text-tinta/70 xl:flex"><Icono nombre="Clock" className="size-4 text-ticket" />{DIAS[b.getUTCDay()]} {dd}/{mm}/{b.getUTCFullYear()} · {h} (Bolivia)</span>;
}

/** Barra superior: borde de color, menú móvil, buscador Ctrl K, accesos rápidos, redes y hora. */
export default function Topbar({ onMenu, onBuscar }) {
  const { puede } = useSesion();
  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-t-4 border-ticket bg-white/90 px-3 py-2.5 shadow-sm backdrop-blur sm:px-5">
      <button type="button" onClick={onMenu} aria-label="Abrir menú" className="grid size-10 place-items-center rounded-xl bg-tinta text-white lg:hidden"><Icono nombre="Menu" /></button>
      <span className="hidden items-center gap-2 font-display font-extrabold md:flex"><Icono nombre="Store" className="size-5 text-ticket" />Panel de control</span>
      <button type="button" onClick={onBuscar} className="mx-auto flex min-w-0 max-w-md flex-1 items-center gap-2 rounded-xl border-2 border-tinta/10 bg-papel px-3 py-2 text-left text-sm text-tinta/60 hover:border-ticket">
        <Icono nombre="Search" className="size-4 shrink-0 text-ticket" /><span className="flex-1 truncate">Buscar módulo…</span><kbd className="hidden rounded bg-white px-1.5 py-0.5 text-xs font-bold ring-1 ring-tinta/15 sm:block">Ctrl K</kbd>
      </button>
      <div className="hidden items-center gap-2 md:flex">
        {puede('caja', 'w') && <Link to="/panel/caja" className="flex items-center gap-1.5 rounded-xl bg-menta px-3 py-2 text-sm font-bold text-white hover:bg-menta-osc"><Icono nombre="ShoppingCart" className="size-4" />Cobrar</Link>}
        {puede('productos') && <Link to="/panel/productos" className="flex items-center gap-1.5 rounded-xl bg-etiqueta px-3 py-2 text-sm font-bold hover:brightness-95"><Icono nombre="Package" className="size-4" />Productos</Link>}
      </div>
      <div className="hidden 2xl:block"><Redes tema="oscuro" tamano="size-8" centrado={false} /></div>
      <Reloj />
    </header>
  );
}
