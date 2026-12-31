import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icono from '../../componentes/Icono.jsx';
import { api } from '../../lib/api.js';
import { bs, etiqueta } from '../../lib/formato.js';
import { useSesion } from '../../lib/sesion.jsx';
import CabeceraModulo from '../ui/CabeceraModulo.jsx';
import Cifras from '../ui/Cifras.jsx';
import { Barras, BarrasH, Dona, Tarjeta } from '../ui/Graficos.jsx';
import { EstadoVacio } from '../ui/Tabla.jsx';

export default function Dashboard() {
  const { usuario } = useSesion();
  const [d, setD] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api('/dashboard').then(setD).catch((e) => setError(e.message)); }, []);
  if (error) return <EstadoVacio icono="AlertTriangle" titulo="No pudimos cargar el resumen" texto={error} />;
  if (!d) return <p className="py-20 text-center font-display text-lg">Calculando tu día…</p>;
  const dif = d.hoy.total - d.ayer_total;
  const cifras = [
    { titulo: 'Vendido hoy', valor: bs(d.hoy.total), icono: 'Coins', detalle: d.ayer_total ? `${dif >= 0 ? '+' : ''}${bs(dif)} vs ayer` : 'primer día con datos', tono: 'ticket' },
    { titulo: 'Tickets de hoy', valor: d.hoy.ventas, icono: 'ReceiptText', detalle: `promedio ${bs(d.hoy.ticket_promedio)}`, tono: 'menta' },
    { titulo: 'Ganancia de hoy', valor: bs(d.hoy.ganancia), icono: 'TrendingUp', detalle: 'ya descontado el costo', tono: 'etiqueta', pct: d.hoy.total ? Math.round((d.hoy.ganancia / d.hoy.total) * 100) : 0 },
    { titulo: 'Stock por reponer', valor: d.stock_bajo, icono: 'AlertTriangle', detalle: `de ${d.productos} productos`, tono: 'tinta', pct: d.productos ? Math.round((d.stock_bajo / d.productos) * 100) : 0 },
  ];
  return (
    <div>
      <CabeceraModulo grupo="Resumen" icono="LayoutDashboard" antetitulo="Resumen · hoy" titulo="Hola," resalte={usuario.nombre.split(' ')[0]}
        texto="Así va tu tienda hoy, con tus números reales y la hora de Bolivia."
        acciones={<><Link to="/panel/caja" className="flex items-center gap-2 rounded-xl bg-ticket px-4 py-2.5 font-bold hover:bg-ticket-osc"><Icono nombre="ShoppingCart" className="size-5" />Ir a caja</Link></>} />
      <Cifras cifras={cifras} />
      <div className="grid gap-5 lg:grid-cols-3">
        <Tarjeta titulo="Ventas de los últimos 14 días" className="lg:col-span-2">
          {d.serie.length ? <Barras datos={d.serie} etiquetaDe={(x) => x.dia.slice(8)} valorDe={(x) => x.total} /> : <p className="text-center text-tinta/60">Aún no hay ventas en estos días.</p>}
        </Tarjeta>
        <Tarjeta titulo="Cómo pagan hoy">
          {d.metodos.length ? <Dona datos={d.metodos} nombreDe={(m) => etiqueta(m.metodo)} valorDe={(m) => m.total} /> : <p className="text-center text-tinta/60">Todavía no hay cobros hoy.</p>}
        </Tarjeta>
        <Tarjeta titulo="Lo que más se vende" className="lg:col-span-2">
          <BarrasH datos={d.top} nombreDe={(p) => p.nombre} valorDe={(p) => p.unidades} formato={(n) => `${n} u.`} tono="bg-ticket" />
        </Tarjeta>
        <Tarjeta titulo="Por reponer pronto">
          {d.alertas.length ? (
            <ul className="space-y-2">
              {d.alertas.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-2 rounded-xl bg-etiqueta-claro px-3 py-2 text-sm"><span className="truncate font-semibold">{a.nombre}</span><b className="whitespace-nowrap text-[#7a5600]">{a.stock_actual} / {a.stock_minimo}</b></li>
              ))}
            </ul>
          ) : <p className="text-center text-tinta/60">Todo el stock está en buen nivel.</p>}
          <Link to="/panel/compras" className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-tinta py-2.5 text-sm font-bold text-white hover:bg-tinta-3"><Icono nombre="ClipboardList" className="size-4" />Ver compras</Link>
        </Tarjeta>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-3">
        {[['Valor del inventario', bs(d.valor_inventario), 'Boxes'], ['Clientes registrados', d.clientes, 'Users'], ['Compras a proveedores (30 días)', bs(d.compras_mes), 'Truck']].map(([t, v, ic]) => (
          <div key={t} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow ring-1 ring-tinta/10"><span className="grid size-11 place-items-center rounded-xl bg-menta-claro text-menta-osc"><Icono nombre={ic} className="size-6" /></span><div><p className="text-xs font-bold uppercase tracking-wider text-tinta/55">{t}</p><p className="whitespace-nowrap font-display text-xl font-extrabold">{v}</p></div></div>
        ))}
      </div>
    </div>
  );
}
