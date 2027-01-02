import { Link } from 'react-router-dom';
import Icono from '../componentes/Icono.jsx';
import Redes from '../componentes/Redes.jsx';
import BandaCierre from './BandaCierre.jsx';
import { Marca } from './Cabecera.jsx';
import FichaContacto from './FichaContacto.jsx';
import { MODULOS, wa } from './datos.js';

const EMPRESA = [
  { icono: 'BadgeCheck', texto: 'Cómo empezar', a: '/#como' }, { icono: 'CircleDollarSign', texto: 'Planes', a: '/#planes' },
  { icono: 'CircleHelp', texto: 'Preguntas', a: '/#preguntas' }, { icono: 'Users', texto: 'Casos de uso', a: '/#casos' },
  { icono: 'LayoutDashboard', texto: 'Panel de ejemplo', a: '/ingresar' }, { icono: 'MessageCircle', texto: 'Contacto', a: '/#contacto' },
];
const LEGALES = [['Privacidad', '/privacidad'], ['Términos', '/terminos'], ['Cookies', '/cookies']];

const Titulo = ({ children }) => (
  <h3 className="mb-5 flex items-center justify-center gap-2 font-display text-sm font-extrabold uppercase tracking-widest text-white">
    <i className="size-2 rounded-full bg-ticket" />{children}
  </h3>
);
const Ficha = ({ icono, texto, a }) => (
  <li>
    <Link to={a} className="group flex items-center gap-3 rounded-xl p-1.5 text-sm text-white/80 transition hover:text-white focus-visible:outline-2 focus-visible:outline-etiqueta">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 text-etiqueta transition group-hover:scale-110 group-hover:bg-ticket group-hover:text-white"><Icono nombre={icono} className="size-4" /></span>{texto}
    </Link>
  </li>
);

export default function Pie() {
  return (
    <footer className="relative isolate overflow-hidden bg-tinta text-white">
      <BandaCierre />
      <div className="fondo-puntos pointer-events-none absolute inset-0 -z-10 text-white/[0.05]" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.5fr_0.9fr_1.3fr]">
        <div className="text-center lg:text-left">
          <div className="flex justify-center lg:justify-start"><Marca claro /></div>
          <p className="mt-4 text-sm text-white/70">Caja e inventario que funciona sin internet. Tú tienes la tienda, nosotros el orden.</p>
          <div className="mt-5"><Redes tema="claro" /></div>
          <p className="mt-2 text-center text-xs text-white/50 lg:text-left">Perfiles de ejemplo</p>
          <a href={wa('Hola, quiero hablar con NegocioSmart')} className="mt-4 inline-flex items-center gap-2 rounded-full bg-menta px-4 py-2 text-sm font-bold hover:bg-menta-osc"><Icono nombre="MessageCircle" className="size-4" />Escribir ahora</a>
        </div>
        <div className="lg:border-l lg:border-ticket/40 lg:pl-8"><Titulo>Producto</Titulo>
          <ul className="grid gap-x-4 sm:grid-cols-2">{MODULOS.map((m) => <Ficha key={m.titulo} icono={m.icono} texto={m.titulo} a="/#modulos" />)}</ul></div>
        <div className="lg:border-l lg:border-ticket/40 lg:pl-8"><Titulo>NegocioSmart</Titulo>
          <ul>{EMPRESA.map((e) => <Ficha key={e.texto} {...e} />)}</ul></div>
        <div className="lg:border-l lg:border-ticket/40 lg:pl-8"><Titulo>Hablemos</Titulo><FichaContacto /></div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-white/60 sm:flex-row">
          <p className="text-center sm:text-left">© {new Date().getFullYear()} NegocioSmart. Datos, precios y perfiles de ejemplo · Facturación y pagos simulados.</p>
          <nav aria-label="Legal" className="flex items-center gap-4">
            {LEGALES.map(([t, a]) => <Link key={a} to={a} className="hover:text-etiqueta">{t}</Link>)}
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Volver arriba" className="grid size-10 place-items-center rounded-full bg-ticket text-white transition hover:-translate-y-1 hover:bg-ticket-osc"><Icono nombre="ArrowUp" className="size-5" /></button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
