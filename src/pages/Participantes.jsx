import Alerta from '../components/Alerta';
import Formulario from '../components/Formulario';
import Tabla from '../components/Tabla';
import useDatos from '../services/useDatos';
import { participantesApi } from '../services/api';

const campos = [
  { nombre: 'nombre', etiqueta: 'Nombre' },
  { nombre: 'correo', etiqueta: 'Correo', tipo: 'email' },
  { nombre: 'rol', etiqueta: 'Rol', opciones: ['Estudiante', 'Docente'] },
];

export default function Participantes() {
  const { datos, error, ejecutar } = useDatos(participantesApi);
  return (<>
    <div className="management-page">
      <header className="page-heading">
        <div>
          <span className="eyebrow"><span className="eyebrow-dot" />COMUNIDAD ACADÉMICA</span>
          <h1>Participantes</h1>
          <p>Registra estudiantes y docentes para su participación en eventos.</p>
        </div>
      </header>
      <Alerta mensaje={error} />

      <section className="surface-card management-card">
        <div className="card-heading">
          <span className="section-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M16 20v-1.5a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4V20m6-9a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8-7a4 4 0 0 1 0 7m1 3.5a4 4 0 0 1 3 3.9V20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </span>
          <div>
            <h2>Registrar participante</h2>
            <p>Agrega los datos de una persona a la comunidad.</p>
          </div>
        </div>
        <div className="management-form">
          <Formulario campos={campos} onGuardar={(v) => ejecutar(() => participantesApi.crear(v))} />
        </div>
      </section>

      <section className="surface-card management-card management-list">
        <div className="management-list-heading">
          <div>
            <h2>Participantes registrados</h2>
            <p>Personas disponibles para inscribirse a un evento.</p>
          </div>
          <span className="enrolled-count">{datos.length} <span>{datos.length === 1 ? 'persona' : 'personas'}</span></span>
        </div>
        <Tabla columnas={[['nombre', 'Nombre'], ['correo', 'Correo'], ['rol', 'Rol']]} filas={datos} />
      </section>
    </div>
  </>);
}
