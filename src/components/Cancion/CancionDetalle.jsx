function formatDuracion(d) {
  if (typeof d !== "string") return d;
  const [h, m, s] = d.split(":");
  return h === "00" ? `${Number(m)}:${s}` : `${Number(h)}:${m}:${s}`;
}

function CancionDetalle({ cancion, onVolver }) {
  return (
    <div>
      <button onClick={onVolver}>← Volver</button>
      <h1>{cancion.nombre}</h1>
      <p>Duración: {formatDuracion(cancion.duracion)}</p>
      <p>Reproducciones: {cancion.reproducciones}</p>
    </div>
  );
}

export default CancionDetalle;