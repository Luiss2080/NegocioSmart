/** Artículos de tienda dibujados: botella, cartón, bolsa, lata, pan, huevos, barra y frasco. */
const T = '#14233a';
const DIBUJOS = {
  botella: (a, b) => (<><path d="M27 8h10v10l5 9v29a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4V27l5-9z" fill={a} /><rect x="27" y="4" width="10" height="6" rx="2" fill={T} /><rect x="22" y="34" width="20" height="13" fill={b} /></>),
  carton: (a, b) => (<><path d="M18 20l7-12h14l7 12v36a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4z" fill="#fff" stroke={T} strokeWidth="2" /><path d="M18 20h28v22H18z" fill={a} /><circle cx="32" cy="31" r="6" fill={b} /></>),
  bolsa: (a, b) => (<><path d="M18 12h28l-3 7 7 37a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4l7-37z" fill={a} /><path d="M19 12h26v5H19z" fill={T} /><ellipse cx="32" cy="38" rx="11" ry="9" fill={b} /></>),
  lata: (a, b) => (<><rect x="16" y="14" width="32" height="44" rx="6" fill={a} /><ellipse cx="32" cy="15" rx="16" ry="5" fill="#cfd8e3" stroke={T} strokeWidth="1.5" /><rect x="16" y="28" width="32" height="18" fill={b} /></>),
  pan: (a, b) => (<><path d="M6 40c0-14 12-20 26-20s26 6 26 20c0 8-8 12-26 12S6 48 6 40z" fill="#e8a24a" /><path d="M20 27l5 10M31 25l5 11M42 27l4 9" stroke={b} strokeWidth="3.5" strokeLinecap="round" /><path d="M10 52h44" stroke={a} strokeWidth="4" strokeLinecap="round" /></>),
  huevos: (a, b) => (<><g fill="#fff7e8" stroke={T} strokeWidth="1.5"><ellipse cx="18" cy="30" rx="8" ry="11" /><ellipse cx="32" cy="27" rx="8" ry="11" /><ellipse cx="46" cy="30" rx="8" ry="11" /></g><path d="M6 36h52l-5 20H11z" fill={a} /><path d="M11 45h42" stroke={b} strokeWidth="4" /></>),
  barra: (a, b) => (<><rect x="10" y="18" width="44" height="30" rx="5" fill={a} transform="rotate(-8 32 33)" /><rect x="22" y="17" width="20" height="31" fill={b} transform="rotate(-8 32 33)" /><path d="M14 56h36" stroke={T} strokeOpacity=".25" strokeWidth="4" strokeLinecap="round" /></>),
  frasco: (a, b) => (<><path d="M24 20h16v6l4 6v24a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V32l4-6z" fill={a} /><path d="M28 10h14v5h-9v5h-5z" fill={T} /><rect x="20" y="38" width="24" height="14" fill={b} /></>),
};
const REGLAS = [
  [/huevo|maple/, 'huevos'], [/pan |pan$|marraqueta|cuñap|galleta/, 'pan'], [/leche|jugo|yogur|mate/, 'carton'],
  [/gaseosa|agua|cerveza|aceite|lavandina|energizante/, 'botella'], [/atún|lata|café/, 'lata'],
  [/shampoo|pasta dental|desodorante|mantequilla/, 'frasco'], [/chocolate|jab[oó]n|queso|esponja|chicle/, 'barra'],
];
const PALETAS = [['#ff6b35', '#ffc93c'], ['#0fa37a', '#fff1c4'], ['#ffc93c', '#14233a'], ['#2c4a75', '#ff6b35']];

export const formaDe = (nombre) => REGLAS.find(([r]) => r.test(String(nombre).toLowerCase()))?.[1] ?? 'bolsa';

export default function Articulo({ nombre = '', className = 'size-12' }) {
  const semilla = [...String(nombre)].reduce((s, c) => s + c.charCodeAt(0), 0);
  const [a, b] = PALETAS[semilla % PALETAS.length];
  return <svg viewBox="0 0 64 64" className={className} aria-hidden="true">{DIBUJOS[formaDe(nombre)](a, b)}</svg>;
}
