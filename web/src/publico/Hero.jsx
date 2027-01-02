import Articulo from '../componentes/Articulo.jsx';
import Icono from '../componentes/Icono.jsx';
import { BalanzaSello, TiendaBarrio } from './Ilustraciones.jsx';
import TicketVivo from './TicketVivo.jsx';
import { wa } from './datos.js';

const ESTANTE = ['Leche', 'Gaseosa cola', 'Arroz', 'Maple de huevos', 'Café', 'Pan de batalla', 'Shampoo', 'Chocolate'];
const DATOS = [['Bs 0', 'de comisión por venta'], ['100%', 'funciona sin internet'], ['3 min', 'para tu primera venta']];

export default function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-gradient-to-br from-tinta via-tinta-2 to-tinta-3 px-4 pb-10 pt-14 text-white sm:px-6 sm:pt-20">
      <div className="toldo absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="fondo-cuadricula absolute inset-0 -z-10 text-white/[0.05]" />
      <div className="absolute -right-24 top-10 -z-10 size-96 rounded-full bg-ticket/25 blur-3xl" />
      <div className="absolute -left-24 bottom-0 -z-10 size-96 rounded-full bg-menta/25 blur-3xl" />
      <BalanzaSello className="animate-flotar absolute left-6 top-24 -z-10 hidden size-28 text-etiqueta/30 lg:block" />
      <TiendaBarrio className="absolute -bottom-6 right-0 -z-10 hidden w-[44rem] max-w-none opacity-25 xl:block" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0 text-center lg:text-left">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-etiqueta ring-1 ring-white/15">
            <Icono nombre="Store" className="size-4" />Hecho para tiendas de barrio de Santa Cruz
          </span>
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            Tu tienda, <span className="relative inline-block text-etiqueta sm:whitespace-nowrap">cuadrada al centavo<span className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-ticket" /></span>.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/80 lg:mx-0">
            Caja, inventario, compras y reportes en un solo sistema que funciona sin internet y se entiende desde el primer día.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <a href="#demo" className="inline-flex items-center justify-center gap-2 rounded-xl bg-ticket px-7 py-4 font-bold text-white shadow-xl shadow-ticket/30 transition hover:-translate-y-0.5 hover:bg-ticket-osc">
              <Icono nombre="Sparkles" className="size-5" />Pedir demo gratis
            </a>
            <a href="#probar" className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/40 px-7 py-4 font-bold transition hover:bg-white hover:text-tinta">
              <Icono nombre="ReceiptText" className="size-5" />Probar la caja ahora
            </a>
          </div>
          <a href={wa('Hola, quiero conocer NegocioSmart')} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white">
            <Icono nombre="MessageCircle" className="size-4 text-menta" />o escríbenos por WhatsApp
          </a>
          <dl className="mt-10 grid grid-cols-3 gap-3">
            {DATOS.map(([n, t]) => (
              <div key={n} className="rounded-2xl bg-white/[0.07] px-2 py-4 text-center ring-1 ring-white/10">
                <dt className="font-display text-2xl font-extrabold text-etiqueta sm:text-3xl">{n}</dt>
                <dd className="mt-1 text-xs text-white/70 sm:text-sm">{t}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative mx-auto flex w-full max-w-sm justify-center">
          <span aria-hidden="true" className="animate-brillo absolute inset-y-0 left-0 w-16 bg-white/10" />
          <TicketVivo className="animate-flotar" />
          <span className="animate-latido absolute left-0 -top-10 flex sm:-left-4 items-center gap-2 rounded-xl bg-menta px-3 py-2 text-sm font-bold shadow-lg"><Icono nombre="CircleCheck" className="size-4" />Stock al día</span>
          <span className="animate-latido absolute -bottom-4 right-0 flex sm:-right-2 items-center gap-2 rounded-xl bg-etiqueta px-3 py-2 text-sm font-bold text-tinta shadow-lg [animation-delay:1s]"><Icono nombre="QrCode" className="size-4" />Cobro QR</span>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-5xl" aria-hidden="true">
        <div className="flex items-end justify-between px-4">
          {ESTANTE.map((n, i) => <span key={n} style={{ animationDelay: `${i * 260}ms` }} className={`animate-flotar ${i > 4 ? 'hidden sm:block' : ''}`}><Articulo nombre={n} className="size-14 sm:size-20" /></span>)}
        </div>
        <div className="h-3 rounded-full bg-etiqueta shadow-lg shadow-black/40" />
      </div>
    </section>
  );
}
