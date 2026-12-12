export default function Alerta({ mensaje }) {
  return mensaje ? <div role="alert" className="alert alert-danger">{mensaje}</div> : null;
}
