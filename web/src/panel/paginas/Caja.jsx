import { useCallback, useEffect, useMemo, useState } from 'react';
import Articulo from '../../componentes/Articulo.jsx';
import Icono from '../../componentes/Icono.jsx';
import { api } from '../../lib/api.js';
import { bs, fechaHora } from '../../lib/formato.js';
import { billeteSugerido, cambio, totalCarrito } from '../../lib/simulador.js';
import CabeceraModulo from '../ui/CabeceraModulo.jsx';
import ModalDos from '../ui/ModalDos.jsx';
import { useAviso } from '../ui/Avisos.jsx';
import { EstadoVacio } from '../ui/Tabla.jsx';

const METODOS = [['efectivo', 'Banknote', 'Efectivo'], ['qr', 'QrCode', 'QR'], ['tarjeta', 'CreditCard', 'Tarjeta']];

export default function Caja({ onCambio }) {
  const avisar = useAviso();
  const [productos, setProductos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [cats, setCats] = useState([]);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [carrito, setCarrito] = useState([]);
  const [metodo, setMetodo] = useState('efectivo');
  const [clienteId, setClienteId] = useState('');
  const [recibido, setRecibido] = useState('');
  const [cobrando, setCobrando] = useState(false);
  const [recibo, setRecibo] = useState(null);

  const cargar = useCallback(() => {
    api('/productos', { params: { por_pagina: 100, orden: 'nombre', dir: 'asc' } }).then((r) => setProductos(r.items)).catch((e) => avisar(e.message, 'error'));
  }, [avisar]);
  useEffect(() => {
    cargar();
    api('/clientes', { params: { por_pagina: 100, orden: 'nombre', dir: 'asc' } }).then((r) => setClientes(r.items)).catch(() => {});
    api('/categorias', { params: { por_pagina: 100 } }).then((r) => setCats(r.items)).catch(() => {});
  }, [cargar]);

  const lista = useMemo(() => productos.filter((p) => (!cat || String(p.categoria_id) === cat) && `${p.nombre} ${p.codigo}`.toLowerCase().includes(q.toLowerCase())), [productos, q, cat]);
  const total = totalCarrito(carrito.map((l) => ({ precio: l.precio_venta, cantidad: l.cantidad })));
  const pagoNum = Number(recibido) || 0;
  const faltante = metodo === 'efectivo' && recibido !== '' && pagoNum < total;

  const agregar = (p) => {
    const enCarrito = carrito.find((l) => l.id === p.id)?.cantidad || 0;
    if (enCarrito >= p.stock_actual) { avisar(`Solo quedan ${p.stock_actual} de ${p.nombre}`, 'error'); return; }
    setCarrito((c) => (c.find((l) => l.id === p.id) ? c.map((l) => (l.id === p.id ? { ...l, cantidad: l.cantidad + 1 } : l)) : [...c, { ...p, cantidad: 1 }]));
  };
  const cambiarCant = (id, delta) => setCarrito((c) => c.flatMap((l) => (l.id !== id ? [l] : l.cantidad + delta > 0 ? [{ ...l, cantidad: l.cantidad + delta }] : [])));
  const escanear = (e) => {
    if (e.key !== 'Enter') return;
    const exacto = productos.find((p) => p.codigo.toLowerCase() === q.trim().toLowerCase());
    if (exacto) { agregar(exacto); setQ(''); }
  };

  const cobrar = async () => {
    setCobrando(true);
    try {
      const v = await api('/ventas', { metodo: 'POST', cuerpo: { items: carrito.map((l) => ({ producto_id: l.id, cantidad: l.cantidad })), metodo_pago: metodo, cliente_id: clienteId || null } });
      setRecibo({ ...v, recibido: metodo === 'efectivo' && pagoNum ? pagoNum : null });
      setCarrito([]); setRecibido(''); cargar(); onCambio?.();
    } catch (e) { avisar(e.message, 'error'); } finally { setCobrando(false); }
  };

  return (
    <div>
      <CabeceraModulo grupo="Ventas" icono="ShoppingCart" antetitulo="Ventas · mostrador" titulo="Caja" resalte="registradora" texto="Toca un producto o escanea su código. El stock baja solo al cobrar." />
      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <section className="rounded-3xl bg-white p-4 shadow-md ring-1 ring-tinta/10">
          <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_auto]">
            <label className="relative block"><span className="sr-only">Buscar o escanear</span><Icono nombre="Barcode" className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-ticket" />
              <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={escanear} placeholder="Buscar o escanear código" className="w-full rounded-xl border-2 border-tinta/10 py-2.5 pl-11 pr-3 text-center font-semibold focus:border-ticket focus:outline-none" /></label>
            <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Categoría" className="rounded-xl border-2 border-tinta/10 bg-white px-3 py-2.5 font-semibold"><option value="">Todas las categorías</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}</select>
          </div>
          {lista.length === 0 ? <EstadoVacio icono="Package" titulo="Nada coincide" texto="Prueba con otra palabra o categoría." /> : (
            <ul className="grid max-h-[34rem] grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3 2xl:grid-cols-4">
              {lista.map((p) => (
                <li key={p.id}>
                  <button type="button" disabled={p.stock_actual <= 0} onClick={() => agregar(p)} className="group flex h-full w-full flex-col items-center gap-1 rounded-2xl border-2 border-tinta/10 bg-papel p-3 text-center transition hover:-translate-y-1 hover:border-ticket hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-40">
                    <span className="grid size-16 place-items-center rounded-2xl bg-white shadow-inner transition group-hover:rotate-3 group-hover:scale-110"><Articulo nombre={p.nombre} className="size-14" /></span>
                    <span className="text-sm font-bold leading-tight">{p.nombre}</span>
                    <b className="whitespace-nowrap font-mono text-menta-osc">{bs(p.precio_venta)}</b>
                    <span className={`text-xs font-semibold ${p.nivel === 'normal' ? 'text-tinta/50' : 'text-ticket-osc'}`}>{p.stock_actual <= 0 ? 'Agotado' : `Quedan ${p.stock_actual}`}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
        <aside className="borde-ticket h-fit rounded-t-3xl pb-8 bg-papel-2 p-5 font-mono shadow-md ring-1 ring-tinta/10 xl:sticky xl:top-20">
          <h2 className="text-center font-display text-xl font-extrabold">Ticket actual</h2>
          <hr className="my-3 border-dashed border-tinta/30" />
          {carrito.length === 0 ? <p className="py-8 text-center text-sm text-tinta/60">Aún no hay productos en el ticket.</p> : (
            <ul className="max-h-64 space-y-2 [&>li]:animate-entrar overflow-y-auto text-sm">
              {carrito.map((l) => (
                <li key={l.id} className="flex items-center justify-between gap-2">
                  <span className="min-w-0 flex-1 truncate">{l.nombre}</span>
                  <span className="flex items-center gap-1">
                    <button type="button" onClick={() => cambiarCant(l.id, -1)} aria-label={`Quitar uno de ${l.nombre}`} className="grid size-6 place-items-center rounded-full bg-tinta/10 hover:bg-ticket hover:text-white"><Icono nombre="Minus" className="size-3" /></button>
                    <b className="w-6 text-center">{l.cantidad}</b>
                    <button type="button" onClick={() => agregar(l)} aria-label={`Agregar uno de ${l.nombre}`} className="grid size-6 place-items-center rounded-full bg-tinta/10 hover:bg-menta hover:text-white"><Icono nombre="Plus" className="size-3" /></button>
                  </span>
                  <span className="w-20 whitespace-nowrap text-right">{bs(l.precio_venta * l.cantidad)}</span>
                </li>
              ))}
            </ul>
          )}
          <hr className="my-3 border-dashed border-tinta/30" />
          <p className="flex justify-between text-xl font-bold"><span>TOTAL</span><span className="whitespace-nowrap">{bs(total)}</span></p>
          <div className="mt-4 grid grid-cols-3 gap-2 font-sans">
            {METODOS.map(([id, ic, t]) => <button key={id} type="button" onClick={() => setMetodo(id)} aria-pressed={metodo === id} className={`flex flex-col items-center gap-1 rounded-xl border-2 py-2 text-xs font-bold transition ${metodo === id ? 'border-ticket bg-ticket text-white' : 'border-tinta/15 bg-white hover:border-ticket'}`}><Icono nombre={ic} className="size-5" />{t}</button>)}
          </div>
          {metodo === 'efectivo' && (
            <label className="mt-3 block font-sans text-xs font-bold uppercase tracking-wider text-tinta/60"><span className="mb-1 block text-center">Cliente paga con</span>
              <input type="number" min="0" value={recibido} onChange={(e) => setRecibido(e.target.value)} placeholder={billeteSugerido(total) ? `Ej. ${billeteSugerido(total)}` : 'Monto recibido'} className="w-full rounded-xl border-2 border-tinta/10 bg-white px-3 py-2 text-center text-base font-bold focus:border-ticket focus:outline-none" />
              {recibido !== '' && <span className={`mt-1 block text-center text-sm normal-case ${faltante ? 'text-ticket-osc' : 'text-menta-osc'}`}>{faltante ? `Faltan ${bs(total - pagoNum)}` : `Cambio: ${bs(cambio(pagoNum, total))}`}</span>}
            </label>
          )}
          <label className="mt-3 block font-sans text-xs font-bold uppercase tracking-wider text-tinta/60"><span className="mb-1 block text-center">Cliente (opcional)</span>
            <select value={clienteId} onChange={(e) => setClienteId(e.target.value)} className="w-full rounded-xl border-2 border-tinta/10 bg-white px-3 py-2 text-center font-semibold normal-case"><option value="">Cliente general</option>{clientes.map((c) => <option key={c.id} value={c.id}>{c.nombre} {c.apellidos}</option>)}</select>
          </label>
          <button type="button" disabled={!carrito.length || cobrando || faltante} onClick={cobrar} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-menta py-3.5 font-sans text-lg font-extrabold text-white shadow-lg transition hover:bg-menta-osc disabled:cursor-not-allowed disabled:opacity-40"><Icono nombre="Check" className="size-5" />{cobrando ? 'Cobrando…' : `Cobrar ${bs(total)}`}</button>
          <p className="mt-2 text-center font-sans text-[11px] text-tinta/50">Pagos y facturación simulados en esta versión</p>
        </aside>
      </div>
      {recibo && (
        <ModalDos onCerrar={() => setRecibo(null)} tono="menta" icono="CircleCheck" titulo="Venta registrada" subtitulo={fechaHora(recibo.fecha_venta)} ancho="max-w-3xl"
          datos={[{ icono: 'Coins', etiqueta: 'Total', valor: bs(recibo.total) }, ...(recibo.recibido ? [{ icono: 'Banknote', etiqueta: 'Cambio', valor: bs(cambio(recibo.recibido, recibo.total)) }] : [])]}>
          <h3 className="mb-3 text-center font-display text-lg font-extrabold">Ticket N.º {recibo.folio.slice(-6)}</h3>
          <ul className="space-y-1 rounded-2xl bg-papel-2 p-4 font-mono text-sm">{recibo.lineas.map((l, i) => <li key={i} className="flex justify-between gap-2"><span>{l.cantidad} × {l.nombre}</span><span className="whitespace-nowrap">{bs(l.subtotal_linea)}</span></li>)}</ul>
          <p className="mt-3 text-center text-xs text-tinta/55">Ticket de ejemplo, sin valor fiscal.</p>
        </ModalDos>
      )}
    </div>
  );
}
