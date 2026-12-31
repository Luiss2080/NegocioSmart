import { siFacebook, siInstagram, siTiktok, siWhatsapp, siX } from 'simple-icons';

const PERFIL = 'de ejemplo';

export const REDES = [
  { id: 'tiktok', nombre: 'TikTok', icono: siTiktok, url: 'https://www.tiktok.com/@negociosmart.ejemplo', color: '#000000' },
  { id: 'whatsapp', nombre: 'WhatsApp', icono: siWhatsapp, url: 'https://wa.me/59170000000', color: '#25D366' },
  { id: 'instagram', nombre: 'Instagram', icono: siInstagram, url: 'https://www.instagram.com/negociosmart.ejemplo', color: '#E4405F' },
  { id: 'facebook', nombre: 'Facebook', icono: siFacebook, url: 'https://www.facebook.com/negociosmart.ejemplo', color: '#1877F2' },
  { id: 'x', nombre: 'X', icono: siX, url: 'https://x.com/negociosmart_ej', color: '#000000' },
];

export function IconoRed({ red, className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={red.icono.path} />
    </svg>
  );
}

/** Fila de redes. `tema`: claro (sobre fondo oscuro) u oscuro (sobre fondo claro). */
export default function Redes({ tema = 'claro', tamano = 'size-10', centrado = true }) {
  const estilo = tema === 'claro'
    ? 'bg-white/10 text-white hover:bg-white hover:text-tinta'
    : 'bg-tinta/5 text-tinta hover:bg-tinta hover:text-white';
  return (
    <ul className={`flex flex-wrap gap-2 ${centrado ? 'justify-center' : ''}`} aria-label={`Redes sociales (perfiles ${PERFIL})`}>
      {REDES.map((r) => (
        <li key={r.id}>
          <a href={r.url} target="_blank" rel="noreferrer" aria-label={`${r.nombre} (perfil ${PERFIL})`} title={`${r.nombre} · perfil ${PERFIL}`}
            className={`grid ${tamano} place-items-center rounded-xl transition hover:-translate-y-0.5 ${estilo}`}>
            <IconoRed red={r} className="size-[45%]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
