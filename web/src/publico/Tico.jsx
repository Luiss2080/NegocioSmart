/** Mascota «Tico»: un rollo de ticket con carita. */
export default function Tico({ className = 'size-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M14 6h36v50l-6-4-6 4-6-4-6 4-6-4-6 4z" fill="#fff7e8" stroke="#14233a" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="25" cy="24" r="4" fill="#14233a" /><circle cx="39" cy="24" r="4" fill="#14233a" />
      <circle cx="26" cy="23" r="1.3" fill="#fff" /><circle cx="40" cy="23" r="1.3" fill="#fff" />
      <path d="M24 34q8 8 16 0" fill="none" stroke="#ff6b35" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="19" cy="31" r="3" fill="#ffc93c" opacity=".7" /><circle cx="45" cy="31" r="3" fill="#ffc93c" opacity=".7" />
    </svg>
  );
}
