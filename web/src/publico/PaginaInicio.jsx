import { CalculadoraGanancia, SimuladorProbar } from './Probar.jsx';
import CasosDeUso from './CasosDeUso.jsx';
import Cinta from './Cinta.jsx';
import CierreDemo from './CierreDemo.jsx';
import Funciones from './Funciones.jsx';
import Hero from './Hero.jsx';
import { Modulos, Pasos } from './Modulos.jsx';
import Novedades from './Novedades.jsx';
import { Planes } from './Planes.jsx';
import Preguntas from './Preguntas.jsx';

export default function PaginaInicio() {
  return (
    <>
      <Hero />
      <Cinta />
      <Funciones />
      <SimuladorProbar />
      <Novedades />
      <Modulos />
      <Pasos />
      <CalculadoraGanancia />
      <Planes />
      <CasosDeUso />
      <Preguntas />
      <CierreDemo />
    </>
  );
}
