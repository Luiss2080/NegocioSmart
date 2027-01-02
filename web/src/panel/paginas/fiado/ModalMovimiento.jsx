import { useEffect, useState } from 'react';
import Icono from '../../../componentes/Icono.jsx';
import { api } from '../../../lib/api.js';
import { bs, etiqueta, fechaHora } from '../../../lib/formato.js';
import ModalDos from '../../ui/ModalDos.jsx';

const campo = 'w-full rounded-xl border-2 border-tinta/10 bg-papel px-3 py-2.5 text-center font-semibold focus:border-ticket focus:outline-none';

/** Anota un fiado o un abono y muestra los últimos movimientos del vecino. */
export default function ModalMovimiento({ tipo, vecino, clientes, puede, onCerrar, onHecho }) {
  const [clienteId, setClienteId] = useState(vecino?.cliente_id ?? '');
  const [monto, setMonto] = useState('');
  const [detalle, setDetalle] = useState('');
  const [historial, setHistorial] = useState({ saldo: vecino?.saldo ?? 0, movimientos: [] });
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (!clienteId) return;
    api(`/fiados/${clienteId}`).then(setHistorial).catch((e) => setError(e.message));
  }, [clienteId]);

  const guardar = async (e) => {
    e.preventDefault();
    setGuardando(true); setError('');
    try {
      await api('/fiados', { metodo: 'POST', cuerpo: { cliente_id: Number(clienteId), tipo, monto, detalle } });
      onHecho(tipo === 'abono' ? 'Abono anotado' : 'Fiado anotado');
    } catch (err) { setError(err.message); setGuardando(false); }
  };
  const abono = tipo === 'abono';
  const nombre = vecino ? `${vecino.nombre} ${vecino.apellidos || ''}`.trim() : 'Nuevo fiado';

  return (
    <ModalDos onCerrar={onCerrar} tono={abono ? 'menta' : 'ticket'} icono="Wallet" titulo={puede ? (abono ? 'Registrar abono' : 'Anotar fiado') : 'Libreta'} subtitulo={nombre} ancho="max-w-3xl"
      datos={[{ icono: 'Coins', etiqueta: 'Debe ahora', valor: bs(historial.saldo) }, { icono: 'History', etiqueta: 'Movimientos', valor: String(historial.movimientos.length) }]}
      pieAcciones={(
        <>
          <button type="button" onClick={onCerrar} className="rounded-xl border-2 border-tinta/20 px-6 py-2.5 font-bold hover:bg-tinta/5">Cancelar</button>
          {puede && <button form="form-fiado" disabled={guardando} className="flex items-center gap-2 rounded-xl bg-menta px-7 py-2.5 font-bold text-white hover:bg-menta-osc disabled:opacity-60"><Icono nombre="Save" className="size-4" />{guardando ? 'Guardando…' : 'Guardar'}</button>}
        </>
      )}>
      <form id="form-fiado" onSubmit={guardar} className="space-y-3">
        {!vecino && (
          <label className="block text-center text-xs font-bold uppercase tracking-wider text-tinta/60">Vecino
            <select required value={clienteId} onChange={(e) => setClienteId(e.target.value)} className={`mt-1 normal-case ${campo}`}>
              <option value="">Elige un cliente</option>
              {clientes.map((c) => <option key={c.id} value={c.id}>{c.nombre} {c.apellidos}</option>)}
            </select>
          </label>
        )}
        <label className="block text-center text-xs font-bold uppercase tracking-wider text-tinta/60">Monto en Bs
          <input required type="number" min="0.01" step="0.01" max={abono ? historial.saldo : undefined} value={monto} onChange={(e) => setMonto(e.target.value)} className={`mt-1 text-2xl ${campo}`} />
        </label>
        <label className="block text-center text-xs font-bold uppercase tracking-wider text-tinta/60">Detalle
          <input maxLength={120} value={detalle} onChange={(e) => setDetalle(e.target.value)} placeholder={abono ? 'Pago en efectivo' : 'Qué se llevó'} className={`mt-1 normal-case ${campo}`} />
        </label>
        {error && <p role="alert" className="rounded-xl bg-ticket-claro px-3 py-2 text-center text-sm font-bold text-ticket-osc">{error}</p>}
      </form>
      {historial.movimientos.length > 0 && (
        <ul className="mt-4 max-h-44 space-y-1.5 overflow-y-auto">
          {historial.movimientos.map((m) => (
            <li key={m.id} className="flex items-center justify-between gap-2 rounded-xl bg-papel px-3 py-2 text-sm">
              <span className="min-w-0"><b className="block truncate">{m.detalle || etiqueta(m.tipo)}</b><span className="text-xs text-tinta/55">{fechaHora(m.fecha)}</span></span>
              <b className={`whitespace-nowrap ${m.tipo === 'abono' ? 'text-menta-osc' : 'text-ticket-osc'}`}>{m.tipo === 'abono' ? '−' : '+'} {bs(m.monto)}</b>
            </li>
          ))}
        </ul>
      )}
    </ModalDos>
  );
}
