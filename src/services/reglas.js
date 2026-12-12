export function validarInscripcion(evento, participanteId, inscripciones) {
  if (!evento || !participanteId) return 'Seleccione evento y participante.';
  const lista = inscripciones.filter((i) => i.eventoId === evento.id);
  if (lista.some((i) => i.participanteId === participanteId)) return 'El participante ya está inscrito.';
  if (lista.length >= Number(evento.cupo)) return 'No quedan cupos.';
  return '';
}
