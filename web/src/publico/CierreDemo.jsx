import { useState } from 'react';
import Icono from '../componentes/Icono.jsx';
import { api } from '../lib/api.js';
import { TiendaBarrio } from './Ilustraciones.jsx';
import { wa } from './datos.js';

export default function CierreDemo() {
  const [d, setD] = useState({ nombre: '', telefono: '', tienda: '' });
  const [estado, setEstado] = useState({ tipo: '', texto: '' });
  const enviar = async (e) => {
    e.preventDefault();
    try {
      const r = await api('/publico/demo', { metodo: 'POST', cuerpo: d });
      setEstado({ tipo: 'ok', texto: r.mensaje });
      setD({ nombre: '', telefono: '', tienda: '' });
    } catch (err) { setEstado({ tipo: 'error', texto: err.message }); }
  };
  const campo = 'w-full rounded-xl border-2 border-white/30 bg-tinta/35 px-4 py-3 text-center text-white placeholder:text-white/75 focus:border-etiqueta focus:outline-none';
  return (
    <section id="demo" className="relative isolate overflow-hidden bg-gradient-to-br from-menta-osc via-menta to-tinta-3 px-4 py-20 text-center text-white sm:px-6">
      <TiendaBarrio className="absolute -bottom-10 left-1/2 -z-10 w-[56rem] max-w-none -translate-x-1/2 opacity-[0.07]" />
      <div className="mx-auto max-w-2xl">
        <h2 className="font-display text-3xl font-extrabold sm:text-5xl">Cuadra tu caja <span className="text-etiqueta">desde hoy</span></h2>
        <p className="mt-4 text-lg text-white/85">Déjanos tu número y te mostramos NegocioSmart con los productos de tu tienda.</p>
        <form onSubmit={enviar} className="mx-auto mt-8 grid max-w-md gap-3">
          <input aria-label="Tu nombre" className={campo} placeholder="Tu nombre" value={d.nombre} onChange={(e) => setD({ ...d, nombre: e.target.value })} />
          <input aria-label="Tu teléfono" className={campo} placeholder="Teléfono, ej. +591 70000000" value={d.telefono} onChange={(e) => setD({ ...d, telefono: e.target.value })} />
          <input aria-label="Nombre de tu tienda" className={campo} placeholder="Nombre de tu tienda (opcional)" value={d.tienda} onChange={(e) => setD({ ...d, tienda: e.target.value })} />
          <button className="flex items-center justify-center gap-2 rounded-xl bg-ticket px-6 py-4 font-bold shadow-xl transition hover:bg-ticket-osc"><Icono nombre="Send" className="size-5" />Quiero mi demo gratis</button>
          {estado.texto && <p role="status" className={`rounded-xl px-4 py-3 font-semibold ${estado.tipo === 'ok' ? 'bg-white text-menta-osc' : 'bg-white text-ticket-osc'}`}>{estado.texto}</p>}
        </form>
        <a href={wa('Hola, quiero cuadrar mi caja con NegocioSmart')} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-menta-osc transition hover:-translate-y-0.5">
          <Icono nombre="MessageCircle" className="size-5" />Prefiero escribir por WhatsApp
        </a>
      </div>
    </section>
  );
}
