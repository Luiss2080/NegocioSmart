import { useEffect, useRef, useState } from 'react';

/** Desplaza las pupilas hacia el puntero (máximo 2 unidades del dibujo). */
function useMirada(activa) {
  const ref = useRef(null);
  const [m, setM] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (!activa || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const mover = (e) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2); const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      setM({ x: (dx / d) * 2, y: (dy / d) * 2 });
    };
    window.addEventListener('pointermove', mover, { passive: true });
    return () => window.removeEventListener('pointermove', mover);
  }, [activa]);
  return [ref, m];
}

/** Mascota «Tico»: un rollo de ticket con carita; con `sigue` mira al puntero. */
export default function Tico({ className = 'size-12', sigue = false }) {
  const [ref, m] = useMirada(sigue);
  return (
    <svg ref={ref} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M14 6h36v50l-6-4-6 4-6-4-6 4-6-4-6 4z" fill="#fff7e8" stroke="#14233a" strokeWidth="3" strokeLinejoin="round" />
      <g transform={`translate(${m.x} ${m.y})`}>
        <circle cx="25" cy="24" r="4" fill="#14233a" /><circle cx="39" cy="24" r="4" fill="#14233a" />
        <circle cx="26" cy="23" r="1.3" fill="#fff" /><circle cx="40" cy="23" r="1.3" fill="#fff" />
      </g>
      <path d="M24 34q8 8 16 0" fill="none" stroke="#ff6b35" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="19" cy="31" r="3" fill="#ffc93c" opacity=".7" /><circle cx="45" cy="31" r="3" fill="#ffc93c" opacity=".7" />
    </svg>
  );
}
