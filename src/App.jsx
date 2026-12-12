import { NavLink, Route, Routes } from 'react-router-dom';
import Eventos from './pages/Eventos';
import Participantes from './pages/Participantes';
import Inscripciones from './pages/Inscripciones';

export default function App() {
  return (<>
    <nav className="app-nav">
      <div className="app-nav-inner">
        <NavLink className="app-brand" to="/">
          <span className="brand-mark" aria-hidden="true">EA</span>
          <span>Eventos <strong>Académicos</strong></span>
        </NavLink>
        <div className="app-nav-links">
          <NavLink className={({ isActive }) => `app-nav-link${isActive ? ' active' : ''}`} to="/">Eventos</NavLink>
          <NavLink className={({ isActive }) => `app-nav-link${isActive ? ' active' : ''}`} to="/participantes">Participantes</NavLink>
          <NavLink className={({ isActive }) => `app-nav-link${isActive ? ' active' : ''}`} to="/inscripciones">Inscripciones</NavLink>
        </div>
      </div>
    </nav>
    <main className="app-main">
      <Routes>
        <Route path="/" element={<Eventos />} />
        <Route path="/participantes" element={<Participantes />} />
        <Route path="/inscripciones" element={<Inscripciones />} />
      </Routes>
    </main>
  </>);
}
