import { useEffect, useState } from 'react';
import Icono from '../../componentes/Icono.jsx';
import { api } from '../../lib/api.js';
import { bs } from '../../lib/formato.js';
import Confirmar from './Confirmar.jsx';
import Formulario from './Formulario.jsx';
import ModalDos from './ModalDos.jsx';

/** Ventana Ver: panel de color con datos reales y, al lado, el resto sin repetirlos. */
export function ModalVer({ config, fila, onCerrar, onEditar }) {
  const [detalle, setDetalle] = useState(fila);
  useEffect(() => { if (config.rutaDetalle) api(`${config.rutaDetalle}/${fila.id}`).then(setDetalle).catch(() => {}); }, [config, fila]);
  const v = config.ver(detalle);
  return (
    <ModalDos onCerrar={onCerrar} tono={v.tono} icono={v.icono} inicial={v.inicial} titulo={v.titulo} subtitulo={v.subtitulo} datos={v.panel}
      pieAcciones={(
        <>
          {onEditar && <button type="button" onClick={onEditar} className="flex items-center gap-2 rounded-xl bg-etiqueta px-6 py-2.5 font-bold text-tinta hover:brightness-95"><Icono nombre="Pencil" className="size-4" />Editar</button>}
          <button type="button" onClick={onCerrar} className="rounded-xl bg-tinta px-8 py-2.5 font-bold text-white hover:bg-tinta-3">Cerrar</button>
        </>
      )}>
      <h3 className="mb-4 text-center font-display text-lg font-extrabold">Detalle</h3>
      <dl className="grid gap-3 sm:grid-cols-2">
        {v.detalle.map((d) => (
          <div key={d.etiqueta} className={`rounded-2xl bg-papel px-4 py-3 text-center ${d.ancho === 'completo' ? 'sm:col-span-2' : ''}`}>
            <dt className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-tinta/55"><Icono nombre={d.icono} className="size-3.5 text-ticket" />{d.etiqueta}</dt>
            <dd className="mt-1 font-bold">{d.valor}</dd>
          </div>
        ))}
      </dl>
      {detalle.lineas && (
        <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-tinta/10">
          <table className="w-full text-center text-sm">
            <thead className="bg-papel text-xs uppercase text-tinta/60"><tr><th className="py-2">Producto</th><th>Cant.</th><th>Precio</th><th>Subtotal</th></tr></thead>
            <tbody>
              {detalle.lineas.map((l, i) => (
                <tr key={i} className="border-t border-tinta/5"><td className="py-2">{l.nombre}</td><td>{l.cantidad}</td><td className="whitespace-nowrap">{bs(l.precio_unitario ?? l.costo_unitario)}</td><td className="whitespace-nowrap font-bold">{bs(l.subtotal_linea ?? l.subtotal)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </ModalDos>
  );
}

/** Ventana Nuevo / Editar con el formulario a la derecha y un resumen de color a la izquierda. */
export function ModalFormulario({ config, fila, onCerrar, onGuardado, avisar }) {
  const editando = Boolean(fila);
  const inicial = Object.fromEntries(config.campos.map((c) => [c.clave, fila ? fila[c.clave] : (c.porDefecto ?? '')]));
  const [valores, setValores] = useState(inicial);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const guardar = async (e) => {
    e.preventDefault();
    setCargando(true); setError('');
    try {
      const cuerpo = { ...valores };
      if (editando) config.camposSoloCrear?.forEach((k) => delete cuerpo[k]);
      await api(editando ? `${config.ruta}/${fila.id}` : config.ruta, { metodo: editando ? 'PUT' : 'POST', cuerpo });
      avisar(editando ? 'Cambios guardados' : `${config.singular[0].toUpperCase()}${config.singular.slice(1)} creado`);
      onGuardado();
    } catch (err) { setError(err.message); } finally { setCargando(false); }
  };
  const campos = config.campos.filter((c) => !(editando && config.camposSoloCrear?.includes(c.clave)));
  return (
    <ModalDos onCerrar={onCerrar} tono={editando ? 'etiqueta' : 'menta'} icono={editando ? 'Pencil' : 'Plus'}
      titulo={editando ? `Editar ${config.singular}` : `Nuevo ${config.singular}`} subtitulo={editando ? (fila.nombre || fila.codigo) : 'Completa los datos'}
      datos={config.guia || []}
      pieAcciones={(
        <>
          <button type="button" onClick={onCerrar} className="rounded-xl border-2 border-tinta/20 px-6 py-2.5 font-bold hover:bg-tinta/5">Cancelar</button>
          <button form="form-modulo" disabled={cargando} className="flex items-center gap-2 rounded-xl bg-menta px-7 py-2.5 font-bold text-white hover:bg-menta-osc disabled:opacity-60"><Icono nombre="Save" className="size-4" />{cargando ? 'Guardando…' : 'Guardar'}</button>
        </>
      )}>
      <form id="form-modulo" onSubmit={guardar}>
        <h3 className="mb-4 text-center font-display text-lg font-extrabold">Datos del {config.singular}</h3>
        <Formulario campos={campos} valores={valores} onChange={(k, v) => setValores((x) => ({ ...x, [k]: v }))} />
        {error && <p role="alert" className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-ticket-claro px-3 py-2 text-center text-sm font-bold text-ticket-osc"><Icono nombre="CircleX" className="size-4" />{error}</p>}
      </form>
    </ModalDos>
  );
}

export function ModalBorrar({ config, fila, onCerrar, onHecho, avisar }) {
  const [cargando, setCargando] = useState(false);
  const b = config.borrar;
  const confirmar = async () => {
    setCargando(true);
    try { await api(`${config.ruta}/${fila.id}`, { metodo: 'DELETE' }); avisar(b.hecho); onHecho(); } catch (e) { avisar(e.message, 'error'); onCerrar(); }
  };
  return <Confirmar titulo={b.titulo} mensaje={b.mensaje(fila)} detalle={b.detalle(fila)} accion={b.accion} cargando={cargando} onConfirmar={confirmar} onCancelar={onCerrar} />;
}
