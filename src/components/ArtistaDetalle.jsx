import { useEffect, useState } from "react";
import { getCancionesDeArtista } from "../services/api";

function formatDuracion(d) {
  if (typeof d !== "string") return d;
  const [h, m, s] = d.split(":");
  return h === "00" ? `${Number(m)}:${s}` : `${Number(h)}:${m}:${s}`;
}

function ArtistaDetalle({ artista, onVolver }) {
  const [canciones, setCanciones] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    setCargando(true);
    getCancionesDeArtista(artista.id).then((data) => {
      setCanciones(data);
      setCargando(false);
    });
  }, [artista.id]);

  return (
    <div>
      <button onClick={onVolver}>← Volver</button>
      <h1>
        {artista.nombre} {artista.verificado && "✔"}
      </h1>
      <p>
        {artista.oyentes} oyentes · {artista.seguidores} seguidores
      </p>
      <p>Canción más escuchada: {artista.cancionMasEscuchada ?? "—"}</p>

      <h2>Canciones</h2>
      {cargando ? (
        <p>Cargando...</p>
      ) : canciones.length === 0 ? (
        <p>Este artista no tiene canciones.</p>
      ) : (
        <ul>
          {canciones.map((c) => (
            <li key={c.nombre}>
              {c.nombre} · {formatDuracion(c.duracion)} · {c.reproducciones}{" "}
              reproducciones
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ArtistaDetalle;