import Icono from '../../componentes/Icono.jsx';

/** Pestañas con icono y conteo, y a la derecha Imprimir y CSV. */
export default function Pestanas({ pestanas, activa, conteos, onCambiar, onCsv }) {
  return (
    <div className="flex flex-col items-center justify-between gap-3 rounded-t-3xl border-b border-tinta/10 bg-white px-4 py-3 sm:flex-row">
      <div role="tablist" className="flex flex-wrap justify-center gap-2">
        {pestanas.map((p) => (
          <button key={p.id} role="tab" type="button" aria-selected={activa === p.id} onClick={() => onCambiar(p.id)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${activa === p.id ? 'bg-tinta text-white shadow' : 'bg-tinta/5 text-tinta/70 hover:bg-tinta/10'}`}>
            <Icono nombre={p.icono} className="size-4" />{p.etiqueta}
            <span className={`rounded-full px-2 py-0.5 text-xs ${activa === p.id ? 'bg-ticket text-white' : 'bg-white'}`}>{conteos?.[p.id] ?? 0}</span>
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={() => window.print()} className="flex items-center gap-2 rounded-xl border-2 border-tinta/15 px-3 py-2 text-sm font-bold hover:bg-tinta/5"><Icono nombre="Printer" className="size-4" />Imprimir</button>
        <button type="button" onClick={onCsv} className="flex items-center gap-2 rounded-xl border-2 border-tinta/15 px-3 py-2 text-sm font-bold hover:bg-tinta/5"><Icono nombre="Download" className="size-4" />CSV</button>
      </div>
    </div>
  );
}
