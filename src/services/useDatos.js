import { useCallback, useEffect, useState } from 'react';
export default function useDatos(api) {
  const [datos, setDatos] = useState([]);
  const [error, setError] = useState('');
  const cargar = useCallback(() => api.listar()
    .then((d) => { setDatos(d); setError(''); })
    .catch(() => setError('No se pudo conectar con la API.')), [api]);
  useEffect(() => { cargar(); }, [cargar]);
  const ejecutar = async (accion) => {
    try { await accion(); await cargar(); return true; }
    catch { setError('No se pudo completar la operación.'); return false; }
  };
  return { datos, error, ejecutar };
}
