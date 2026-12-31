/** Ilustraciones propias en SVG: tienda de barrio con toldo, estantes y balanza. */
export function TiendaBarrio({ className = '' }) {
  return (
    <svg viewBox="0 0 640 420" className={className} role="img" aria-label="Ilustración de una tienda de barrio con toldo, estantes y balanza">
      <rect x="40" y="120" width="560" height="270" rx="14" fill="#fdebc8" />
      <g>
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={i} d={`M${40 + i * 70} 70 h70 v70 q-35 26 -70 0z`} fill={i % 2 ? '#fff7e8' : '#ff6b35'} />
        ))}
        <rect x="40" y="56" width="560" height="18" rx="9" fill="#14233a" />
      </g>
      <rect x="70" y="170" width="300" height="150" rx="8" fill="#14233a" />
      {[0, 1, 2].map((fila) => (
        <g key={fila}>
          <rect x="82" y={196 + fila * 44} width="276" height="6" rx="3" fill="#2c4a75" />
          {Array.from({ length: 6 }).map((_, c) => (
            <rect key={c} x={90 + c * 44} y={172 + fila * 44} width="34" height="24" rx="5"
              fill={['#ffc93c', '#0fa37a', '#ff6b35', '#fff7e8'][(c + fila) % 4]} />
          ))}
        </g>
      ))}
      <rect x="400" y="230" width="170" height="92" rx="10" fill="#0fa37a" />
      <rect x="414" y="212" width="142" height="30" rx="8" fill="#14233a" />
      <rect x="426" y="219" width="70" height="16" rx="4" fill="#d3f5e8" />
      <circle cx="530" cy="227" r="5" fill="#ffc93c" />
      <g transform="translate(470 330)">
        <path d="M-34 0h68l-8 -34h-52z" fill="#ffc93c" />
        <rect x="-4" y="-76" width="8" height="46" rx="3" fill="#14233a" />
        <path d="M-52 -70h104" stroke="#14233a" strokeWidth="6" strokeLinecap="round" />
        <path d="M-52 -70l-16 28h32z M52 -70l-16 28h32z" fill="#ff6b35" />
      </g>
      <rect x="20" y="388" width="600" height="14" rx="7" fill="#14233a" />
    </svg>
  );
}

export function BalanzaSello({ className = '' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="4 6" />
      <path d="M60 28v52M34 40h52M34 40l-12 26h24zM86 40l-12 26h24zM44 88h32" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
