import { useState } from 'react';
import Alerta from '../components/Alerta';
import Formulario from '../components/Formulario';
import Tabla from '../components/Tabla';
import useDatos from '../services/useDatos';
import { eventosApi } from '../services/api';

const campos = [
  { nombre: 'titulo', etiqueta: 'Título' },
  { nombre: 'tipo', etiqueta: 'Tipo', opciones: ['Evento académico', 'Conferencia', 'Taller', 'Seminario'] },
  { nombre: 'fecha', etiqueta: 'Fecha', tipo: 'date' },
  { nombre: 'lugar', etiqueta: 'Lugar' },
  { nombre: 'cupo', etiqueta: 'Cupo', tipo: 'number' },
];

export default function Eventos() {
  const { datos, error, ejecutar } = useDatos(eventosApi);
  const [busqueda, setBusqueda] = useState('');
  const [editando, setEditando] = useState(null);
  const guardar = async (v) => {
    const ok = await ejecutar(() => editando ? eventosApi.actualizar(editando.id, v) : eventosApi.crear(v));
    if (ok) setEditando(null);
    return ok;
  };
  const eliminar = (e) => window.confirm(`¿Eliminar "${e.titulo}"?`) && ejecutar(() => eventosApi.eliminar(e.id));
  const filtrados = datos.filter((e) => `${e.titulo} ${e.tipo} ${e.lugar}`.toLowerCase().includes(busqueda.toLowerCase()));
  return (<>
    <div className="management-page">
      <header className="page-heading">
        <div>
          <span className="eyebrow"><span className="eyebrow-dot" />PLATAFORMA UNIVERSITARIA</span>
          <h1>{editando ? 'Editar evento' : 'Eventos académicos'}</h1>
          <p>Organiza conferencias, talleres y actividades de tu comunidad.</p>
        </div>
      </header>
      <Alerta mensaje={error} />

      <section className="surface-card management-card">
        <div className="card-heading">
          <span className="section-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
          <div>
            <h2>{editando ? 'Actualizar información' : 'Registrar evento'}</h2>
            <p>Completa los datos para publicar una actividad.</p>
          </div>
        </div>
        <div className="management-form">
          <Formulario key={editando?.id ?? 'nuevo'} campos={campos} inicial={editando ?? {}} onGuardar={guardar} />
        </div>
        {editando && <button className="btn btn-link cancel-edit" onClick={() => setEditando(null)}>Cancelar edición</button>}
      </section>

      <section className="surface-card management-card management-list">
        <div className="management-list-heading">
          <div>
            <h2>Eventos registrados</h2>
            <p>Consulta y administra las actividades académicas.</p>
          </div>
          <input className="form-control event-search" aria-label="Buscar eventos" placeholder="Buscar eventos…" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        </div>
        <Tabla columnas={[['titulo', 'Título'], ['tipo', 'Tipo'], ['fecha', 'Fecha'], ['lugar', 'Lugar'], ['cupo', 'Cupo']]} filas={filtrados}
          acciones={(e) => (<>
            <button className="btn btn-sm btn-outline-primary me-2" onClick={() => setEditando(e)}>Editar</button>
            <button className="btn btn-sm btn-outline-danger" onClick={() => eliminar(e)}>Eliminar</button>
          </>)} />
      </section>
    </div>
  </>);
}
