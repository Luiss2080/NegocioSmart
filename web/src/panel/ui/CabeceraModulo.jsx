import { Link } from 'react-router-dom';
import Icono from '../../componentes/Icono.jsx';

/** Encabezado del módulo (130-180 px): miga, icono, título centrado y acciones a la derecha. */
export default function CabeceraModulo({ grupo, icono, antetitulo, titulo, resalte, texto, acciones }) {
  return (
    <header className="relative isolate mb-6 min-h-[8.5rem] overflow-hidden rounded-3xl bg-gradient-to-br from-tinta via-tinta-2 to-tinta-3 px-5 py-5 text-white shadow-lg sm:px-8">
      <div className="fondo-cuadricula absolute inset-0 -z-10 text-white/[0.05]" />
      <div className="absolute -right-10 -top-16 -z-10 size-56 rounded-full bg-ticket/30 blur-3xl" />
      <nav aria-label="Miga de pan" className="flex flex-wrap items-center gap-1.5 text-xs text-white/70">
        <Link to="/panel" className="flex items-center gap-1 hover:text-white"><Icono nombre="Home" className="size-3.5" />Panel</Link>
        <Icono nombre="ChevronRight" className="size-3" /><span>{grupo}</span><Icono nombre="ChevronRight" className="size-3" /><b className="text-white">{titulo}</b>
      </nav>
      <div className="mt-3 grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-ticket shadow-lg shadow-ticket/40 lg:mx-0"><Icono nombre={icono} className="size-7" /></span>
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-etiqueta">{antetitulo}</p>
          <h1 className="font-display text-2xl font-extrabold sm:text-3xl">{titulo} <span className="text-etiqueta">{resalte}</span></h1>
          <p className="mx-auto mt-1 max-w-xl text-sm text-white/75">{texto}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2 lg:justify-end">{acciones}</div>
      </div>
    </header>
  );
}
