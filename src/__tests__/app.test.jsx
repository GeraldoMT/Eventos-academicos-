import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { validarInscripcion } from '../services/reglas';
import { eventosApi, participantesApi, inscripcionesApi } from '../services/api';

jest.mock('../services/api', () => {
  const r = () => ({ listar: jest.fn(), crear: jest.fn(), actualizar: jest.fn(), eliminar: jest.fn() });
  return { eventosApi: r(), participantesApi: r(), inscripcionesApi: r() };
});
const evento = { id: 1, titulo: 'Taller de React', tipo: 'Taller', fecha: '2027-01-15', lugar: 'Lab 3', cupo: 1 };
const ana = { id: 1, nombre: 'Ana', correo: 'ana@uni.edu', rol: 'Estudiante' };
const abrir = (ruta = '/') => render(<MemoryRouter initialEntries={[ruta]}><App /></MemoryRouter>);
beforeEach(() => {
  jest.resetAllMocks();
  eventosApi.listar.mockResolvedValue([evento]);
  participantesApi.listar.mockResolvedValue([ana]);
  inscripcionesApi.listar.mockResolvedValue([]);
});

test('unitaria: reglas de inscripción', () => {
  expect(validarInscripcion(null, null, [])).toMatch(/Seleccione/);
  expect(validarInscripcion(evento, 1, [])).toBe('');
  expect(validarInscripcion(evento, 1, [{ eventoId: 1, participanteId: 1 }])).toMatch(/ya está/);
  expect(validarInscripcion(evento, 2, [{ eventoId: 1, participanteId: 1 }])).toMatch(/cupos/);
});
test('componente: busca eventos', async () => {
  abrir();
  expect(await screen.findByText('Taller de React')).toBeInTheDocument();
  await userEvent.type(screen.getByLabelText('Buscar eventos'), 'zzz');
  expect(screen.getByText('Sin registros.')).toBeInTheDocument();
});
test('integración: registra un evento', async () => {
  eventosApi.crear.mockResolvedValue({ ...evento, id: 2 });
  abrir();
  await userEvent.type(screen.getByLabelText('Título'), 'Seminario de diseño');
  await userEvent.selectOptions(screen.getByLabelText('Tipo'), 'Seminario');
  await userEvent.type(screen.getByLabelText('Fecha'), '2027-03-10');
  await userEvent.type(screen.getByLabelText('Lugar'), 'Auditorio');
  await userEvent.type(screen.getByLabelText('Cupo'), '30');
  await userEvent.click(screen.getByText('Guardar'));
  expect(eventosApi.crear).toHaveBeenCalledWith({
    titulo: 'Seminario de diseño',
    tipo: 'Seminario',
    fecha: '2027-03-10',
    lugar: 'Auditorio',
    cupo: '30',
  });
});
test('integración: edita y elimina un evento', async () => {
  window.confirm = jest.fn(() => true);
  abrir();
  await userEvent.click(await screen.findByText('Editar'));
  await userEvent.click(screen.getByText('Guardar'));
  expect(eventosApi.actualizar).toHaveBeenCalledWith(1, evento);
  await userEvent.click(screen.getByText('Eliminar'));
  expect(eventosApi.eliminar).toHaveBeenCalledWith(1);
});
test('integración: registra un participante', async () => {
  abrir('/participantes');
  await userEvent.type(screen.getByLabelText('Nombre'), 'Luis');
  await userEvent.type(screen.getByLabelText('Correo'), 'luis@uni.edu');
  await userEvent.selectOptions(screen.getByLabelText('Rol'), 'Docente');
  await userEvent.click(screen.getByText('Guardar'));
  expect(participantesApi.crear).toHaveBeenCalledWith({ nombre: 'Luis', correo: 'luis@uni.edu', rol: 'Docente' });
});
test('funcional: inscribe un participante', async () => {
  abrir('/inscripciones');
  await screen.findByText('Ana');
  await userEvent.selectOptions(screen.getByLabelText('Evento'), '1');
  await userEvent.selectOptions(screen.getByLabelText('Participante'), '1');
  await userEvent.click(screen.getByText('Inscribir'));
  expect(inscripcionesApi.crear).toHaveBeenCalledWith({ eventoId: 1, participanteId: 1 });
});
test('muestra error si la API falla', async () => {
  eventosApi.listar.mockRejectedValue(new Error());
  abrir();
  expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo conectar');
});
