import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Cabecera from './Cabecera.jsx';
import Pie from './Pie.jsx';
import Flotantes from './chat/Flotantes.jsx';

/** Estructura común de la web pública: header, contenido, pie y widgets; salta a #secciones. */
export default function LayoutPublico({ children }) {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60);
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (<><Cabecera /><main>{children}</main><Pie /><Flotantes /></>);
}
