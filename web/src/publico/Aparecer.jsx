import { useEffect, useRef, useState } from 'react';

/** Hace aparecer su contenido al entrar en pantalla (respeta movimiento reducido por CSS). */
export default function Aparecer({ children, retraso = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setVisible(true); return undefined; }
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); o.disconnect(); } }, { threshold: 0.12 });
    o.observe(el);
    const respaldo = setTimeout(() => setVisible(true), 2500);
    return () => { o.disconnect(); clearTimeout(respaldo); };
  }, []);
  return (
    <div ref={ref} style={{ animationDelay: `${retraso}ms` }}
      className={`${visible ? 'animate-entrar' : 'opacity-0'} ${className}`}>{children}</div>
  );
}
