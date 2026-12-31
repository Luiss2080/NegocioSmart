import { createContext, useCallback, useContext, useState } from 'react';
import Icono from '../../componentes/Icono.jsx';

const Ctx = createContext(() => {});
export const useAviso = () => useContext(Ctx);

export function ProveedorAvisos({ children }) {
  const [lista, setLista] = useState([]);
  const avisar = useCallback((texto, tipo = 'ok') => {
    const id = Math.random();
    setLista((l) => [...l, { id, texto, tipo }]);
    setTimeout(() => setLista((l) => l.filter((x) => x.id !== id)), 4200);
  }, []);
  return (
    <Ctx.Provider value={avisar}>
      {children}
      <div className="fixed right-3 top-3 z-[80] grid gap-2" role="status" aria-live="polite">
        {lista.map((a) => (
          <p key={a.id} className={`animate-entrar flex max-w-xs items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white shadow-xl ${a.tipo === 'ok' ? 'bg-menta-osc' : 'bg-ticket-osc'}`}>
            <Icono nombre={a.tipo === 'ok' ? 'CircleCheck' : 'CircleX'} className="size-5 shrink-0" />{a.texto}
          </p>
        ))}
      </div>
    </Ctx.Provider>
  );
}
