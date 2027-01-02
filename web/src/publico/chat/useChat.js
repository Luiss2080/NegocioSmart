import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../../lib/api.js';
import { FAQ } from './preguntas.js';

const BIENVENIDA = { de: 'tico', texto: 'Hola, soy Tico. Elige una pregunta de la lista o escríbeme lo que necesitas: precios, caja, inventario o la demo.' };

/** Estado del chat: mensajes, indicador de escritura y pregunta actual de la lista. */
const CLAVE = 'tico-charla';
const recordado = () => { try { return JSON.parse(sessionStorage.getItem(CLAVE)) || [BIENVENIDA]; } catch { return [BIENVENIDA]; } };

export function useChat() {
  const [mensajes, setMensajes] = useState(recordado);
  const [escribiendo, setEscribiendo] = useState(false);
  const [actual, setActual] = useState(-1);
  const temporizador = useRef(null);
  useEffect(() => () => clearTimeout(temporizador.current), []);

  useEffect(() => { sessionStorage.setItem(CLAVE, JSON.stringify(mensajes.slice(-30))); }, [mensajes]);
  const reiniciar = useCallback(() => { clearTimeout(temporizador.current); setEscribiendo(false); setActual(-1); setMensajes([BIENVENIDA]); }, []);

  const responder = useCallback((texto, retraso = 700) => {
    setEscribiendo(true);
    temporizador.current = setTimeout(() => { setEscribiendo(false); setMensajes((m) => [...m, { de: 'tico', texto }]); }, retraso);
  }, []);

  const preguntar = useCallback((indice) => {
    setActual(indice);
    setMensajes((m) => [...m, { de: 'yo', texto: FAQ[indice].pregunta }]);
    responder(FAQ[indice].respuesta);
  }, [responder]);

  const siguiente = useCallback(() => preguntar((actual + 1) % FAQ.length), [actual, preguntar]);

  const escribir = useCallback(async (texto) => {
    const t = texto.trim();
    if (!t) return;
    setMensajes((m) => [...m, { de: 'yo', texto: t }]);
    setEscribiendo(true);
    try {
      const r = await api('/publico/chat', { metodo: 'POST', cuerpo: { mensaje: t } });
      responder(r.respuesta, 500);
    } catch {
      responder('No puedo responder ahora. Escríbenos por WhatsApp y te atendemos.', 300);
    }
  }, [responder]);

  return { mensajes, escribiendo, actual, preguntar, siguiente, escribir, reiniciar };
}
