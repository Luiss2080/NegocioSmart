import CalculadoraGananciaPieza from './CalculadoraGanancia.jsx';
import Seccion from './Seccion.jsx';
import SimuladorCaja from './SimuladorCaja.jsx';

export function SimuladorProbar() {
  return (
    <Seccion id="probar" etiqueta="Pruébalo ahora" titulo="Arma un ticket" resalte="y mira el cambio" texto="Toca productos, elige con qué billete paga el cliente y mira cómo se desglosa el cambio."
      fondo="bg-gradient-to-b from-etiqueta-claro to-papel">
      <div className="fondo-rayas absolute inset-0 -z-10 text-etiqueta/30" />
      <SimuladorCaja />
    </Seccion>
  );
}

export function CalculadoraGanancia() {
  return (
    <Seccion id="ganancia" etiqueta="Calculadora" titulo="¿Cuánto gana" resalte="tu tienda?" texto="Mueve las barras con tus números y mira lo que te deja el mes." fondo="bg-papel-2">
      <div className="fondo-puntos absolute inset-0 -z-10 text-ticket/[0.12]" />
      <CalculadoraGananciaPieza />
    </Seccion>
  );
}
