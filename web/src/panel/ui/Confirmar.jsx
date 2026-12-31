import Icono from '../../componentes/Icono.jsx';
import ModalDos from './ModalDos.jsx';

/** Confirmación propia (jamás confirm nativo). */
export default function Confirmar({ titulo, mensaje, detalle = [], accion = 'Confirmar', tono = 'ticket', icono = 'Trash2', cargando, onConfirmar, onCancelar }) {
  return (
    <ModalDos onCerrar={onCancelar} tono={tono} icono={icono} titulo={titulo} subtitulo="Revisa antes de continuar" datos={detalle} ancho="max-w-3xl"
      pieAcciones={(
        <>
          <button type="button" onClick={onCancelar} className="rounded-xl border-2 border-tinta/20 px-6 py-2.5 font-bold hover:bg-tinta/5">Cancelar</button>
          <button type="button" disabled={cargando} onClick={onConfirmar} className="flex items-center gap-2 rounded-xl bg-ticket px-6 py-2.5 font-bold text-white hover:bg-ticket-osc disabled:opacity-60">
            <Icono nombre="Check" className="size-4" />{cargando ? 'Procesando…' : accion}
          </button>
        </>
      )}>
      <div className="grid h-full place-content-center gap-3 py-8 text-center">
        <Icono nombre="AlertTriangle" className="mx-auto size-12 text-etiqueta" />
        <p className="font-display text-xl font-extrabold">{mensaje}</p>
        <p className="mx-auto max-w-sm text-sm text-tinta/60">Puedes volver a activarlo después editando el registro. No se pierde el historial.</p>
      </div>
    </ModalDos>
  );
}
