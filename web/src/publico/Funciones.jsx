import Icono from '../componentes/Icono.jsx';
import Aparecer from './Aparecer.jsx';
import Seccion from './Seccion.jsx';
import { FUNCIONES } from './datos.js';

export const COLORES = { ticket: 'bg-ticket text-white', menta: 'bg-menta text-white', etiqueta: 'bg-etiqueta text-tinta', tinta: 'bg-tinta text-white' };

export default function Funciones() {
  return (
    <Seccion id="funciones" etiqueta="Funciones" titulo="Todo lo que tu tienda" resalte="necesita" texto="Sin menús eternos: lo que usas cada día, a un toque."
      fondo="bg-papel">
      <div className="fondo-puntos absolute inset-0 -z-10 text-ticket/[0.12]" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FUNCIONES.map((f, i) => (
          <Aparecer key={f.titulo} retraso={i * 70}>
            <article className="group relative h-full overflow-hidden rounded-3xl bg-white p-7 text-center shadow-lg ring-1 ring-tinta/10 transition hover:-translate-y-2 hover:shadow-2xl">
              <span aria-hidden="true" className="toldo absolute inset-x-0 top-0 origin-top -translate-y-full transition group-hover:translate-y-0" />
              <span className={`mx-auto mb-4 grid size-16 place-items-center rounded-2xl transition group-hover:rotate-6 group-hover:scale-110 ${COLORES[f.color]}`}><Icono nombre={f.icono} className="size-8" /></span>
              <h3 className="font-display text-xl font-extrabold">{f.titulo}</h3>
              <p className="mt-2 text-tinta/70">{f.texto}</p>
            </article>
          </Aparecer>
        ))}
      </div>
    </Seccion>
  );
}
