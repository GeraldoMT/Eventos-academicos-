import axios from 'axios';
const http = axios.create({ baseURL: 'http://localhost:3001' });
const recurso = (ruta) => ({
  listar: () => http.get(ruta).then((r) => r.data),
  crear: (d) => http.post(ruta, d).then((r) => r.data),
  actualizar: (id, d) => http.put(`${ruta}/${id}`, d).then((r) => r.data),
  eliminar: (id) => http.delete(`${ruta}/${id}`),
});
export const eventosApi = recurso('/eventos');
export const participantesApi = recurso('/participantes');
export const inscripcionesApi = recurso('/inscripciones');
