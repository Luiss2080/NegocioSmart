import { Link } from 'react-router-dom';
import Icono from '../componentes/Icono.jsx';
import Redes from '../componentes/Redes.jsx';
import { Marca } from './Cabecera.jsx';
import { CONTACTO, NAV, wa } from './datos.js';

const Columna = ({ icono, titulo, children }) => (
  <div>
    <h3 className="mb-4 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-widest text-etiqueta">
      <Icono nombre={icono} className="size-4" />{titulo}
    </h3>
    {children}
  </div>
);

export default function Pie() {
  return (
    <footer className="relative isolate overflow-hidden bg-tinta text-white">
      <div className="fondo-puntos pointer-events-none absolute inset-0 -z-10 text-white/[0.06]" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <Marca claro />
          <p className="mt-4 text-sm text-white/70">Caja e inventario que funciona sin internet, hecho para las tiendas de barrio de Santa Cruz.</p>
          <div className="mt-5"><Redes tema="claro" centrado={false} /></div>
          <p className="mt-2 text-xs text-white/50">Perfiles de ejemplo.</p>
        </div>
        <Columna icono="Layers" titulo="Producto">
          <ul className="space-y-2 text-sm text-white/75">
            {NAV.map((n) => <li key={n.href}><a className="hover:text-etiqueta" href={n.href}>{n.texto}</a></li>)}
          </ul>
        </Columna>
        <Columna icono="User" titulo="Cuenta">
          <ul className="space-y-2 text-sm text-white/75">
            <li><Link className="hover:text-etiqueta" to="/ingresar">Entrar al panel</Link></li>
            <li><a className="hover:text-etiqueta" href="#demo">Pedir una demo</a></li>
            <li><a className="hover:text-etiqueta" href={wa('Hola, necesito soporte con NegocioSmart')}>Soporte por WhatsApp</a></li>
          </ul>
        </Columna>
        <Columna icono="MapPin" titulo="Contacto">
          <ul className="space-y-3 text-sm text-white/75">
            <li className="flex gap-2"><Icono nombre="Phone" className="mt-0.5 size-4 shrink-0 text-menta" />{CONTACTO.telefono}</li>
            <li className="flex gap-2"><Icono nombre="Mail" className="mt-0.5 size-4 shrink-0 text-menta" />{CONTACTO.correo}</li>
            <li className="flex gap-2"><Icono nombre="MapPin" className="mt-0.5 size-4 shrink-0 text-menta" />{CONTACTO.ciudad}</li>
            <li className="flex gap-2"><Icono nombre="Clock" className="mt-0.5 size-4 shrink-0 text-menta" />{CONTACTO.horario}</li>
          </ul>
        </Columna>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/55">
        © 2026 NegocioSmart · Datos, precios y perfiles de esta página son de ejemplo · Facturación y pagos simulados
      </div>
    </footer>
  );
}
