import { useEffect, useState } from 'react';
import Icono from '../../componentes/Icono.jsx';
import { api } from '../../lib/api.js';
import CabeceraModulo from '../ui/CabeceraModulo.jsx';
import { useAviso } from '../ui/Avisos.jsx';

const CAMPOS = [
  ['negocio_nombre', 'Nombre del negocio', 'Store'], ['negocio_telefono', 'Teléfono', 'Phone'], ['negocio_direccion', 'Dirección', 'MapPin'],
  ['negocio_nit', 'NIT (opcional)', 'IdCard'], ['tasa_impuesto', 'Impuesto (0.13 = 13 %)', 'Percent'], ['ticket_pie', 'Mensaje al pie del ticket', 'ReceiptText'],
];

export default function Ajustes() {
  const avisar = useAviso();
  const [v, setV] = useState(null);
  const [guardando, setGuardando] = useState(false);
  useEffect(() => { api('/ajustes').then(setV).catch((e) => avisar(e.message, 'error')); }, [avisar]);
  const guardar = async (e) => {
    e.preventDefault(); setGuardando(true);
    try { setV(await api('/ajustes', { metodo: 'PUT', cuerpo: v })); avisar('Ajustes guardados'); } catch (err) { avisar(err.message, 'error'); } finally { setGuardando(false); }
  };
  return (
    <div>
      <CabeceraModulo grupo="Administración" icono="Settings" antetitulo="Administración · negocio" titulo="Ajustes" resalte="de la tienda" texto="Los datos que salen en tu ticket y el impuesto que se aplica al cobrar." />
      {v && (
        <form onSubmit={guardar} className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-md ring-1 ring-tinta/10">
          <div className="grid gap-4 sm:grid-cols-2">
            {CAMPOS.map(([k, t, ic]) => (
              <label key={k} className={`block ${['negocio_direccion', 'ticket_pie'].includes(k) ? 'sm:col-span-2' : ''}`}>
                <span className="mb-1 block text-center text-xs font-bold uppercase tracking-wider text-tinta/60">{t}</span>
                <span className="relative block"><Icono nombre={ic} className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ticket" /><input value={v[k] ?? ''} onChange={(e) => setV({ ...v, [k]: e.target.value })} className="w-full rounded-xl border-2 border-tinta/10 py-2.5 pl-10 pr-3 text-center font-semibold focus:border-ticket focus:outline-none" /></span>
              </label>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-tinta/60">Moneda: <b>Bolivianos (Bs)</b>. Pagos y facturación son simulados en esta versión.</p>
          <div className="mt-5 flex justify-center"><button disabled={guardando} className="flex items-center gap-2 rounded-xl bg-menta px-8 py-3 font-bold text-white hover:bg-menta-osc disabled:opacity-60"><Icono nombre="Save" className="size-5" />{guardando ? 'Guardando…' : 'Guardar cambios'}</button></div>
        </form>
      )}
    </div>
  );
}
