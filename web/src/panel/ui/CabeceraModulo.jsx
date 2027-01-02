import { Link } from 'react-router-dom';
import Escena from '../../componentes/Escena.jsx';
import Icono from '../../componentes/Icono.jsx';

const ESCENAS = {
  LayoutDashboard: 'grafico', ShoppingCart: 'caja', ReceiptText: 'caja', Coins: 'billetes', History: 'billetes',
  Package: 'cajas', Layers: 'cajas', ClipboardList: 'camion', Truck: 'camion', Users: 'gente', UserCog: 'llaves',
  Settings: 'llaves', Activity: 'libreta', Wallet: 'libreta', PackagePlus: 'camion', ChartNoAxesCombined: 'grafico',
};

/** Encabezado del módulo: toldo de la tienda, miga, título resaltado, cuadro ilustrado y acciones. */
export default function CabeceraModulo({ grupo, icono, antetitulo, titulo, resalte, texto, acciones }) {
  return (
    <header className="animate-entrar relative isolate mb-6 overflow-hidden rounded-3xl bg-gradient-to-br from-tinta via-tinta-2 to-tinta-3 text-white shadow-xl shadow-tinta/25">
      <div className="toldo" aria-hidden="true" />
      <div className="fondo-cuadricula absolute inset-0 -z-10 text-white/[0.06]" />
      <div className="absolute -right-10 -top-16 -z-10 size-64 rounded-full bg-ticket/35 blur-3xl" />
      <div className="absolute -bottom-20 left-1/4 -z-10 size-56 rounded-full bg-menta/35 blur-3xl" />
      <span aria-hidden="true" className="animate-brillo absolute inset-y-0 left-0 -z-10 w-24 bg-white/[0.06]" />
      <div className="px-4 pb-5 pt-2 sm:px-8">
        <nav aria-label="Miga de pan" className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-white/70 lg:justify-start">
          <Link to="/panel" className="flex items-center gap-1 hover:text-white"><Icono nombre="Home" className="size-3.5" />Panel</Link>
          <Icono nombre="ChevronRight" className="size-3" /><span>{grupo}</span><Icono nombre="ChevronRight" className="size-3" /><b className="text-etiqueta">{titulo} {resalte}</b>
        </nav>
        <div className="mt-2 grid items-center gap-3 lg:grid-cols-[13rem_1fr_13rem]">
          <Escena tipo={ESCENAS[icono]} className="mx-auto hidden h-28 w-44 sm:block" />
          <div className="text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-etiqueta ring-1 ring-white/15"><Icono nombre={icono} className="size-3.5" />{antetitulo}</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              {titulo}{' '}
              <span className="relative inline-block text-etiqueta">{resalte}<span aria-hidden="true" className="animate-trazo absolute -bottom-1 left-0 h-1.5 w-full origin-left rounded-full bg-ticket" /></span>
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-sm text-white/75">{texto}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 lg:flex-col lg:items-end">{acciones}</div>
        </div>
      </div>
    </header>
  );
}
