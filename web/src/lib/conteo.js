import { useEffect, useState } from 'react';

const NUMERO = /-?\d{1,3}(?:\.\d{3})+(?:,\d+)?|-?\d+(?:[.,]\d+)?/;

/** Parte «Bs 1.015,10» en prefijo, número y sufijo, recordando cómo estaba escrito. */
export function partir(texto) {
  const m = String(texto).match(NUMERO);
  if (!m) return null;
  const crudo = m[0];
  const miles = /\.\d{3}(\D|$)/.test(crudo);
  const coma = crudo.includes(',');
  const punto = !miles && !coma && crudo.includes('.');
  const decimales = (coma || punto) ? crudo.split(coma ? ',' : '.')[1].length : 0;
  const numero = Number(miles || coma ? crudo.replace(/\./g, '').replace(',', '.') : crudo);
  return { antes: String(texto).slice(0, m.index), despues: String(texto).slice(m.index + crudo.length), numero, decimales, miles, sep: punto ? '.' : ',' };
}

export function componer({ antes, despues, decimales, miles, sep }, n) {
  const [ent, dec] = Math.abs(n).toFixed(decimales).split('.');
  const entero = miles ? ent.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : ent;
  return `${antes}${n < 0 ? '-' : ''}${entero}${dec ? sep + dec : ''}${despues}`;
}

const quieto = () => typeof window === 'undefined' || !window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Cuenta desde cero hasta el valor ya formateado; sin movimiento lo muestra directo. */
export function useConteo(valor, duracion = 900) {
  const [avance, setAvance] = useState(() => (quieto() ? 1 : 0));
  useEffect(() => {
    if (quieto()) return undefined;
    let cuadro; let inicio;
    const paso = (t) => {
      inicio ??= t;
      const p = Math.min((t - inicio) / duracion, 1);
      setAvance(1 - (1 - p) ** 3);
      if (p < 1) cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);
    const seguro = setTimeout(() => setAvance(1), duracion + 600);
    return () => { cancelAnimationFrame(cuadro); clearTimeout(seguro); };
  }, [valor, duracion]);
  const partes = partir(valor);
  return !partes || avance >= 1 ? valor : componer(partes, partes.numero * avance);
}
