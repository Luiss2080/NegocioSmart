import { api } from '../lib/api.js';

const celda = (v) => `"${String(v ?? '').replaceAll('"', '""')}"`;

/** Descarga toda la lista filtrada (todas las páginas) como CSV compatible con Excel. */
export async function descargarCsv({ ruta, params, columnas, nombre }) {
  const filas = [];
  for (let pagina = 1; pagina < 200; pagina += 1) {
    const r = await api(ruta, { params: { ...params, pagina, por_pagina: 100 } });
    filas.push(...r.items);
    if (filas.length >= r.total) break;
  }
  const cabecera = columnas.map((c) => celda(c.titulo)).join(';');
  const cuerpo = filas.map((f) => columnas.map((c) => celda(c.csv ? c.csv(f) : f[c.clave])).join(';'));
  const blob = new Blob(['\ufeff' + [cabecera, ...cuerpo].join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${nombre}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
  return filas.length;
}
