import Icono from '../../componentes/Icono.jsx';
import Modal from './Modal.jsx';
import { color } from './colores.js';

/**
 * Ventana de dos columnas llenas: panel de color con icono (o inicial) y datos reales,
 * y a su lado el contenido sin repetir lo del panel.
 */
export default function ModalDos({ onCerrar, tono = 'ticket', icono, inicial, titulo, subtitulo, datos = [], pie, ancho, children, pieAcciones }) {
  const c = color(tono);
  return (
    <Modal onCerrar={onCerrar} etiqueta={titulo} ancho={ancho}>
      <div className="grid md:grid-cols-[17rem_1fr]">
        <aside className={`relative flex flex-col items-center gap-4 overflow-hidden bg-gradient-to-b p-6 text-center ${c.panel}`}>
          <div className="fondo-puntos absolute inset-0 opacity-10" />
          <span aria-hidden="true" className="absolute -right-10 -top-10 size-32 rounded-full bg-white/15" />
          <span aria-hidden="true" className="absolute -bottom-12 -left-12 size-40 rounded-full bg-white/10" />
          <span className="animate-flotar relative grid size-20 place-items-center rounded-3xl bg-white/20 font-display text-3xl font-extrabold ring-4 ring-white/25">
            {inicial ? inicial : <Icono nombre={icono} className="size-9" />}
          </span>
          <div className="relative">
            <h2 className="font-display text-xl font-extrabold leading-tight">{titulo}</h2>
            {subtitulo && <p className="mt-1 text-sm opacity-85">{subtitulo}</p>}
          </div>
          <dl className="relative mt-auto grid w-full gap-2 text-left">
            {datos.map((d) => (
              <div key={d.etiqueta} className="flex items-center gap-3 rounded-xl bg-white/15 px-3 py-2">
                <Icono nombre={d.icono} className="size-4 shrink-0" />
                <div className="min-w-0"><dt className="text-[11px] uppercase tracking-wider opacity-75">{d.etiqueta}</dt><dd className="whitespace-nowrap font-bold">{d.valor}</dd></div>
              </div>
            ))}
          </dl>
        </aside>
        <div className="flex max-h-[80vh] flex-col">
          <button type="button" onClick={onCerrar} aria-label="Cerrar" className="ml-auto mr-3 mt-3 grid size-9 place-items-center rounded-xl text-tinta/60 hover:bg-tinta/10"><Icono nombre="X" /></button>
          <div className="flex-1 overflow-y-auto px-6 pb-4 pt-1">{children}</div>
          <div className="flex flex-wrap justify-center gap-3 border-t border-tinta/10 bg-papel/60 px-6 py-4">
            {pieAcciones || <button type="button" onClick={onCerrar} className="rounded-xl bg-tinta px-8 py-2.5 font-bold text-white hover:bg-tinta-3">Cerrar</button>}
          </div>
          {pie}
        </div>
      </div>
    </Modal>
  );
}
