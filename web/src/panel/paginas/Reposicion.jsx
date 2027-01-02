import { useEffect, useState } from 'react';
import Articulo from '../../componentes/Articulo.jsx';
import Icono from '../../componentes/Icono.jsx';
import Vacio from '../../componentes/Vacio.jsx';
import { api } from '../../lib/api.js';
import { bs } from '../../lib/formato.js';
import { enlaceWa, pedidoProveedor } from '../../lib/mensajes.js';
import { useAviso } from '../ui/Avisos.jsx';
import CabeceraModulo from '../ui/CabeceraModulo.jsx';
import Cifras from '../ui/Cifras.jsx';

const plazo = (d) => (d === null ? 'Sin ventas recientes' : d === 0 ? 'Se acaba hoy' : `Alcanza ${d} ${d === 1 ? 'día' : 'días'}`);

function Proveedor({ g, orden }) {
  const avisar = useAviso();
  const texto = pedidoProveedor(g);
  const wa = enlaceWa(g.telefono, texto);
  const copiar = () => { navigator.clipboard?.writeText(texto); avisar('Pedido copiado'); };
  return (
    <section style={{ animationDelay: `${orden * 90}ms` }} className="animate-entrar overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-tinta/10">
      <div className="toldo" aria-hidden="true" />
      <header className="flex flex-col items-center gap-2 px-5 pb-3 pt-2 text-center sm:flex-row sm:justify-between sm:text-left">
        <div><h2 className="font-display text-xl font-extrabold">{g.proveedor}</h2><p className="text-sm text-tinta/60">{g.contacto ? `Contacto: ${g.contacto}` : 'Registra una compra para asignarlo'}</p></div>
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm font-bold">
          <span className="whitespace-nowrap rounded-full bg-etiqueta-claro px-3 py-1.5">{bs(g.total)} a costo</span>
          <button type="button" onClick={copiar} className="flex items-center gap-1.5 rounded-xl border-2 border-tinta/15 px-3 py-1.5 hover:bg-tinta/5"><Icono nombre="Copy" className="size-4" />Copiar pedido</button>
          {wa && <a href={wa} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2 text-white"><Icono nombre="MessageCircle" className="size-4" />Pedir por WhatsApp</a>}
        </div>
      </header>
      <ul className="grid gap-2 p-3 sm:grid-cols-2 xl:grid-cols-3">
        {g.items.map((i) => (
          <li key={i.id} className="flex items-center gap-3 rounded-2xl bg-papel p-2.5">
            <Articulo nombre={i.nombre} className="size-12 shrink-0" />
            <span className="min-w-0 flex-1"><b className="block text-sm leading-tight">{i.nombre}</b><span className={`text-xs font-semibold ${i.dias !== null && i.dias <= 3 ? 'text-ticket-osc' : 'text-tinta/55'}`}>Quedan {i.stock} · {plazo(i.dias)}</span></span>
            <span className="shrink-0 rounded-xl bg-tinta px-2.5 py-1 text-center text-white"><b className="block font-display text-lg leading-none">{i.pedir}</b><span className="text-[10px] uppercase">pedir</span></span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Reposicion() {
  const [cobertura, setCobertura] = useState(14);
  const [d, setD] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api('/reposicion', { params: { cobertura } }).then(setD).catch((e) => setError(e.message)); }, [cobertura]);

  return (
    <div>
      <CabeceraModulo grupo="Inventario" icono="PackagePlus" antetitulo="Inventario · pedido sugerido" titulo="Qué pedir" resalte="esta semana" texto="Calculado con lo que vendiste en los últimos 30 días, separado por el proveedor que te lo trajo la última vez." />
      {error && <p role="alert" className="mb-4 rounded-xl bg-ticket-claro p-3 text-center font-bold text-ticket-osc">{error}</p>}
      <div className="mb-5 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Días a cubrir">
        <span className="text-sm font-bold text-tinta/60">Quiero stock para</span>
        {[7, 14, 30].map((n) => <button key={n} type="button" aria-pressed={cobertura === n} onClick={() => setCobertura(n)} className={`rounded-full px-4 py-2 text-sm font-bold transition ${cobertura === n ? 'bg-tinta text-white' : 'bg-white shadow hover:bg-papel'}`}>{n} días</button>)}
      </div>
      {d && <Cifras cifras={[
        { titulo: 'Productos a pedir', valor: d.productos, icono: 'Package', detalle: `para ${d.cobertura} días`, tono: 'ticket' },
        { titulo: 'Proveedores', valor: d.grupos.length, icono: 'Truck', detalle: 'a contactar', tono: 'menta' },
        { titulo: 'Costo estimado', valor: bs(d.total), icono: 'Coins', detalle: 'a precio de compra', tono: 'etiqueta' },
        { titulo: 'Urgentes', valor: d.grupos.flatMap((g) => g.items).filter((i) => i.dias !== null && i.dias <= 3).length, icono: 'AlertTriangle', detalle: '3 días o menos', tono: 'tinta' },
      ]} />}
      {!d ? !error && <p className="py-10 text-center font-display text-lg">Revisando estantes…</p> : d.grupos.length === 0
        ? <Vacio escena="camion" titulo="Estantes llenos" texto="Con lo que vendes, nada se acaba en ese plazo." className="rounded-3xl bg-white shadow-md" />
        : <div className="space-y-5">{d.grupos.map((g, i) => <Proveedor key={g.proveedor_id ?? 'sin'} g={g} orden={i} />)}</div>}
    </div>
  );
}
