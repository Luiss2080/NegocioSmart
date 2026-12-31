import { useCallback, useEffect, useState } from 'react';
import Icono from '../../componentes/Icono.jsx';
import { api } from '../../lib/api.js';
import { bs, etiqueta, hoyIso } from '../../lib/formato.js';
import CabeceraModulo from '../ui/CabeceraModulo.jsx';
import Cifras from '../ui/Cifras.jsx';
import { Barras, BarrasH, Dona, Tarjeta } from '../ui/Graficos.jsx';

const sumarDias = (iso, n) => { const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

export default function Reportes() {
  const hoy = hoyIso();
  const [rango, setRango] = useState({ desde: sumarDias(hoy, -29), hasta: hoy });
  const [r, setR] = useState(null);
  const [error, setError] = useState('');
  const cargar = useCallback(() => { api('/reportes/resumen', { params: rango }).then((x) => { setError(''); setR(x); }).catch((e) => setError(e.message)); }, [rango]);
  useEffect(() => { cargar(); }, [cargar]);
  const rapido = (dias) => setRango({ desde: sumarDias(hoy, -dias), hasta: hoy });
  const campo = 'rounded-xl border-2 border-tinta/10 bg-white px-3 py-2 font-semibold focus:border-ticket focus:outline-none';
  const horas = r ? r.horas.map((h) => ({ ...h })) : [];
  return (
    <div>
      <CabeceraModulo grupo="Análisis" icono="ChartNoAxesCombined" antetitulo="Análisis · negocio" titulo="Reportes" resalte="de ganancia" texto="Ventas, ganancia real, horas fuertes y productos estrella del periodo que elijas." />
      <section className="mb-6 flex flex-wrap items-end justify-center gap-3 rounded-3xl bg-white p-5 shadow-md ring-1 ring-tinta/10" aria-label="Periodo">
        <label className="text-xs font-bold uppercase tracking-wider text-tinta/60"><span className="mb-1 block text-center"><Icono nombre="CalendarDays" className="mr-1 inline size-3.5 text-ticket" />Desde</span><input type="date" className={campo} value={rango.desde} onChange={(e) => setRango({ ...rango, desde: e.target.value })} /></label>
        <label className="text-xs font-bold uppercase tracking-wider text-tinta/60"><span className="mb-1 block text-center"><Icono nombre="CalendarDays" className="mr-1 inline size-3.5 text-ticket" />Hasta</span><input type="date" className={campo} value={rango.hasta} onChange={(e) => setRango({ ...rango, hasta: e.target.value })} /></label>
        {[['Hoy', 0], ['7 días', 6], ['30 días', 29], ['60 días', 59]].map(([t, n]) => <button key={t} type="button" onClick={() => rapido(n)} className="rounded-xl bg-tinta/5 px-4 py-2 text-sm font-bold hover:bg-tinta hover:text-white">{t}</button>)}
      </section>
      {error && <p role="alert" className="mb-4 rounded-xl bg-ticket-claro p-3 text-center font-bold text-ticket-osc">{error}</p>}
      {r && (
        <>
          <Cifras cifras={[
            { titulo: 'Ventas del periodo', valor: bs(r.total), icono: 'Coins', detalle: `${r.ventas} tickets`, tono: 'ticket' },
            { titulo: 'Ganancia', valor: bs(r.ganancia), icono: 'TrendingUp', detalle: 'después del costo', tono: 'menta', pct: r.total ? Math.round((r.ganancia / r.total) * 100) : 0 },
            { titulo: 'Ticket promedio', valor: bs(r.ticket_promedio), icono: 'ReceiptText', detalle: 'por venta', tono: 'etiqueta' },
            { titulo: 'Mejor categoría', valor: r.categorias[0]?.nombre || 'Sin ventas', icono: 'Layers', detalle: r.categorias[0] ? bs(r.categorias[0].total) : 'sin datos', tono: 'tinta' },
          ]} />
          <div className="grid gap-5 lg:grid-cols-3">
            <Tarjeta titulo="Ventas por día" className="lg:col-span-2">{r.serie.length ? <Barras datos={r.serie.slice(-31)} etiquetaDe={(x) => x.dia.slice(8)} valorDe={(x) => x.total} /> : <p className="text-center text-tinta/60">No hay ventas en este periodo.</p>}</Tarjeta>
            <Tarjeta titulo="Formas de pago">{r.metodos.length ? <Dona datos={r.metodos} nombreDe={(m) => etiqueta(m.metodo)} valorDe={(m) => m.total} /> : <p className="text-center text-tinta/60">Sin cobros.</p>}</Tarjeta>
            <Tarjeta titulo="Productos estrella" className="lg:col-span-2"><BarrasH datos={r.top} nombreDe={(p) => p.nombre} valorDe={(p) => p.unidades} formato={(n) => `${n} u.`} tono="bg-ticket" /></Tarjeta>
            <Tarjeta titulo="Ventas por categoría"><BarrasH datos={r.categorias} nombreDe={(c) => c.nombre} valorDe={(c) => c.total} formato={bs} tono="bg-menta" /></Tarjeta>
            <Tarjeta titulo="Horas fuertes (tickets por hora)" className="lg:col-span-3">{horas.length ? <Barras datos={horas} alto={140} etiquetaDe={(h) => `${h.hora}h`} valorDe={(h) => h.ventas} /> : <p className="text-center text-tinta/60">Sin datos.</p>}</Tarjeta>
          </div>
        </>
      )}
    </div>
  );
}
