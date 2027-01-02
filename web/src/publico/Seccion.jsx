import Aparecer from './Aparecer.jsx';

/** Sección con título, resaltado y descripción centrados. */
export default function Seccion({ id, etiqueta, titulo, resalte, texto, fondo = '', claro = false, children }) {
  return (
    <section id={id} className={`relative isolate overflow-hidden px-4 py-16 sm:px-6 sm:py-24 ${fondo}`}>
      <div className="mx-auto max-w-6xl">
        <Aparecer className="mx-auto mb-12 max-w-2xl text-center">
          {etiqueta && <span className={`mb-3 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest ${claro ? 'bg-white/15 text-etiqueta' : 'bg-ticket-claro text-ticket-osc'}`}>{etiqueta}</span>}
          <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-5xl">
            {titulo} {resalte && (
              <span className={`relative inline-block ${claro ? 'text-etiqueta' : 'text-ticket'}`}>{resalte}
                <span aria-hidden="true" className={`animate-trazo absolute -bottom-1.5 left-0 h-1.5 w-full origin-left rounded-full ${claro ? 'bg-ticket' : 'bg-etiqueta'}`} />
              </span>
            )}
          </h2>
          {texto && <p className={`mt-4 text-base sm:text-lg ${claro ? 'text-white/80' : 'text-tinta/70'}`}>{texto}</p>}
        </Aparecer>
        {children}
      </div>
    </section>
  );
}
