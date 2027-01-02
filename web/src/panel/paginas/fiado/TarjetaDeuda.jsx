import Icono from '../../../componentes/Icono.jsx';
import { bs, fecha } from '../../../lib/formato.js';
import { enlaceWa, recordatorioFiado } from '../../../lib/mensajes.js';

/** Hoja de la libreta de un vecino: cuánto debe, hace cuánto y qué hacer. */
export default function TarjetaDeuda({ v, orden, puede, onAbrir }) {
  const debe = v.saldo > 0;
  const tono = !debe ? 'bg-menta' : v.dias >= 15 ? 'bg-ticket' : 'bg-etiqueta';
  const wa = debe && enlaceWa(v.telefono, recordatorioFiado(v.nombre, v.saldo));
  return (
    <article style={{ animationDelay: `${orden * 60}ms` }} className="animate-entrar relative overflow-hidden rounded-3xl bg-white p-5 pl-7 text-center shadow-md ring-1 ring-tinta/10 transition hover:-translate-y-1 hover:shadow-xl">
      <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-2.5 ${tono}`} />
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-papel-2 font-display text-2xl font-extrabold">{v.nombre[0]}</span>
      <h3 className="mt-2 font-display text-lg font-extrabold">{v.nombre} {v.apellidos}</h3>
      <p className="text-xs text-tinta/55">{debe ? (v.dias ? `Debe desde hace ${v.dias} ${v.dias === 1 ? 'día' : 'días'}` : 'Anotado hoy') : `Al día · ${fecha(v.ultimo)}`}</p>
      <p className={`my-3 whitespace-nowrap font-display text-3xl font-extrabold ${debe ? 'text-ticket-osc' : 'text-menta-osc'}`}>{bs(v.saldo)}</p>
      <div className="flex flex-wrap justify-center gap-2 text-xs font-bold">
        {puede && debe && <button type="button" onClick={() => onAbrir('abono', v)} className="flex items-center gap-1 rounded-lg bg-menta px-3 py-2 text-white hover:bg-menta-osc"><Icono nombre="Banknote" className="size-3.5" />Abonar</button>}
        <button type="button" onClick={() => onAbrir('cargo', v)} className="flex items-center gap-1 rounded-lg bg-tinta/10 px-3 py-2 hover:bg-tinta hover:text-white"><Icono nombre={puede ? 'Plus' : 'Eye'} className="size-3.5" />{puede ? 'Fiar más' : 'Ver'}</button>
        {wa && <a href={wa} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-lg bg-[#25D366] px-3 py-2 text-white hover:brightness-95"><Icono nombre="MessageCircle" className="size-3.5" />Recordar</a>}
      </div>
    </article>
  );
}
