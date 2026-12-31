/** Horario de atención en hora de Bolivia (UTC-4): lunes a sábado, 8:00 a 19:00. */
export const HORARIO = { diaInicio: 1, diaFin: 6, desde: 8, hasta: 19 };

export function atendiendoAhora(ahora = new Date()) {
  const b = new Date(ahora.getTime() - 4 * 3600 * 1000);
  const dia = b.getUTCDay();
  const hora = b.getUTCHours() + b.getUTCMinutes() / 60;
  return dia >= HORARIO.diaInicio && dia <= HORARIO.diaFin && hora >= HORARIO.desde && hora < HORARIO.hasta;
}
