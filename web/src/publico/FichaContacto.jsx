import { useState } from 'react';
import Icono from '../componentes/Icono.jsx';
import { atendiendoAhora } from '../lib/horario.js';
import { CONTACTO } from './datos.js';

const Fila = ({ icono, children }) => (
  <li className="flex items-center gap-3">
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-etiqueta"><Icono nombre={icono} className="size-5" /></span>
    <span className="min-w-0 text-sm text-white/85">{children}</span>
  </li>
);

/** Columna de contacto del pie: teléfono, correo con copiar, dirección y horario con insignia en vivo. */
export default function FichaContacto() {
  const [copiado, setCopiado] = useState(false);
  const abierto = atendiendoAhora();
  const copiar = async () => {
    try { await navigator.clipboard.writeText(CONTACTO.correo); } catch { /* sin permiso: se ignora */ }
    setCopiado(true); setTimeout(() => setCopiado(false), 1800);
  };
  return (
    <ul className="space-y-3">
      <Fila icono="Phone"><a href={`tel:${CONTACTO.telefono.replaceAll(' ', '')}`} className="font-display text-base font-bold text-white hover:text-etiqueta">{CONTACTO.telefono}</a></Fila>
      <Fila icono="Mail">
        <span className="flex items-center gap-2 break-all">{CONTACTO.correo}
          <button type="button" onClick={copiar} aria-label="Copiar correo" className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/10 hover:bg-white hover:text-tinta"><Icono nombre={copiado ? 'Check' : 'Copy'} className="size-3.5" /></button>
        </span>
        {copiado && <span role="status" className="block text-xs text-menta">Correo copiado</span>}
      </Fila>
      <Fila icono="MapPin">{CONTACTO.ciudad}</Fila>
      <Fila icono="Clock">
        <span className="block">{CONTACTO.horario}</span>
        <span className={`mt-1 inline-flex items-center gap-1.5 text-xs font-bold ${abierto ? 'text-menta' : 'text-etiqueta'}`}>
          <i className={`size-2 rounded-full ${abierto ? 'animate-latido bg-menta' : 'bg-etiqueta'}`} />{abierto ? 'Atendiendo ahora' : 'Fuera de horario · te respondemos al abrir'}
        </span>
      </Fila>
    </ul>
  );
}
