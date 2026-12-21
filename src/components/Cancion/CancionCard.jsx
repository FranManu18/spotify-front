function formatDuracion(d) {
  if (typeof d !== "string") return d;
  const [h, m, s] = d.split(":");
  return h === "00" ? `${Number(m)}:${s}` : `${Number(h)}:${m}:${s}`;
}

function CancionCard({ cancion, onSeleccionar,onEditar, onBorrar }) {
  return (
    <li>
      <button onClick={() => onSeleccionar?.(cancion)}>{cancion.nombre ?? cancion.nombreCancion}</button>
      {onEditar && <button onClick={() => onEditar(cancion)}>Editar</button>}
      {onBorrar && <button onClick={() => onBorrar(cancion)}>Borrar</button>}
    </li>
  );
}

export default CancionCard