import { useState } from 'react';
import Icono from '../componentes/Icono.jsx';
import Seccion from './Seccion.jsx';
import { PREGUNTAS } from './datos.js';

export default function Preguntas() {
  const [abierta, setAbierta] = useState(0);
  return (
    <Seccion id="preguntas" etiqueta="Preguntas" titulo="Lo que más" resalte="nos preguntan" fondo="bg-papel">
      <div className="fondo-cuadricula absolute inset-0 -z-10 text-tinta/[0.05]" />
      <div className="mx-auto max-w-3xl space-y-3">
        {PREGUNTAS.map(([p, r], i) => (
          <div key={p} className="overflow-hidden rounded-2xl bg-white shadow ring-1 ring-tinta/10">
            <button type="button" aria-expanded={abierta === i} onClick={() => setAbierta(abierta === i ? -1 : i)}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left font-display font-bold">
              {p}<Icono nombre="ChevronDown" className={`size-5 shrink-0 text-ticket transition ${abierta === i ? 'rotate-180' : ''}`} />
            </button>
            {abierta === i && <p className="animate-entrar px-5 pb-5 text-tinta/75">{r}</p>}
          </div>
        ))}
      </div>
    </Seccion>
  );
}
