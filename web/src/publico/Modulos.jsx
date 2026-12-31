import Icono from '../componentes/Icono.jsx';
import Aparecer from './Aparecer.jsx';
import Seccion from './Seccion.jsx';
import { MODULOS, PASOS } from './datos.js';

export function Modulos() {
  return (
    <Seccion id="modulos" claro etiqueta="Panel completo" titulo="Ocho módulos," resalte="una sola pantalla" texto="Entra con tu rol y ve solo lo que te toca."
      fondo="bg-gradient-to-br from-tinta to-tinta-3 text-white">
      <div className="fondo-rayas absolute inset-0 -z-10 text-white/[0.04]" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {MODULOS.map((m, i) => (
          <Aparecer key={m.titulo} retraso={i * 50}>
            <article className="h-full rounded-2xl bg-white/[0.08] p-5 text-center ring-1 ring-white/15 transition hover:-translate-y-1 hover:bg-white/15">
              <span className="mx-auto mb-3 grid size-12 place-items-center rounded-xl bg-etiqueta text-tinta"><Icono nombre={m.icono} className="size-6" /></span>
              <h3 className="font-display font-bold">{m.titulo}</h3>
              <p className="mt-1 text-sm text-white/70">{m.texto}</p>
            </article>
          </Aparecer>
        ))}
      </div>
    </Seccion>
  );
}

export function Pasos() {
  return (
    <Seccion id="como" etiqueta="Cómo empezar" titulo="Vendiendo en" resalte="tres pasos" fondo="bg-menta-claro">
      <div className="fondo-cuadricula absolute inset-0 -z-10 text-menta/[0.12]" />
      <div className="grid gap-6 md:grid-cols-3">
        {PASOS.map((p, i) => (
          <Aparecer key={p.n} retraso={i * 100}>
            <article className="relative h-full rounded-3xl bg-white p-8 text-center shadow-lg transition hover:-translate-y-1">
              <span className="absolute -top-5 left-1/2 grid size-10 -translate-x-1/2 place-items-center rounded-full bg-ticket font-display text-lg font-extrabold text-white">{p.n}</span>
              <Icono nombre={p.icono} className="mx-auto mb-3 size-10 text-menta-osc" />
              <h3 className="font-display text-xl font-extrabold">{p.titulo}</h3>
              <p className="mt-2 text-tinta/70">{p.texto}</p>
            </article>
          </Aparecer>
        ))}
      </div>
    </Seccion>
  );
}
