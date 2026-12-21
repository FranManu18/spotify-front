import { useEffect, useState } from "react";
import {
  getCancionesDePlaylist,
  quitarCancionDePlaylist,
  agregarCancionAPlaylist,
  getCanciones,
} from "../../services/api";
import CancionList from "../Cancion/CancionList";
import Paginacion from "../Artista/Paginacion";

const TAMANIO_PAGINA_CANCIONES = 3;

function PlaylistDetalle({ playlist, onVolver, onSeleccionarCancion }) {
  const [canciones, setCanciones] = useState([]);
  const [catalogo, setCatalogo] = useState([]);
  const [indice, setIndice] = useState("");
  const [cargando, setCargando] = useState(true);
  const [version, setVersion] = useState(0);
  const [error, setError] = useState("");
  const [pagina, setPagina] = useState(0);

  const totalPaginas = Math.max(
    1,
    Math.ceil(canciones.length / TAMANIO_PAGINA_CANCIONES)
  );
  const cancionesVisibles = canciones.slice(
    pagina * TAMANIO_PAGINA_CANCIONES,
    (pagina + 1) * TAMANIO_PAGINA_CANCIONES
  );

  function recargar() {
    setVersion((v) => v + 1);
  }

  useEffect(() => {
    setPagina(0);
  }, [playlist.id,playlist.idUsuario, version]);

  useEffect(() => {
    setCargando(true);
    getCancionesDePlaylist(playlist.id,playlist.idUsuario)
      .then((data) => {
        setCanciones(Array.isArray(data) ? data : (data?.content ?? []));
        setCargando(false);
      })
      .catch(() => {
        setCanciones([]);
        setCargando(false);
      });
  }, [playlist.id,playlist.idUsuario, version]);

  useEffect(() => {
    getCanciones()
      .then(setCatalogo)
      .catch((err) => setError(err.message));
  }, []);

  async function agregar() {
    if (indice === "") return;
    const c = catalogo[Number(indice)];
    try {
      await agregarCancionAPlaylist(
        playlist.id,
        playlist.idUsuario,
        c.nombre,
        c.idArtista
      );
      setIndice("");
      setError("");
      recargar();
    } catch (err) {
      setError(err.message);
    }
  }

  async function quitar(cancion) {
    const nombre = cancion.nombre ?? cancion.nombreCancion;
    if (!window.confirm(`¿Quitar ${nombre} de la playlist?`)) return;
    try {
      await quitarCancionDePlaylist(cancion.idArtista, cancion.nombre,playlist.id,playlist.idUsuario);
      setError("");
      recargar();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <button onClick={onVolver}>← Volver</button>
      <h1>
        {playlist.nombre}
      </h1>
      <p>Pública: {playlist.publica ? "Sí" : "No"}</p>
      <p>Aleatoria: {playlist.aleatorio ? "Sí" : "No"}</p>
      <p>Descripción: {playlist.descripcion ?? "—"}</p>

      <h2>Agregar canción</h2>
      <select value={indice} onChange={(e) => setIndice(e.target.value)}>
        <option value="">Elegí una canción...</option>
        {catalogo.map((c, i) => (
          <option key={`${c.idArtista}-${c.nombre}`} value={i}>
            {c.nombre} — artista {c.idArtista}
          </option>
        ))}
      </select>
      <button onClick={agregar} disabled={indice === ""}>
        Agregar a playlist
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <h2>Canciones</h2>
      {cargando ? (
        <p>Cargando...</p>
      ) : canciones.length === 0 ? (
        <p>Esta playlist no tiene canciones.</p>
      ) : (
        <>
          <CancionList
            canciones={cancionesVisibles}
            onSeleccionar={onSeleccionarCancion}
            onBorrar={quitar}
          />
          <Paginacion
            pagina={pagina}
            totalPaginas={totalPaginas}
            onCambiar={setPagina}
          />
        </>
      )}
    </div>
  );
}

export default PlaylistDetalle;
