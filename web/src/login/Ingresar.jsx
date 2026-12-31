import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icono from '../componentes/Icono.jsx';
import Redes from '../componentes/Redes.jsx';
import { api } from '../lib/api.js';
import { useSesion } from '../lib/sesion.jsx';
import { Marca } from '../publico/Cabecera.jsx';
import { TiendaBarrio } from '../publico/Ilustraciones.jsx';

const ICONOS_ROL = { admin: 'ShieldCheck', vendedor: 'ShoppingCart', almacen: 'Boxes' };

export default function Ingresar() {
  const { usuario, entrar } = useSesion();
  const ir = useNavigate();
  const [rapidos, setRapidos] = useState([]);
  const [datos, setDatos] = useState({ usuario: '', clave: '' });
  const [ver, setVer] = useState(false);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  useEffect(() => { api('/auth/rapidos').then(setRapidos).catch(() => setRapidos([])); }, []);
  useEffect(() => { if (usuario) ir('/panel', { replace: true }); }, [usuario, ir]);

  const intentar = async (ruta, cuerpo) => {
    setError(''); setCargando(true);
    try { await entrar(ruta, cuerpo); } catch (e) { setError(e.message); } finally { setCargando(false); }
  };
  const campo = 'w-full rounded-xl border-2 border-tinta/10 bg-papel py-3 pl-11 pr-4 text-center font-semibold focus:border-ticket focus:outline-none';

  return (
    <main className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-gradient-to-br from-tinta via-tinta-2 to-tinta-3 px-4 py-10">
      <div className="fondo-cuadricula absolute inset-0 -z-10 text-white/[0.05]" />
      <div className="absolute -left-20 top-0 -z-10 size-96 rounded-full bg-ticket/30 blur-3xl" />
      <div className="absolute -right-20 bottom-0 -z-10 size-96 rounded-full bg-menta/30 blur-3xl" />
      <TiendaBarrio className="absolute bottom-0 left-1/2 -z-10 w-[60rem] max-w-none -translate-x-1/2 opacity-10" />
      <div className="animate-entrar w-full max-w-md">
        <div className="mb-6 flex justify-center"><Link to="/" aria-label="Volver a la web"><Marca claro /></Link></div>
        <section className="rounded-3xl bg-white p-6 text-center shadow-2xl sm:p-8">
          <span className="mx-auto mb-3 grid size-14 place-items-center rounded-2xl bg-ticket text-white"><Icono nombre="Lock" className="size-7" /></span>
          <h1 className="font-display text-2xl font-extrabold">Entra a tu <span className="text-ticket">tienda</span></h1>
          <p className="mt-1 text-sm text-tinta/60">Usa tu usuario o entra rápido con tu rol</p>

          {rapidos.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-tinta/50">Acceso rápido · solo desarrollo</p>
              <div className="grid grid-cols-3 gap-2">
                {rapidos.map((r) => (
                  <button key={r.rol} type="button" disabled={cargando} onClick={() => intentar('/auth/rapido', { rol: r.rol })}
                    className="flex flex-col items-center gap-1 rounded-2xl border-2 border-tinta/10 bg-papel px-1 py-3 transition hover:-translate-y-0.5 hover:border-ticket hover:bg-ticket-claro disabled:opacity-50">
                    <Icono nombre={ICONOS_ROL[r.rol]} className="size-6 text-ticket-osc" />
                    <span className="text-sm font-bold">{r.etiqueta}</span>
                    <span className="max-w-full truncate px-1 text-[11px] text-tinta/60">{r.nombre}</span>
                  </button>
                ))}
              </div>
              <div className="my-5 flex items-center gap-3 text-xs text-tinta/40"><hr className="flex-1" />o con tus datos<hr className="flex-1" /></div>
            </div>
          )}

          <form onSubmit={(e) => { e.preventDefault(); intentar('/auth/login', datos); }} className="mt-4 space-y-3">
            <label className="relative block">
              <span className="sr-only">Usuario</span>
              <Icono nombre="User" className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-tinta/40" />
              <input className={campo} placeholder="Usuario" autoComplete="username" value={datos.usuario} onChange={(e) => setDatos({ ...datos, usuario: e.target.value })} />
            </label>
            <label className="relative block">
              <span className="sr-only">Contraseña</span>
              <Icono nombre="Lock" className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-tinta/40" />
              <input className={campo} type={ver ? 'text' : 'password'} placeholder="Contraseña" autoComplete="current-password" value={datos.clave} onChange={(e) => setDatos({ ...datos, clave: e.target.value })} />
              <button type="button" onClick={() => setVer(!ver)} aria-label={ver ? 'Ocultar contraseña' : 'Mostrar contraseña'} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-tinta/50 hover:bg-tinta/5"><Icono nombre="Eye" className="size-5" /></button>
            </label>
            {error && <p role="alert" className="flex items-center justify-center gap-2 rounded-xl bg-ticket-claro px-3 py-2 text-sm font-semibold text-ticket-osc"><Icono nombre="CircleX" className="size-4" />{error}</p>}
            <button disabled={cargando} className="flex w-full items-center justify-center gap-2 rounded-xl bg-tinta py-3.5 font-bold text-white transition hover:bg-tinta-3 disabled:opacity-60">
              <Icono nombre="ArrowRight" className="size-5" />{cargando ? 'Entrando…' : 'Entrar al panel'}
            </button>
          </form>
          <Link to="/" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-tinta/60 hover:text-ticket-osc"><Icono nombre="ChevronLeft" className="size-4" />Volver a la web</Link>
        </section>
        <div className="mt-6 text-center"><Redes tema="claro" /><p className="mt-2 text-xs text-white/50">Perfiles de ejemplo · Datos ficticios</p></div>
      </div>
    </main>
  );
}
