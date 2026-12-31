import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import LayoutPublico from './publico/LayoutPublico.jsx';
import PaginaInicio from './publico/PaginaInicio.jsx';
import PaginaLegal from './publico/PaginaLegal.jsx';

const Ingresar = lazy(() => import('./login/Ingresar.jsx'));
const Panel = lazy(() => import('./panel/Panel.jsx'));

export default function App() {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center font-display text-xl">Cargando…</div>}>
      <Routes>
        <Route path="/" element={<LayoutPublico><PaginaInicio /></LayoutPublico>} />
        {['privacidad', 'terminos', 'cookies'].map((t) => <Route key={t} path={`/${t}`} element={<LayoutPublico><PaginaLegal tipo={t} /></LayoutPublico>} />)}
        <Route path="/ingresar" element={<Ingresar />} />
        <Route path="/panel/*" element={<Panel />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
