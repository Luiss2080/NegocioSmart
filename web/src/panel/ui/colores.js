/** Paletas del panel: degradado del panel de color, texto, acento y fondo suave. */
export const COLORES = {
  ticket: { panel: 'from-ticket to-ticket-osc text-white', acento: 'text-ticket-osc', suave: 'bg-ticket-claro text-ticket-osc', solido: 'bg-ticket text-white', borde: 'border-ticket', anillo: '#ff6b35' },
  menta: { panel: 'from-menta to-menta-osc text-white', acento: 'text-menta-osc', suave: 'bg-menta-claro text-menta-osc', solido: 'bg-menta text-white', borde: 'border-menta', anillo: '#0fa37a' },
  etiqueta: { panel: 'from-etiqueta to-[#f0a800] text-tinta', acento: 'text-[#a87500]', suave: 'bg-etiqueta-claro text-[#7a5600]', solido: 'bg-etiqueta text-tinta', borde: 'border-etiqueta', anillo: '#e0a300' },
  tinta: { panel: 'from-tinta to-tinta-3 text-white', acento: 'text-tinta-3', suave: 'bg-tinta/10 text-tinta', solido: 'bg-tinta text-white', borde: 'border-tinta', anillo: '#14233a' },
};
export const color = (n) => COLORES[n] || COLORES.tinta;
