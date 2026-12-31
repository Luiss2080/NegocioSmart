import { useState } from 'react';
import Icono from '../componentes/Icono.jsx';
import { bs } from '../lib/formato.js';
import { gananciaMensual } from '../lib/simulador.js';

const Campo = ({ etiqueta, valor, min, max, paso, unidad, onChange }) => (
  <label className="block text-center">
    <span className="mb-2 flex items-center justify-between text-sm font-bold"><span>{etiqueta}</span><span className="font-mono text-ticket-osc">{unidad === 'Bs' ? bs(valor) : `${valor}${unidad}`}</span></span>
    <input type="range" min={min} max={max} step={paso} value={valor} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-ticket" />
  </label>
);

/** Calculadora: cuánto gana la tienda y cuánto se recupera controlando faltantes. */
export default function CalculadoraGanancia() {
  const [v, setV] = useState({ ventaDiaria: 1200, margen: 22, diasAbierto: 28, mermaPct: 6 });
  const r = gananciaMensual(v);
  const cambiar = (k) => (n) => setV((x) => ({ ...x, [k]: n }));
  return (
    <div className="grid gap-6 rounded-3xl bg-tinta p-6 text-white shadow-2xl sm:p-10 lg:grid-cols-2">
      <div className="space-y-6">
        <h3 className="text-center font-display text-2xl font-extrabold"><Icono nombre="Calculator" className="mr-2 inline size-6 text-etiqueta" />Calcula tu ganancia</h3>
        <Campo etiqueta="Vendes por día" valor={v.ventaDiaria} min={200} max={6000} paso={100} unidad="Bs" onChange={cambiar('ventaDiaria')} />
        <Campo etiqueta="Margen promedio" valor={v.margen} min={5} max={45} paso={1} unidad="%" onChange={cambiar('margen')} />
        <Campo etiqueta="Días abiertos al mes" valor={v.diasAbierto} min={15} max={31} paso={1} unidad=" días" onChange={cambiar('diasAbierto')} />
        <Campo etiqueta="Mercadería que se pierde o no se anota" valor={v.mermaPct} min={0} max={15} paso={1} unidad="%" onChange={cambiar('mermaPct')} />
      </div>
      <div className="grid content-center gap-4 text-center">
        {[['Ventas del mes', r.ventas, 'ReceiptText', 'bg-white/10'], ['Ganancia estimada', r.ganancia, 'TrendingUp', 'bg-menta/30'], ['Dinero que recuperas con control', r.recuperado, 'Coins', 'bg-ticket/30']].map(([t, n, ic, bg]) => (
          <div key={t} className={`rounded-2xl p-5 ${bg}`}>
            <Icono nombre={ic} className="mx-auto mb-1 size-6 text-etiqueta" />
            <p className="text-sm text-white/75">{t}</p>
            <p className="font-display text-3xl font-extrabold">{bs(n)}</p>
          </div>
        ))}
        <p className="text-xs text-white/55">Estimación de ejemplo; tu resultado real depende de tu tienda.</p>
      </div>
    </div>
  );
}
