import { useEffect, useRef, useState } from 'react';

const pila = [];

/** Ventana modal. Escape cierra solo la de encima (pila global). */
export default function Modal({ onCerrar, etiqueta, ancho = 'max-w-4xl', children }) {
  const [id] = useState(() => ({}));
  const cerrar = useRef(onCerrar);
  useEffect(() => { cerrar.current = onCerrar; });
  useEffect(() => {
    pila.push(id);
    const tecla = (e) => {
      if (e.key === 'Escape' && pila[pila.length - 1] === id) { e.stopPropagation(); cerrar.current(); }
    };
    window.addEventListener('keydown', tecla);
    return () => { pila.splice(pila.indexOf(id), 1); window.removeEventListener('keydown', tecla); };
  }, [id]);
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-tinta/70 p-3 backdrop-blur-sm sm:p-6" onMouseDown={(e) => { if (e.target === e.currentTarget) onCerrar(); }}>
      <div role="dialog" aria-modal="true" aria-label={etiqueta} className={`animate-entrar w-full ${ancho} overflow-hidden rounded-3xl bg-white shadow-2xl`}>
        {children}
      </div>
    </div>
  );
}
