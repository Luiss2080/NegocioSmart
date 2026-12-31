import Icono from '../componentes/Icono.jsx';
import Seccion from './Seccion.jsx';

const TEXTOS = {
  privacidad: { icono: 'Shield', titulo: 'Política de', resalte: 'privacidad', bloques: [
    ['Qué datos guardamos', 'NegocioSmart guarda ventas, productos, clientes y proveedores en la computadora de tu tienda. No enviamos esa información a servidores externos.'],
    ['Formularios de la web', 'Si pides una demo, guardamos tu nombre, teléfono y el nombre de tu tienda solo para responderte. Puedes pedirnos borrarlos por WhatsApp.'],
    ['Contraseñas', 'Las contraseñas del panel se guardan cifradas con PBKDF2 y nunca se muestran.'],
    ['Esta página es una propuesta', 'Los datos, precios y perfiles que ves son de ejemplo y no representan una empresa real.'],
  ] },
  terminos: { icono: 'FileText', titulo: 'Términos de', resalte: 'uso', bloques: [
    ['Uso del sistema', 'NegocioSmart se ofrece para la gestión de ventas e inventario de pequeños negocios. Tú eres responsable de la información que registras.'],
    ['Facturación y pagos', 'En esta versión la facturación y los cobros con QR o tarjeta son simulados y no tienen valor fiscal.'],
    ['Respaldos', 'Te recomendamos respaldar tu base de datos con frecuencia. El sistema permite copias de seguridad.'],
    ['Licencia', 'El software se distribuye bajo la licencia del repositorio. Revisa el archivo LICENSE.'],
  ] },
  cookies: { icono: 'Cookie', titulo: 'Política de', resalte: 'cookies', bloques: [
    ['Qué usamos', 'Esta web no usa cookies de seguimiento ni de publicidad.'],
    ['Almacenamiento local', 'El panel guarda tu sesión en el almacenamiento del navegador para no pedirte la clave en cada pantalla. Se borra al cerrar sesión.'],
  ] },
};

export default function PaginaLegal({ tipo }) {
  const t = TEXTOS[tipo];
  return (
    <Seccion titulo={t.titulo} resalte={t.resalte} etiqueta="Legal" fondo="bg-gradient-to-b from-papel to-papel-2">
      <div className="fondo-puntos absolute inset-0 -z-10 text-ticket/[0.1]" />
      <div className="mx-auto grid max-w-3xl gap-4">
        {t.bloques.map(([h, p]) => (
          <article key={h} className="rounded-3xl bg-white p-6 text-center shadow-md ring-1 ring-tinta/10">
            <Icono nombre={t.icono} className="mx-auto mb-2 size-7 text-ticket" />
            <h2 className="font-display text-lg font-extrabold">{h}</h2><p className="mt-1 text-tinta/70">{p}</p>
          </article>
        ))}
        <p className="text-center text-sm text-tinta/50">Última actualización: 31 de diciembre de 2026.</p>
      </div>
    </Seccion>
  );
}
