import { useCallback, useEffect, useState } from 'react';
import Icono from '../componentes/Icono.jsx';
import { api } from '../lib/api.js';
import { useSesion } from '../lib/sesion.jsx';
import { descargarCsv } from './csv.js';
import CabeceraModulo from './ui/CabeceraModulo.jsx';
import Cifras from './ui/Cifras.jsx';
import Control from './ui/Control.jsx';
import Paginacion from './ui/Paginacion.jsx';
import Pestanas from './ui/Pestanas.jsx';
import Tabla, { EstadoVacio } from './ui/Tabla.jsx';
import { useAviso } from './ui/Avisos.jsx';
import { ModalBorrar, ModalFormulario, ModalVer } from './ui/ModalesModulo.jsx';

/** Módulo de lista completo: encabezado, cifras, control, pestañas, tabla, paginación y modales. */
export default function ModuloLista({ config }) {
  const { puede } = useSesion();
  const avisar = useAviso();
  const edita = puede(config.modulo, 'w');
  const [params, setParams] = useState({ q: '', estado: config.pestanas[0].id, orden: config.ordenes[0].id, dir: config.ordenes[0].dir || 'asc', pagina: 1, por_pagina: 10 });
  const [datos, setDatos] = useState({ items: [], total: 0, conteos: {}, resumen: null });
  const [cargando, setCargando] = useState(true);
  const [modal, setModal] = useState(null);

  const cargar = useCallback(() => {
    api(config.ruta, { params }).then(setDatos).catch((e) => avisar(e.message, 'error')).finally(() => setCargando(false));
  }, [config.ruta, params, avisar]);
  useEffect(() => { cargar(); }, [cargar]);

  const cambiar = (p) => { setCargando(true); setParams((x) => ({ ...x, ...p, pagina: p.pagina ?? 1 })); };
  const cerrar = () => setModal(null);
  const alGuardar = () => { cerrar(); setCargando(true); cargar(); };
  const acciones = [
    { id: 'ver', etiqueta: 'Ver', icono: 'Eye', alHacer: (f) => setModal({ t: 'ver', f }) },
    ...(edita && config.editable !== false ? [{ id: 'editar', etiqueta: 'Editar', icono: 'Pencil', alHacer: (f) => setModal({ t: 'editar', f }) }] : []),
    ...(edita && config.borrar ? [{ id: 'borrar', etiqueta: config.borrar.boton, icono: 'Trash2', alHacer: (f) => setModal({ t: 'borrar', f }), mostrar: config.borrar.mostrar }] : []),
  ];
  const exportar = async () => {
    try { const n = await descargarCsv({ ruta: config.ruta, params, columnas: config.columnas, nombre: config.id }); avisar(`Se exportaron ${n} filas`); } catch (e) { avisar(e.message, 'error'); }
  };
  const copiar = () => { navigator.clipboard?.writeText(window.location.href); avisar('Enlace copiado'); };

  const nuevo = edita && config.campos ? (
    <button type="button" onClick={() => setModal({ t: 'nuevo' })} className="flex items-center gap-2 rounded-xl bg-ticket px-4 py-2.5 font-bold shadow-lg hover:bg-ticket-osc"><Icono nombre="Plus" className="size-5" />Nuevo {config.singular}</button>
  ) : null;
  const refrescar = <button type="button" onClick={() => { setCargando(true); cargar(); }} className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 font-bold hover:bg-white/25"><Icono nombre="RefreshCw" className="size-4" />Actualizar</button>;

  return (
    <div>
      <CabeceraModulo grupo={config.grupo} icono={config.icono} antetitulo={config.antetitulo} titulo={config.titulo} resalte={config.resalte} texto={config.texto} acciones={<>{refrescar}{nuevo}</>} />
      {datos.resumen && <Cifras cifras={config.cifras(datos.resumen)} />}
      <Control titulo={`Control de ${config.titulo.toLowerCase()}`} texto="Filtra y ordena toda la lista, no solo la página que ves." filtros={config.filtros} ordenes={config.ordenes} fechas={config.fechas}
        params={params} onCambiar={cambiar} onBuscar={cargar} onCopiar={copiar} onExportar={exportar} />
      <section className="overflow-hidden rounded-3xl shadow-md ring-1 ring-tinta/10">
        <Pestanas pestanas={config.pestanas} activa={params.estado} conteos={datos.conteos} onCambiar={(estado) => cambiar({ estado })} onCsv={exportar} />
        <Tabla columnas={config.columnas} filas={datos.items} acciones={acciones} cargando={cargando}
          vacio={<EstadoVacio icono={config.icono} titulo={`No hay ${config.titulo.toLowerCase()} para mostrar`} texto="Prueba con otros filtros o crea el primero ahora." accion={edita && config.campos ? `Nuevo ${config.singular}` : undefined} onAccion={() => setModal({ t: 'nuevo' })} />} />
        <Paginacion pagina={params.pagina} porPagina={params.por_pagina} total={datos.total} onPagina={(pagina) => cambiar({ pagina })} onPorPagina={(por_pagina) => cambiar({ por_pagina })} />
      </section>
      {modal?.t === 'ver' && <ModalVer config={config} fila={modal.f} onCerrar={cerrar} onEditar={edita && config.editable !== false ? () => setModal({ t: 'editar', f: modal.f }) : null} />}
      {(modal?.t === 'nuevo' || modal?.t === 'editar') && <ModalFormulario config={config} fila={modal.f} onCerrar={cerrar} onGuardado={alGuardar} avisar={avisar} />}
      {modal?.t === 'borrar' && <ModalBorrar config={config} fila={modal.f} onCerrar={cerrar} onHecho={alGuardar} avisar={avisar} />}
    </div>
  );
}
