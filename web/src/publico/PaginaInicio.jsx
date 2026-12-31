import { CalculadoraGanancia } from './Probar.jsx';
import { SimuladorProbar } from './Probar.jsx';
import Cabecera from './Cabecera.jsx';
import Cinta from './Cinta.jsx';
import CierreDemo from './CierreDemo.jsx';
import Funciones from './Funciones.jsx';
import Hero from './Hero.jsx';
import Mascota from './Mascota.jsx';
import { Modulos, Pasos } from './Modulos.jsx';
import { Planes, Testimonios } from './Planes.jsx';
import Pie from './Pie.jsx';
import Preguntas from './Preguntas.jsx';

export default function PaginaInicio() {
  return (
    <>
      <Cabecera />
      <main>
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
      </main>
      <Pie />
      <Mascota />
    </>
  );
}
