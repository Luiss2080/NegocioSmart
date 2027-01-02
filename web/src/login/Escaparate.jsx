import { Link } from 'react-router-dom';
import Articulo from '../componentes/Articulo.jsx';
import Icono from '../componentes/Icono.jsx';
import { Marca } from '../publico/Cabecera.jsx';

const VENTAJAS = [
  ['ReceiptText', 'Cobra en segundos', 'Efectivo, QR o tarjeta, con el cambio calculado.'],
  ['Wallet', 'Libreta de fiado', 'Quién debe, desde cuándo y su recordatorio.'],
  ['PackagePlus', 'Pedido sugerido', 'Lo que se está acabando, listo para tu proveedor.'],
];
const ESTANTE = ['Leche', 'Gaseosa cola', 'Arroz', 'Maple de huevos', 'Café', 'Pan de batalla'];

/** Mitad de marca del ingreso: titular, ventajas y el estante de la tienda. Solo en pantallas anchas. */
export default function Escaparate() {
  return (
    <section className="hidden flex-col items-center justify-center gap-7 px-10 py-10 text-center text-white lg:flex">
      <Link to="/" aria-label="Volver a la web"><Marca claro /></Link>
      <h2 className="font-display text-4xl font-extrabold leading-tight xl:text-5xl">Tu mostrador,<br /><span className="text-etiqueta">siempre cuadrado.</span></h2>
      <ul className="w-full max-w-md space-y-3">
        {VENTAJAS.map(([ic, t, d], i) => (
          <li key={t} style={{ animationDelay: `${150 + i * 120}ms` }} className="animate-entrar flex items-center gap-4 rounded-2xl bg-white/10 p-4 text-left ring-1 ring-white/15">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ticket"><Icono nombre={ic} className="size-6" /></span>
            <span><b className="block font-display">{t}</b><span className="text-sm text-white/70">{d}</span></span>
          </li>
        ))}
      </ul>
      <div className="w-full max-w-md" aria-hidden="true">
        <div className="flex items-end justify-between px-3">
          {ESTANTE.map((n, i) => <span key={n} className="animate-flotar" style={{ animationDelay: `${i * 300}ms` }}><Articulo nombre={n} className="size-16" /></span>)}
        </div>
        <div className="toldo rotate-180" />
      </div>
    </section>
  );
}
