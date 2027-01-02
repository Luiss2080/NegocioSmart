import Escena from './Escena.jsx';

/** Estado vacío ilustrado, con mensaje y acción. */
export default function Vacio({ escena = 'cajas', titulo, texto, children, className = '' }) {
  return (
    <div className={`grid place-items-center gap-2 px-6 py-10 text-center ${className}`}>
      <div className="rounded-full bg-gradient-to-br from-papel-2 to-ticket-claro p-3"><Escena tipo={escena} className="h-24 w-36 animate-flotar" /></div>
      <h3 className="font-display text-xl font-extrabold">{titulo}</h3>
      <p className="max-w-sm text-sm text-tinta/60">{texto}</p>
      {children}
    </div>
  );
}
