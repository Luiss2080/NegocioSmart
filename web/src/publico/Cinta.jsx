import Icono from '../componentes/Icono.jsx';
import { CINTA } from './datos.js';

/** Cinta en movimiento con las ventajas del producto. */
export default function Cinta() {
  const items = [...CINTA, ...CINTA];
  return (
    <div className="relative z-10 -mt-px overflow-hidden bg-ticket py-3 text-white shadow-lg" aria-label="Ventajas de NegocioSmart">
      <div className="animate-cinta flex w-max gap-10 whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-3 font-display text-sm font-bold uppercase tracking-wider">
            <Icono nombre="Star" className="size-4 text-etiqueta" />{t}
          </span>
        ))}
      </div>
      <div aria-hidden="true" className="animate-cinta mt-2 flex w-max gap-8 whitespace-nowrap text-etiqueta [animation-direction:reverse]">
        {[...items].reverse().map((t, i) => <span key={i} className="font-mono text-xs uppercase tracking-widest text-white/80">•••  {t}</span>)}
      </div>
    </div>
  );
}
