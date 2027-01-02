import { useCallback, useEffect, useState } from 'react';
import Icono from '../../componentes/Icono.jsx';
import Vacio from '../../componentes/Vacio.jsx';
import { api } from '../../lib/api.js';
import { bs } from '../../lib/formato.js';
import { useSesion } from '../../lib/sesion.jsx';
import { useAviso } from '../ui/Avisos.jsx';
import CabeceraModulo from '../ui/CabeceraModulo.jsx';
import Cifras from '../ui/Cifras.jsx';
import ModalMovimiento from './fiado/ModalMovimiento.jsx';
import TarjetaDeuda from './fiado/TarjetaDeuda.jsx';

const FILTROS = [['deben', 'Deben'], ['aldia', 'Al día'], ['todos', 'Todos']];

export default function Fiado({ onCambio }) {
  const { puede } = useSesion();
  const avisar = useAviso();
  const [datos, setDatos] = useState(null);
  const [clientes, setClientes] = useState([]);
  const [filtro, setFiltro] = useState('deben');
  const [modal, setModal] = useState(null);
  const edita = puede('clientes', 'w');

  const cargar = useCallback(() => { api('/fiados').then(setDatos).catch((e) => avisar(e.message, 'error')); }, [avisar]);
  useEffect(() => {
    cargar();
    api('/clientes', { params: { por_pagina: 100, orden: 'nombre', dir: 'asc' } }).then((r) => setClientes(r.items)).catch(() => {});
  }, [cargar]);

  const items = datos?.items ?? [];
  const cuenta = { deben: items.filter((i) => i.saldo > 0).length, aldia: items.filter((i) => i.saldo <= 0).length, todos: items.length };
  const visibles = items.filter((i) => filtro === 'todos' || (filtro === 'deben' ? i.saldo > 0 : i.saldo <= 0));
  const viejos = items.filter((i) => i.saldo > 0 && i.dias >= 15);
  const hecho = (texto) => { setModal(null); avisar(texto); cargar(); onCambio?.(); };

  return (
    <div>
      <CabeceraModulo grupo="Personas" icono="Wallet" antetitulo="Personas · libreta" titulo="Libreta de" resalte="fiado" texto="El cuaderno de siempre, sin borrones: quién debe, desde cuándo y un recordatorio amable por WhatsApp."
        acciones={edita && <button type="button" onClick={() => setModal({ tipo: 'cargo' })} className="flex items-center gap-2 rounded-xl bg-ticket px-4 py-2.5 font-bold shadow-lg hover:bg-ticket-osc"><Icono nombre="Plus" className="size-5" />Anotar fiado</button>} />
      {datos && <Cifras cifras={[
        { titulo: 'Por cobrar', valor: bs(datos.por_cobrar), icono: 'Coins', detalle: 'en la libreta', tono: 'ticket' },
        { titulo: 'Deben hoy', valor: datos.deudores, icono: 'Users', detalle: 'vecinos', tono: 'menta' },
        { titulo: 'Deuda promedio', valor: bs(datos.deudores ? datos.por_cobrar / datos.deudores : 0), icono: 'Calculator', detalle: 'por vecino', tono: 'etiqueta' },
        { titulo: 'Con 15 días o más', valor: viejos.length, icono: 'Clock', detalle: bs(viejos.reduce((s, i) => s + i.saldo, 0)), tono: 'tinta' },
      ]} />}
      <div className="mb-5 flex flex-wrap justify-center gap-2" role="group" aria-label="Filtrar libreta">
        {FILTROS.map(([id, t]) => <button key={id} type="button" aria-pressed={filtro === id} onClick={() => setFiltro(id)} className={`rounded-full px-4 py-2 text-sm font-bold transition ${filtro === id ? 'bg-tinta text-white' : 'bg-white shadow hover:bg-papel'}`}>{t} <span className="ml-1 rounded-full bg-ticket/20 px-2 text-xs">{cuenta[id]}</span></button>)}
      </div>
      {!datos ? <p className="py-10 text-center font-display text-lg">Abriendo la libreta…</p> : visibles.length === 0 ? (
        <Vacio escena="libreta" titulo="Nadie en esta hoja" texto="Cuando fíes a un vecino aparecerá aquí con su saldo." className="rounded-3xl bg-white shadow-md" />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibles.map((v, i) => <TarjetaDeuda key={v.cliente_id} v={v} orden={i} puede={edita} onAbrir={(tipo, vecino) => setModal({ tipo, vecino })} />)}
        </div>
      )}
      {modal && <ModalMovimiento tipo={modal.tipo} vecino={modal.vecino} clientes={clientes} puede={edita} onCerrar={() => setModal(null)} onHecho={hecho} />}
    </div>
  );
}
