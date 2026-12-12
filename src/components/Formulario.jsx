import { useState } from 'react';
export default function Formulario({ campos, inicial = {}, onGuardar, texto = 'Guardar' }) {
  const [valores, setValores] = useState(inicial);
  const enviar = async (e) => {
    e.preventDefault();
    if ((await onGuardar(valores)) !== false) setValores({});
  };
  return (
    <form onSubmit={enviar} className="row g-2 mb-4">
      {campos.map(({ nombre, etiqueta, tipo = 'text', opciones }) => {
        const props = { id: nombre, required: true, value: valores[nombre] ?? '',
          onChange: (e) => setValores({ ...valores, [nombre]: e.target.value }) };
        return (
          <div className="col-md-4" key={nombre}>
            <label htmlFor={nombre} className="form-label">{etiqueta}</label>
            {opciones
              ? <select className="form-select" {...props}><option value="">Seleccione…</option>{opciones.map((o) => <option key={o}>{o}</option>)}</select>
              : <input className="form-control" type={tipo} min={tipo === 'number' ? 1 : undefined} {...props} />}
          </div>);
      })}
      <div className="col-12"><button className="btn btn-primary">{texto}</button></div>
    </form>);
}
