import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useSesion } from '../lib/sesion.jsx';
import ModuloLista from './ModuloLista.jsx';
import Paleta from './Paleta.jsx';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';
import actividad from './modulos/actividad.jsx';
import categorias from './modulos/categorias.jsx';
import cierres from './modulos/cierres.jsx';
import clientes from './modulos/clientes.jsx';
import compras from './modulos/compras.jsx';
import productos from './modulos/productos.jsx';
import proveedores from './modulos/proveedores.jsx';
import usuarios from './modulos/usuarios.jsx';
import ventas from './modulos/ventas.jsx';
import { ProveedorAvisos } from './ui/Avisos.jsx';

const Dashboard = lazy(() => import('./paginas/Dashboard.jsx'));
const Caja = lazy(() => import('./paginas/Caja.jsx'));
const Arqueo = lazy(() => import('./paginas/Arqueo.jsx'));
const Reportes = lazy(() => import('./paginas/Reportes.jsx'));
const Ajustes = lazy(() => import('./paginas/Ajustes.jsx'));
const Fiado = lazy(() => import('./paginas/Fiado.jsx'));
const Reposicion = lazy(() => import('./paginas/Reposicion.jsx'));

const LISTAS = [productos, categorias, compras, clientes, proveedores, usuarios, ventas, cierres, actividad];

function Protegida({ modulo, children }) {
  const { puede } = useSesion();
  return puede(modulo) ? children : <Navigate to="/panel" replace />;
}

export default function Panel() {
  const { usuario, cargando } = useSesion();
  const [menu, setMenu] = useState(false);
  const [buscar, setBuscar] = useState(false);
  const [contadores, setContadores] = useState(null);
  const refrescar = useCallback(() => { api('/contadores').then(setContadores).catch(() => {}); }, []);

  useEffect(() => { if (usuario) refrescar(); }, [usuario, refrescar]);
  useEffect(() => {
    const tecla = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setBuscar((b) => !b); } };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, []);

  if (cargando) return <div className="grid min-h-screen place-items-center font-display text-xl">Cargando tu tienda…</div>;
  if (!usuario) return <Navigate to="/ingresar" replace />;

  return (
    <ProveedorAvisos>
      <div className="flex min-h-screen bg-gradient-to-br from-papel to-papel-2">
        <Sidebar contadores={contadores} abierto={menu} onCerrar={() => setMenu(false)} />
        <div className="min-w-0 flex-1">
          <Topbar onMenu={() => setMenu(true)} onBuscar={() => setBuscar(true)} />
          <main className="mx-auto max-w-[96rem] p-3 sm:p-5">
            <Suspense fallback={<p className="py-20 text-center font-display text-lg">Cargando…</p>}>
              <Routes>
                <Route index element={<Protegida modulo="dashboard"><Dashboard /></Protegida>} />
                <Route path="caja" element={<Protegida modulo="caja"><Caja onCambio={refrescar} /></Protegida>} />
                <Route path="arqueo" element={<Protegida modulo="cierres"><Arqueo onCambio={refrescar} /></Protegida>} />
                <Route path="fiado" element={<Protegida modulo="clientes"><Fiado onCambio={refrescar} /></Protegida>} />
                <Route path="reposicion" element={<Protegida modulo="compras"><Reposicion /></Protegida>} />
                <Route path="reportes" element={<Protegida modulo="reportes"><Reportes /></Protegida>} />
                <Route path="ajustes" element={<Protegida modulo="ajustes"><Ajustes /></Protegida>} />
                {LISTAS.map((c) => (
                  <Route key={c.id} path={c.id} element={<Protegida modulo={c.modulo}><ModuloLista config={c} key={c.id} /></Protegida>} />
                ))}
                <Route path="*" element={<Navigate to="/panel" replace />} />
              </Routes>
            </Suspense>
          </main>
        </div>
        {buscar && <Paleta onCerrar={() => setBuscar(false)} />}
      </div>
    </ProveedorAvisos>
  );
}
