export default function Tabla({ columnas, filas, acciones }) {
  if (!filas.length) return <p className="text-muted">Sin registros.</p>;
  return (
    <div className="table-responsive"><table className="table table-striped align-middle">
      <thead><tr>{columnas.map(([k, t]) => <th key={k}>{t}</th>)}{acciones && <th>Acciones</th>}</tr></thead>
      <tbody>{filas.map((f) => (
        <tr key={f.id}>{columnas.map(([k]) => <td key={k}>{f[k]}</td>)}{acciones && <td>{acciones(f)}</td>}</tr>
      ))}</tbody>
    </table></div>);
}
