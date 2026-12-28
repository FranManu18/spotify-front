import { useEffect, useState } from "react";
import {
  getArtistas,
  getFeatsDeCancion,
  agregarFeat,
  quitarFeat,
} from "../../services/api";

function formatDuracion(d) {
  if (typeof d !== "string") return d;
  const [h, m, s] = d.split(":");
  return h === "00" ? `${Number(m)}:${s}` : `${Number(h)}:${m}:${s}`;
}

function CancionDetalle({ cancion, onVolver }) {
  const [feats, setFeats] = useState([]);
  const [artistas, setArtistas] = useState([]);
  const [idFeat, setIdFeat] = useState("");
  const [version, setVersion] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    getArtistas()
      .then(setArtistas)
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    getFeatsDeCancion(cancion.idArtista, cancion.nombre)
      .then(setFeats)
      .catch((err) => setError(err.message));
  }, [cancion.idArtista, cancion.nombre, version]);

  const nombrePorId = Object.fromEntries(artistas.map((a) => [a.id, a.nombre]));

  async function agregar() {
    if (idFeat === "") return;
    try {
      await agregarFeat(cancion.idArtista, cancion.nombre, Number(idFeat));
      setIdFeat("");
      setError("");
      setVersion((v) => v + 1);
    } catch (err) {
      setError(err.message);
    }
  }

  async function quitar(feat) {
    try {
      await quitarFeat(cancion.idArtista, cancion.nombre, feat.idFeat);
      setError("");
      setVersion((v) => v + 1);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <button onClick={onVolver}>← Volver</button>
      <h1>{cancion.nombre}</h1>
      <p>Duración: {formatDuracion(cancion.duracion)}</p>
      <p>Reproducciones: {cancion.reproducciones}</p>

      <h2>Colaboraciones (Feats)</h2>
      <select value={idFeat} onChange={(e) => setIdFeat(e.target.value)}>
        <option value="">Elegir artista invitado...</option>
        {artistas
          .filter((a) => a.id !== cancion.idArtista)
          .map((a) => (
            <option key={a.id} value={a.id}>
              {a.nombre}
            </option>
          ))}
      </select>
      <button onClick={agregar} disabled={idFeat === ""}>
        Agregar feat
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {feats.length === 0 ? (
        <p>Esta canción no tiene colaboraciones.</p>
      ) : (
        <ul>
          {feats.map((f) => (
            <li key={f.idFeat}>
              {nombrePorId[f.idFeat] ?? `Artista ${f.idFeat}`}
              <button onClick={() => quitar(f)}>Quitar</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CancionDetalle;