import { useState } from 'react';
import Alerta from '../components/Alerta';
import useDatos from '../services/useDatos';
import { eventosApi, participantesApi, inscripcionesApi } from '../services/api';
import { validarInscripcion } from '../services/reglas';

export default function Inscripciones() {
  const eventos = useDatos(eventosApi);
  const participantes = useDatos(participantesApi);
  const inscripciones = useDatos(inscripcionesApi);
  const [eventoId, setEventoId] = useState('');
  const [participanteId, setParticipanteId] = useState('');
  const [aviso, setAviso] = useState('');
  const evento = eventos.datos.find((e) => String(e.id) === eventoId);
  const inscribir = async () => {
    const persona = participantes.datos.find((p) => String(p.id) === participanteId);
    const problema = validarInscripcion(evento, persona?.id, inscripciones.datos);
    setAviso(problema);
    if (!problema) await inscripciones.ejecutar(() => inscripcionesApi.crear({ eventoId: evento.id, participanteId: persona.id }));
  };
  const inscritos = participantes.datos.filter((p) => inscripciones.datos.some((i) => i.eventoId === evento?.id && i.participanteId === p.id));
  const cupo = Number(evento?.cupo) || 0;
  const ocupacion = cupo ? Math.min((inscritos.length / cupo) * 100, 100) : 0;
  const selector = (etiqueta, valor, cambiar, lista, campo) => (
    <label className="registration-field">{etiqueta}
      <select className="form-select registration-select" value={valor} onChange={(e) => { cambiar(e.target.value); setAviso(''); }}>
        <option value="">Seleccione…</option>
        {lista.map((x) => <option key={x.id} value={x.id}>{x[campo]}</option>)}
      </select>
    </label>);
  return (<>
    <div className="registration-page">
      <header className="page-heading">
        <div>
          <span className="eyebrow"><span className="eyebrow-dot" />GESTIÓN ACADÉMICA</span>
          <h1>Inscripciones</h1>
          <p>Administra la participación en tus eventos académicos.</p>
        </div>
        <div className="heading-decoration" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <rect x="7" y="11" width="34" height="30" rx="6" stroke="currentColor" strokeWidth="2" />
            <path d="M16 7v8M32 7v8M7 20h34M17 28h5M17 34h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </header>

      <Alerta mensaje={aviso || eventos.error || participantes.error || inscripciones.error} />

      <div className="registration-grid">
        <section className="surface-card registration-card">
          <div className="card-heading">
            <span className="section-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
            <div>
              <h2>Nueva inscripción</h2>
              <p>Elige un evento y a quién deseas inscribir.</p>
            </div>
          </div>

          <div className="registration-form">
            {selector('Evento', eventoId, setEventoId, eventos.datos, 'titulo')}
            {selector('Participante', participanteId, setParticipanteId, participantes.datos, 'nombre')}
            <button className="btn btn-primary registration-submit" onClick={inscribir}>
              Inscribir
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <p className="form-note">La inscripción quedará asociada al evento seleccionado.</p>
          </div>
        </section>

        <aside className="surface-card event-summary">
          <div className="card-heading">
            <span className="section-icon summary-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M4 19V5m0 14h16M8 15l4-4 3 2 5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <h2>Resumen del evento</h2>
              <p>Disponibilidad de lugares</p>
            </div>
          </div>

          {evento ? (
            <div className="event-details">
              <span className="event-type">{evento.tipo || 'Evento académico'}</span>
              <h3>{evento.titulo}</h3>
              {evento.lugar && <p className="event-location">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M16 8.3c0 4.1-6 9.2-6 9.2S4 12.4 4 8.3a6 6 0 1 1 12 0Z" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                {evento.lugar}
              </p>}
              <div className="capacity-meta">
                <span>Lugares ocupados</span>
                <strong>{inscritos.length} <span>/ {cupo}</span></strong>
              </div>
              <div className="capacity-track" role="progressbar" aria-label="Ocupación del evento" aria-valuenow={Math.min(inscritos.length, cupo)} aria-valuemin="0" aria-valuemax={cupo}>
                <span style={{ width: `${ocupacion}%` }} />
              </div>
              <p className="capacity-available">{Math.max(cupo - inscritos.length, 0)} lugares disponibles</p>
            </div>
          ) : (
            <div className="summary-empty">
              <span className="summary-empty-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M7 3v3m10-3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13H4V6a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <p>Selecciona un evento para consultar sus cupos.</p>
            </div>
          )}
        </aside>
      </div>

      <section className="surface-card enrolled-card">
        <div className="enrolled-heading">
          <div>
            <h2>Participantes inscritos</h2>
            <p>{evento ? `Personas confirmadas para ${evento.titulo}` : 'Selecciona un evento para ver sus participantes.'}</p>
          </div>
          <span className="enrolled-count">{inscritos.length} <span>{inscritos.length === 1 ? 'persona' : 'personas'}</span></span>
        </div>
        {inscritos.length ? (
          <div className="table-responsive">
            <table className="table enrolled-table align-middle">
              <thead><tr><th>PARTICIPANTE</th><th>CORREO</th><th>ROL</th></tr></thead>
              <tbody>{inscritos.map((persona) => (
                <tr key={persona.id}>
                  <td><span className="participant-avatar">{persona.nombre.split(' ').map((parte) => parte[0]).slice(0, 2).join('').toUpperCase()}</span><strong className="participant-name">{persona.nombre}</strong></td>
                  <td className="participant-email">{persona.correo}</td>
                  <td><span className="role-tag">{persona.rol}</span></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : (
          <div className="list-empty">
            <span className="list-empty-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19m6-8a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm7-6a3.5 3.5 0 0 1 0 6m1 3.5a3.5 3.5 0 0 1 2 3.2V19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>
            <div>
              <strong>{evento ? 'Todavía no hay participantes' : 'Aún no hay un evento seleccionado'}</strong>
              <p>{evento ? 'Las nuevas inscripciones aparecerán aquí.' : 'Elige un evento en el formulario para ver la lista.'}</p>
            </div>
          </div>
        )}
      </section>
    </div>
  </>);
}
