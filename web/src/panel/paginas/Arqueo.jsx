import { useEffect, useState } from 'react';
import Icono from '../../componentes/Icono.jsx';
import { api } from '../../lib/api.js';
import { bs, fechaHora } from '../../lib/formato.js';
import CabeceraModulo from '../ui/CabeceraModulo.jsx';
import Confirmar from '../ui/Confirmar.jsx';
import { useAviso } from '../ui/Avisos.jsx';

const DEN = [['200', 'Billete', 'Bs 200'], ['100', 'Billete', 'Bs 100'], ['50', 'Billete', 'Bs 50'], ['20', 'Billete', 'Bs 20'], ['10', 'Billete', 'Bs 10'], ['5', 'Moneda', 'Bs 5'], ['2', 'Moneda', 'Bs 2'], ['1', 'Moneda', 'Bs 1'], ['0.5', 'Moneda', '50 cts']];

/** Arqueo por billetes y monedas bolivianos: cuenta el efectivo y compáralo con el sistema. */
export default function Arqueo({ onCambio }) {
  const avisar = useAviso();
  const [res, setRes] = useState(null);
  const [conteo, setConteo] = useState({});
  const [nota, setNota] = useState('');
  const [confirmar, setConfirmar] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [hecho, setHecho] = useState(null);
  useEffect(() => { api('/caja/resumen').then(setRes).catch((e) => avisar(e.message, 'error')); }, [avisar]);

  const contado = DEN.reduce((s, [d]) => s + Number(d) * (Number(conteo[d]) || 0), 0);
  const esperado = res?.efectivo.total ?? 0;
  const dif = Math.round((contado - esperado) * 100) / 100;
  const estado = dif === 0 ? ['menta', 'CircleCheck', 'Cuadra al centavo'] : dif > 0 ? ['etiqueta', 'TrendingUp', `Sobran ${bs(dif)}`] : ['ticket', 'AlertTriangle', `Faltan ${bs(-dif)}`];
  const tonos = { menta: 'bg-menta text-white', etiqueta: 'bg-etiqueta text-tinta', ticket: 'bg-ticket text-white' };

  const cerrar = async () => {
    setCargando(true);
    try {
      const r = await api('/caja/cierre', { metodo: 'POST', cuerpo: { conteo, nota } });
      setHecho(r); setConfirmar(false); setConteo({}); setNota(''); onCambio?.();
      avisar('Cierre de caja registrado');
    } catch (e) { avisar(e.message, 'error'); setConfirmar(false); } finally { setCargando(false); }
  };

  return (
    <div>
      <CabeceraModulo grupo="Ventas" icono="Coins" antetitulo="Ventas · fin del día" titulo="Arqueo" resalte="y cierre de caja" texto="Cuenta tus billetes y monedas. Te decimos al instante si sobra o falta." />
      {res && (
        <section className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Resumen del día">
          {[['Efectivo esperado', bs(res.efectivo.total), 'Banknote', `${res.efectivo.cantidad} tickets`], ['Cobrado por QR', bs(res.qr.total), 'QrCode', `${res.qr.cantidad} tickets`], ['Con tarjeta', bs(res.tarjeta.total), 'CreditCard', `${res.tarjeta.cantidad} tickets`], ['Total del día', bs(res.total), 'Coins', `${res.cantidad_ventas} tickets`]].map(([t, v, ic, s]) => (
            <article key={t} className="rounded-2xl border-b-4 border-menta bg-white p-4 text-center shadow-md"><Icono nombre={ic} className="mx-auto size-6 text-menta-osc" /><p className="mt-1 text-xs font-bold uppercase tracking-wider text-tinta/55">{t}</p><p className="whitespace-nowrap font-display text-2xl font-extrabold">{v}</p><p className="text-xs text-tinta/55">{s}</p></article>
          ))}
        </section>
      )}
      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <section className="rounded-3xl bg-white p-5 shadow-md ring-1 ring-tinta/10">
          <h2 className="mb-4 text-center font-display text-lg font-extrabold">Cuenta tu efectivo</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {DEN.map(([d, tipo, t]) => (
              <label key={d} className={`block rounded-2xl p-3 text-center ring-1 ring-tinta/10 ${tipo === 'Billete' ? 'bg-menta-claro' : 'bg-etiqueta-claro'}`}>
                <span className="flex items-center justify-center gap-1 text-sm font-extrabold"><Icono nombre={tipo === 'Billete' ? 'Banknote' : 'Coins'} className="size-4" />{t}</span>
                <input type="number" min="0" inputMode="numeric" aria-label={`Cantidad de ${tipo.toLowerCase()}s de ${t}`} value={conteo[d] ?? ''} onChange={(e) => { setHecho(null); setConteo({ ...conteo, [d]: e.target.value }); }} placeholder="0" className="mt-2 w-full rounded-xl border-2 border-tinta/10 bg-white py-2 text-center text-lg font-bold focus:border-ticket focus:outline-none" />
                <span className="mt-1 block whitespace-nowrap text-xs text-tinta/60">{bs(Number(d) * (Number(conteo[d]) || 0))}</span>
              </label>
            ))}
          </div>
        </section>
        <aside className="h-fit space-y-4 rounded-3xl bg-white p-5 text-center shadow-md ring-1 ring-tinta/10">
          <h2 className="font-display text-lg font-extrabold">Resultado</h2>
          <p className="text-sm text-tinta/60">Contado</p><p className="whitespace-nowrap font-display text-4xl font-extrabold">{bs(contado)}</p>
          <p className="text-sm text-tinta/60">Esperado según el sistema: <b className="whitespace-nowrap">{bs(esperado)}</b></p>
          <p className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-3 font-bold ${tonos[estado[0]]}`}><Icono nombre={estado[1]} className="size-5" />{estado[2]}</p>
          <label className="block text-left text-xs font-bold uppercase tracking-wider text-tinta/60"><span className="mb-1 block text-center">Nota (opcional)</span><input value={nota} onChange={(e) => setNota(e.target.value)} className="w-full rounded-xl border-2 border-tinta/10 px-3 py-2 text-center font-semibold normal-case focus:border-ticket focus:outline-none" /></label>
          <button type="button" disabled={contado === 0} onClick={() => setConfirmar(true)} className="flex w-full items-center justify-center gap-2 rounded-xl bg-tinta py-3 font-bold text-white hover:bg-tinta-3 disabled:opacity-40"><Icono nombre="Save" className="size-5" />Cerrar caja</button>
          {hecho && <p role="status" className="rounded-xl bg-menta-claro px-3 py-2 text-sm font-bold text-menta-osc">Cierre guardado el {fechaHora(new Date(Date.now() - 4 * 3600000).toISOString().slice(0, 19))}: diferencia {bs(hecho.diferencia)}</p>}
        </aside>
      </div>
      {confirmar && (
        <Confirmar titulo="Cerrar la caja" mensaje="¿Registrar este cierre de caja?" accion="Cerrar caja" tono="menta" icono="Coins" cargando={cargando} onConfirmar={cerrar} onCancelar={() => setConfirmar(false)}
          detalle={[{ icono: 'Banknote', etiqueta: 'Contado', valor: bs(contado) }, { icono: 'Calculator', etiqueta: 'Esperado', valor: bs(esperado) }, { icono: 'ArrowDownUp', etiqueta: 'Diferencia', valor: bs(dif) }]} />
      )}
    </div>
  );
}
