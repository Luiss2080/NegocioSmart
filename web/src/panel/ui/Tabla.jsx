import Articulo from '../../componentes/Articulo.jsx';
import Icono from '../../componentes/Icono.jsx';
import Vacio from '../../componentes/Vacio.jsx';

const TONOS = {
  ver: 'bg-tinta/10 text-tinta hover:bg-tinta hover:text-white',
  editar: 'bg-etiqueta-claro text-[#7a5600] hover:bg-etiqueta',
  borrar: 'bg-ticket-claro text-ticket-osc hover:bg-ticket hover:text-white',
  extra: 'bg-menta-claro text-menta-osc hover:bg-menta hover:text-white',
};

/** Tabla centrada con icono por columna (también en Acciones) y botones Ver, Editar y Borrar. */
export default function Tabla({ columnas, filas, acciones, cargando, vacio }) {
  if (!cargando && filas.length === 0) return vacio;
  return (
    <div className="overflow-x-auto bg-white">
      <table className="w-full min-w-[44rem] text-center text-sm">
        <thead className="border-b-2 border-ticket/40 bg-gradient-to-r from-ticket-claro via-etiqueta-claro to-menta-claro text-xs uppercase tracking-wider text-tinta/70">
          <tr>
            {columnas.map((c) => <th key={c.clave} scope="col" className="px-3 py-3"><span className="inline-flex items-center justify-center gap-1.5"><Icono nombre={c.icono} className="size-4 text-ticket" />{c.titulo}</span></th>)}
            <th scope="col" className="px-3 py-3"><span className="inline-flex items-center justify-center gap-1.5"><Icono nombre="Settings" className="size-4 text-ticket" />Acciones</span></th>
          </tr>
        </thead>
        <tbody className={cargando ? 'opacity-50' : ''}>
          {filas.map((f) => (
            <tr key={f.id} className="border-t border-tinta/5 transition odd:bg-papel/30 hover:bg-etiqueta-claro/60">
              {columnas.map((c) => <td key={c.clave} className="px-3 py-3 align-middle">{c.render ? c.render(f) : (f[c.clave] ?? 'Sin dato')}</td>)}
              <td className="px-3 py-3 align-middle">
                <div className="flex items-center justify-center gap-1.5">
                  {acciones.filter((a) => !a.mostrar || a.mostrar(f)).map((a) => (
                    <button key={a.id} type="button" onClick={() => a.alHacer(f)} title={a.etiqueta} aria-label={`${a.etiqueta} ${f.nombre || f.folio || ''}`}
                      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${TONOS[a.tono || a.id] || TONOS.extra}`}>
                      <Icono nombre={a.icono} className="size-3.5" />{a.etiqueta}
                    </button>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Celda con avatar o icono en un bloque de ancho fijo para que todo quede en la misma vertical. */
export function CeldaIdentidad({ icono, inicial, articulo, tono = 'suave', titulo, subtitulo }) {
  const fondos = { suave: 'bg-ticket-claro text-ticket-osc', menta: 'bg-menta-claro text-menta-osc', etiqueta: 'bg-etiqueta-claro text-[#7a5600]', tinta: 'bg-tinta/10 text-tinta' };
  return (
    <div className="mx-auto flex w-56 items-center gap-3 text-left">
      <span className={`grid size-10 shrink-0 place-items-center rounded-xl font-display font-extrabold ${fondos[tono]}`}>{articulo ? <Articulo nombre={titulo} className="size-9" /> : inicial || <Icono nombre={icono} className="size-5" />}</span>
      <span className="min-w-0"><b className="block truncate">{titulo}</b>{subtitulo && <span className="block truncate text-xs text-tinta/55">{subtitulo}</span>}</span>
    </div>
  );
}

export function Pildora({ tono = 'tinta', icono, children }) {
  const t = { tinta: 'bg-tinta/10 text-tinta', menta: 'bg-menta-claro text-menta-osc', ticket: 'bg-ticket-claro text-ticket-osc', etiqueta: 'bg-etiqueta-claro text-[#7a5600]' }[tono];
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${t}`}>{icono && <Icono nombre={icono} className="size-3.5" />}{children}</span>;
}

const ESCENA_VACIO = { Package: 'cajas', Users: 'gente', Truck: 'camion', ClipboardList: 'camion', Coins: 'billetes', History: 'billetes', ReceiptText: 'caja', UserCog: 'llaves', Activity: 'libreta', AlertTriangle: 'llaves' };

export function EstadoVacio({ icono = 'Package', titulo, texto, accion, onAccion }) {
  return (
    <Vacio escena={ESCENA_VACIO[icono]} titulo={titulo} texto={texto} className="bg-white">
      {accion && <button type="button" onClick={onAccion} className="rounded-xl bg-ticket px-5 py-2.5 font-bold text-white hover:bg-ticket-osc">{accion}</button>}
    </Vacio>
  );
}
