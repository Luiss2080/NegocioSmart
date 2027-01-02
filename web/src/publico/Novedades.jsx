import { useState } from 'react';
import Articulo from '../componentes/Articulo.jsx';
import Icono from '../componentes/Icono.jsx';
import { bs } from '../lib/formato.js';
import { recordatorioFiado } from '../lib/mensajes.js';
import Aparecer from './Aparecer.jsx';
import Seccion from './Seccion.jsx';

const PEDIDO = [['Gaseosa cola 2 litros', 12], ['Leche entera 1 litro', 24], ['Atún en lata', 10]];

/** Dos ideas del barrio, probables sin registrarse: la libreta de fiado y el pedido sugerido. */
export default function Novedades() {
  const [debe, setDebe] = useState(66.5);
  const [dias, setDias] = useState(1);
  const tarjeta = 'flex h-full flex-col items-center gap-4 overflow-hidden rounded-3xl bg-white pb-7 text-center text-tinta shadow-2xl';
  return (
    <Seccion id="barrio" claro etiqueta="Ideas de barrio" titulo="Lo que un cuaderno" resalte="no sabe hacer" texto="Prueba aquí mismo las dos herramientas que nacieron del mostrador. Datos de ejemplo."
      fondo="bg-gradient-to-br from-menta-osc via-tinta-2 to-tinta text-white">
      <div className="fondo-puntos absolute inset-0 -z-10 text-white/[0.06]" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Aparecer>
          <article className={tarjeta}>
            <div className="toldo w-full" aria-hidden="true" />
            <span className="grid size-14 place-items-center rounded-2xl bg-ticket text-white"><Icono nombre="Wallet" className="size-7" /></span>
            <h3 className="font-display text-2xl font-extrabold">Libreta de fiado</h3>
            <p className="font-display text-4xl font-extrabold text-ticket-osc" aria-live="polite">{bs(debe)}</p>
            <div className="flex flex-wrap justify-center gap-2 text-sm font-bold">
              <button type="button" onClick={() => setDebe(debe + 12)} className="rounded-xl bg-tinta/10 px-4 py-2 hover:bg-tinta hover:text-white">Fiar una gaseosa</button>
              <button type="button" onClick={() => setDebe(Math.max(debe - 20, 0))} className="rounded-xl bg-menta px-4 py-2 text-white hover:bg-menta-osc">Abonar Bs 20</button>
            </div>
            <p className="mx-6 max-w-sm rounded-2xl rounded-bl-md bg-menta-claro px-4 py-3 text-sm">{debe > 0 ? recordatorioFiado('vecina Rosa', debe) : 'Cuenta saldada. ¡Gracias, vecina Rosa!'}</p>
          </article>
        </Aparecer>
        <Aparecer retraso={120}>
          <article className={tarjeta}>
            <div className="toldo w-full" aria-hidden="true" />
            <span className="grid size-14 place-items-center rounded-2xl bg-menta text-white"><Icono nombre="PackagePlus" className="size-7" /></span>
            <h3 className="font-display text-2xl font-extrabold">Pedido sugerido</h3>
            <label className="w-full max-w-xs px-4 text-sm font-bold">Stock para {dias * 7} días
              <input type="range" min="1" max="4" value={dias} onChange={(e) => setDias(Number(e.target.value))} className="mt-2 w-full accent-ticket" />
            </label>
            <ul className="w-full space-y-2 px-6">
              {PEDIDO.map(([n, base]) => (
                <li key={n} className="flex items-center gap-3 rounded-2xl bg-papel p-2 text-left"><Articulo nombre={n} className="size-11" /><span className="flex-1 text-sm font-bold">{n}</span><b className="rounded-lg bg-tinta px-3 py-1 font-display text-white">{base * dias}</b></li>
              ))}
            </ul>
            <p className="px-6 text-sm text-tinta/60">En el sistema sale por proveedor y se manda por WhatsApp.</p>
          </article>
        </Aparecer>
      </div>
    </Seccion>
  );
}
