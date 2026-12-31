import { CalculadoraGanancia, SimuladorProbar } from './Probar.jsx';
import Cinta from './Cinta.jsx';
import CierreDemo from './CierreDemo.jsx';
import Funciones from './Funciones.jsx';
import Hero from './Hero.jsx';
import { Modulos, Pasos } from './Modulos.jsx';
import { Planes, Testimonios } from './Planes.jsx';
import Preguntas from './Preguntas.jsx';

export default function PaginaInicio() {
  return (
    <>
      <Hero />
      <Cinta />
      <Funciones />
      <SimuladorProbar />
      <Modulos />
      <Pasos />
      <CalculadoraGanancia />
      <Planes />
      <Testimonios />
      <Preguntas />
      <CierreDemo />
    </>
  );
}
