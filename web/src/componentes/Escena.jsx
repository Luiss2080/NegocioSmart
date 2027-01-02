import Articulo from './Articulo.jsx';

const T = '#14233a';
const billete = (x, y, f, r) => <g transform={`rotate(${r} ${x + 20} ${y + 10})`}><rect x={x} y={y} width="40" height="22" rx="4" fill={f} /><circle cx={x + 20} cy={y + 11} r="6" fill="#fff" opacity=".7" /></g>;
const persona = (x, y, f) => <g><circle cx={x} cy={y} r="11" fill="#f2c199" /><path d={`M${x - 18} ${y + 42}q2-28 18-28t18 28z`} fill={f} /></g>;

/** Cada módulo tiene su propio cuadro del mostrador. */
const CUADROS = {
  caja: <><rect x="34" y="52" width="92" height="38" rx="8" fill="#0fa37a" /><rect x="52" y="26" width="56" height="28" rx="6" fill="#fff7e8" /><path d="M62 38h36M62 45h22" stroke={T} strokeWidth="3" /><g fill="#fff"><circle cx="52" cy="66" r="4" /><circle cx="66" cy="66" r="4" /><circle cx="80" cy="66" r="4" /></g><rect x="92" y="62" width="24" height="16" rx="3" fill="#ffc93c" /></>,
  cajas: <><g fill="#ffc93c" stroke={T} strokeWidth="2"><rect x="30" y="54" width="44" height="36" rx="4" /><rect x="80" y="54" width="44" height="36" rx="4" /><rect x="55" y="16" width="44" height="36" rx="4" /></g><path d="M48 54v12h8V54M98 54v12h8V54M73 16v12h8V16" fill="#ff6b35" /></>,
  camion: <><rect x="24" y="36" width="70" height="42" rx="6" fill="#fff7e8" /><path d="M94 48h24l14 18v12H94z" fill="#ff6b35" /><path d="M100 54h15l9 12h-24z" fill="#d3f5e8" /><g fill={T} stroke="#fff" strokeWidth="3"><circle cx="48" cy="80" r="11" /><circle cx="112" cy="80" r="11" /></g><path d="M40 52h38M40 62h26" stroke="#0fa37a" strokeWidth="5" /></>,
  gente: <>{persona(46, 40, '#0fa37a')}{persona(112, 40, '#ffc93c')}{persona(79, 30, '#ff6b35')}</>,
  grafico: <><rect x="28" y="16" width="104" height="74" rx="10" fill="#fff7e8" /><g fill="#ff6b35"><rect x="40" y="58" width="14" height="22" rx="3" /><rect x="62" y="44" width="14" height="36" rx="3" fill="#ffc93c" /><rect x="84" y="50" width="14" height="30" rx="3" /><rect x="106" y="30" width="14" height="50" rx="3" fill="#0fa37a" /></g><path d="M44 46l24-14 22 6 24-18" fill="none" stroke={T} strokeWidth="3" strokeLinecap="round" /></>,
  billetes: <>{billete(30, 52, '#0fa37a', -10)}{billete(62, 44, '#ff6b35', 6)}{billete(90, 58, '#2c4a75', -4)}<g fill="#ffc93c" stroke="#e0a300" strokeWidth="2"><circle cx="54" cy="30" r="11" /><circle cx="104" cy="28" r="14" /></g></>,
  llaves: <><path d="M80 12l36 13v22c0 24-18 36-36 44-18-8-36-20-36-44V25z" fill="#0fa37a" /><circle cx="80" cy="42" r="11" fill="#fff7e8" /><path d="M74 50h12l4 22H70z" fill="#fff7e8" /></>,
  libreta: <><rect x="46" y="10" width="72" height="82" rx="8" fill="#fff7e8" /><rect x="46" y="10" width="14" height="82" rx="6" fill="#ff6b35" /><path d="M70 30h36M70 44h36M70 58h24" stroke={T} strokeWidth="3" strokeOpacity=".5" /><path d="M70 74h18l4-6" stroke="#0fa37a" strokeWidth="5" fill="none" /><path d="M112 66l22-30 10 7-22 30-12 5z" fill="#ffc93c" /></>,
};

export default function Escena({ tipo = 'cajas', className = '' }) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <svg viewBox="0 0 160 100" className="h-full w-full drop-shadow-xl">
        <ellipse cx="80" cy="93" rx="66" ry="6" fill="#000" opacity=".25" />
        {CUADROS[tipo] ?? CUADROS.cajas}
      </svg>
      {tipo === 'cajas' && <Articulo nombre="Leche" className="animate-flotar absolute -right-2 top-0 size-10" />}
    </div>
  );
}
