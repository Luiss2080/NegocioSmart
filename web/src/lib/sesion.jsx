import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, guardarToken, token } from './api.js';

const Contexto = createContext(null);
export const useSesion = () => useContext(Contexto);

export function ProveedorSesion({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(Boolean(token()));

  useEffect(() => {
    if (!token()) return undefined;
    api('/auth/yo').then(setUsuario).catch(() => guardarToken(null)).finally(() => setCargando(false));
    return undefined;
  }, []);

  useEffect(() => {
    const salir = () => setUsuario(null);
    window.addEventListener('sesion-expirada', salir);
    return () => window.removeEventListener('sesion-expirada', salir);
  }, []);

  const entrar = useCallback(async (ruta, cuerpo) => {
    const r = await api(ruta, { metodo: 'POST', cuerpo });
    guardarToken(r.token);
    setUsuario(r.usuario);
    return r.usuario;
  }, []);
  const salir = useCallback(() => { guardarToken(null); setUsuario(null); }, []);
  const puede = useCallback((modulo, nivel = 'r') => {
    const p = usuario?.permisos?.[modulo];
    return Boolean(p) && (nivel === 'r' || p === 'w');
  }, [usuario]);

  const valor = useMemo(() => ({ usuario, cargando, entrar, salir, puede }), [usuario, cargando, entrar, salir, puede]);
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}
