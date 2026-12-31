import Icono from '../../componentes/Icono.jsx';

export default function Paginacion({ pagina, porPagina, total, onPagina, onPorPagina }) {
  const paginas = Math.max(Math.ceil(total / porPagina), 1);
  const desde = total ? (pagina - 1) * porPagina + 1 : 0;
  const hasta = Math.min(pagina * porPagina, total);
  const visibles = [...new Set([1, pagina - 1, pagina, pagina + 1, paginas])].filter((n) => n >= 1 && n <= paginas).sort((a, b) => a - b);
  const boton = 'grid size-9 place-items-center rounded-lg font-bold transition disabled:opacity-30';
  return (
    <nav aria-label="Paginación" className="flex flex-col items-center justify-between gap-3 rounded-b-3xl bg-white px-4 py-4 text-sm sm:flex-row">
      <p className="text-tinta/60">Mostrando <b>{desde}-{hasta}</b> de <b>{total}</b></p>
      <div className="flex items-center gap-1">
        <button type="button" className={`${boton} hover:bg-tinta/10`} disabled={pagina <= 1} onClick={() => onPagina(pagina - 1)} aria-label="Página anterior"><Icono nombre="ChevronLeft" className="size-4" /></button>
        {visibles.map((n, i) => (
          <span key={n} className="flex items-center gap-1">
            {i > 0 && n - visibles[i - 1] > 1 && <span className="px-1 text-tinta/40">…</span>}
            <button type="button" aria-current={n === pagina ? 'page' : undefined} onClick={() => onPagina(n)} className={`${boton} ${n === pagina ? 'bg-ticket text-white' : 'hover:bg-tinta/10'}`}>{n}</button>
          </span>
        ))}
        <button type="button" className={`${boton} hover:bg-tinta/10`} disabled={pagina >= paginas} onClick={() => onPagina(pagina + 1)} aria-label="Página siguiente"><Icono nombre="ChevronRight" className="size-4" /></button>
      </div>
      <label className="flex items-center gap-2 text-tinta/60">Filas
        <select value={porPagina} onChange={(e) => onPorPagina(Number(e.target.value))} className="rounded-lg border-2 border-tinta/10 bg-white px-2 py-1 font-bold text-tinta">
          {[10, 25, 50].map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
    </nav>
  );
}
