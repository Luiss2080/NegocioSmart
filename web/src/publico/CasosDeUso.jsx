import { useState } from 'react';
import Escena from '../componentes/Escena.jsx';
import Icono from '../componentes/Icono.jsx';
import Seccion from './Seccion.jsx';
import { CASOS } from './datos.js';

/** Casos de uso por rol: qué hace cada persona de la tienda en un día normal. */
export default function CasosDeUso() {
  const [activo, setActivo] = useState(0);
  const caso = CASOS[activo];
  return (
    <Seccion id="casos" etiqueta="Casos de uso" titulo="Un día en la tienda," resalte="según tu rol" texto="Elige quién eres y mira qué te resuelve." fondo="bg-ticket-claro">
      <div className="fondo-rayas absolute inset-0 -z-10 text-ticket/[0.08]" />
      <div className="mb-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Roles">
        {CASOS.map((c, i) => (
          <button key={c.rol} type="button" role="tab" aria-selected={i === activo} onClick={() => setActivo(i)} className={`flex items-center gap-2 rounded-full px-5 py-2.5 font-display font-bold transition ${i === activo ? 'bg-tinta text-white shadow-lg' : 'bg-white hover:-translate-y-0.5'}`}>
            <Icono nombre={c.icono} className="size-4" />{c.rol}
          </button>
        ))}
      </div>
      <div key={caso.rol} role="tabpanel" className="animate-entrar mx-auto grid max-w-4xl items-center gap-6 overflow-hidden rounded-3xl bg-white p-6 shadow-xl md:grid-cols-[14rem_1fr]">
        <div className="grid place-items-center self-stretch rounded-2xl bg-gradient-to-br from-tinta to-tinta-3 p-4"><Escena tipo={caso.escena} className="h-36 w-52 max-w-full" /></div>
        <ol className="space-y-3">
          {caso.pasos.map(([hora, texto], i) => (
            <li key={hora} style={{ animationDelay: `${i * 100}ms` }} className="animate-entrar flex items-center gap-4">
              <b className="w-16 shrink-0 rounded-lg bg-etiqueta-claro py-1 text-center font-mono text-sm">{hora}</b><span>{texto}</span>
            </li>
          ))}
        </ol>
      </div>
    </Seccion>
  );
}
