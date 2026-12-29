import { useEffect, useState } from "react";
import {
  buscarPlaylists,
  getPlaylists,
  borrarPlaylist,
} from "../../services/api";
import PlaylistForm from "../Playlist/PlaylistForm";
import PlaylistList from "../Playlist/PlaylistList";
import Paginacion from "../Artista/Paginacion";

const TAMANIO_PAGINA_PLAYLISTS = 3;

function UsuarioDetalle({ usuario, onVolver, onSeleccionarPlaylist }) {
  const [playlists, setPlaylists] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [pagina, setPagina] = useState(0);
  const [busquedaPlaylist, setBusquedaPlaylist] = useState("");
  const [playlistEditando, setPlaylistEditando] = useState(null);
  const [version, setVersion] = useState(0);
  const [creandoPlaylist, setCreandoPlaylist] = useState(false);

  const totalPaginas = Math.max(
    1,
    Math.ceil(playlists.length / TAMANIO_PAGINA_PLAYLISTS)
  );
  const playlistsVisibles = playlists.slice(
    pagina * TAMANIO_PAGINA_PLAYLISTS,
    (pagina + 1) * TAMANIO_PAGINA_PLAYLISTS
  );

  useEffect(() => {
    setPagina(0);
  }, [usuario.id, busquedaPlaylist, version]);

  useEffect(() => {
    setCargando(true);
    const texto = busquedaPlaylist.trim();

    const promesa =
      texto !== ""
        ? buscarPlaylists(texto)
        : getPlaylists();

    promesa
      .then((data) => {
        const lista = (Array.isArray(data) ? data : []).filter(
          (p) => p.idUsuario === usuario.id
        );
        setPlaylists(lista);
        setCargando(false);
        setError("");
      })
      .catch((err) => {
        setPlaylists([]);
        setCargando(false);
        setError(err.message);
      });
  }, [usuario.id, busquedaPlaylist, version]);

  async function borrar(playlist) {
    if (!window.confirm(`¿Borrar ${playlist.nombre}?`)) return;
    try {
      await borrarPlaylist(playlist.id, playlist.idUsuario);
      setError("");
      setVersion((v) => v + 1);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <button onClick={onVolver}>← Volver</button>
      <h1>{usuario.nombre}</h1>
      <p>{usuario.seguidores} seguidores</p>

      <h2>Playlists</h2>
      <button
        onClick={() => {
        setPlaylistEditando(null);
        setCreandoPlaylist(true);
        }}
        >
        + Nueva playlist
        </button>

        {(playlistEditando || creandoPlaylist) && (
            <PlaylistForm
                key={
                    playlistEditando
                    ? `${playlistEditando.idUsuario}-${playlistEditando.id}`
                    : `nueva-${usuario.id}`
                }
                playlistEditando={playlistEditando}
                idUsuarioPorDefecto={usuario.id}
                onGuardado={() => {
                    setPlaylistEditando(null);
                    setCreandoPlaylist(false);
                    setVersion((v) => v + 1);
                }}
                onCancelar={() => {
                    setPlaylistEditando(null);
                    setCreandoPlaylist(false);
                }}
            />
        )}
      <input
        type="text"
        placeholder="Buscar playlist de este usuario..."
        value={busquedaPlaylist}
        onChange={(e) => setBusquedaPlaylist(e.target.value)}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      {cargando ? (
        <p>Cargando...</p>
      ) : playlists.length === 0 ? (
        <p>No se encontraron playlists de este usuario.</p>
      ) : (
        <>
          <PlaylistList
            playlists={playlistsVisibles}
            nombreUsuarioPorId={{ [usuario.id]: usuario.nombre }}
            onSeleccionar={onSeleccionarPlaylist}
            onEditar={setPlaylistEditando}
            onBorrar={borrar}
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

export default UsuarioDetalle;
