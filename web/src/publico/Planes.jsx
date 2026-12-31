import Icono from '../componentes/Icono.jsx';
import { bs } from '../lib/formato.js';
import Aparecer from './Aparecer.jsx';
import Seccion from './Seccion.jsx';
import { PLANES, TESTIMONIOS, wa } from './datos.js';

export function Planes() {
  return (
    <Seccion id="planes" etiqueta="Planes" titulo="Precios claros," resalte="en bolivianos" texto="Precios de ejemplo. Pagas por mes, sin comisión por venta."
      fondo="bg-etiqueta-claro">
      <div className="fondo-puntos absolute inset-0 -z-10 text-etiqueta/40" />
      <div className="grid items-stretch gap-6 md:grid-cols-3">
        {PLANES.map((p, i) => (
          <Aparecer key={p.nombre} retraso={i * 90}>
            <article className={`relative flex h-full flex-col rounded-3xl bg-white p-8 text-center shadow-lg transition hover:-translate-y-2 ${p.destacado ? 'ring-4 ring-ticket md:scale-105' : 'ring-1 ring-tinta/10'}`}>
              {p.destacado && <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ticket px-4 py-1 text-xs font-bold uppercase text-white">El favorito</span>}
              <h3 className="font-display text-2xl font-extrabold">{p.nombre}</h3>
              <p className="text-sm text-tinta/60">{p.texto}</p>
              <p className="my-5 font-display text-4xl font-extrabold"><span className="whitespace-nowrap">{bs(p.precio)}</span><span className="text-base font-semibold text-tinta/50"> /mes</span></p>
              <ul className="mb-7 flex-1 space-y-2">
                {p.items.map((it) => <li key={it} className="flex items-center justify-center gap-2"><Icono nombre="CircleCheck" className="size-4 text-menta" />{it}</li>)}
              </ul>
              <a href={wa(`Hola, quiero el plan ${p.nombre} de NegocioSmart`)} className={`rounded-xl px-5 py-3 font-bold transition ${p.destacado ? 'bg-ticket text-white hover:bg-ticket-osc' : 'bg-tinta text-white hover:bg-tinta-3'}`}>Elegir {p.nombre}</a>
            </article>
          </Aparecer>
        ))}
      </div>
    </Seccion>
  );
}

export function Testimonios() {
  return (
    <Seccion id="clientes" etiqueta="Vecinos" titulo="Tiendas que ya" resalte="cuadran su caja" texto="Testimonios de ejemplo con personas ficticias." fondo="bg-ticket-claro">
      <div className="fondo-rayas absolute inset-0 -z-10 text-ticket/[0.08]" />
      <div className="grid gap-5 md:grid-cols-3">
        {TESTIMONIOS.map((t, i) => (
          <Aparecer key={t.nombre} retraso={i * 90}>
            <figure className="h-full rounded-3xl bg-white p-7 text-center shadow-lg transition hover:-translate-y-1">
              <Icono nombre="Store" className="mx-auto mb-3 size-9 text-ticket" />
              <blockquote className="text-lg font-medium">«{t.texto}»</blockquote>
              <figcaption className="mt-4"><b className="block">{t.nombre}</b><span className="text-sm text-tinta/60">{t.tienda}</span></figcaption>
            </figure>
          </Aparecer>
        ))}
      </div>
    </Seccion>
  );
}
