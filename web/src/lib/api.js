/** Cliente de la API: añade el token, normaliza errores y cierra sesión si expira. */
const CLAVE = 'negociosmart.token';

export const token = () => localStorage.getItem(CLAVE);
export const guardarToken = (t) => (t ? localStorage.setItem(CLAVE, t) : localStorage.removeItem(CLAVE));

export class ErrorApi extends Error {
  constructor(mensaje, estado) {
    super(mensaje);
    this.estado = estado;
  }
}

export async function api(ruta, { metodo = 'GET', cuerpo, params } = {}) {
  const query = params
    ? '?' + new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null)).toString()
    : '';
  const cabeceras = { 'Content-Type': 'application/json' };
  if (token()) cabeceras.Authorization = `Bearer ${token()}`;
  let r;
  try {
    r = await fetch(`/api${ruta}${query}`, { method: metodo, headers: cabeceras, body: cuerpo ? JSON.stringify(cuerpo) : undefined });
  } catch {
    throw new ErrorApi('No hay conexión con el servidor de la tienda', 0);
  }
  const datos = await r.json().catch(() => ({}));
  if (!r.ok) {
    if (r.status === 401 && token()) {
      guardarToken(null);
      window.dispatchEvent(new Event('sesion-expirada'));
    }
    throw new ErrorApi(datos.error || 'Algo salió mal', r.status);
  }
  return datos;
}
