import { useEffect, useState } from "react";
import {
  getArtistasPaginado,
  getPlaylistsPaginado,
  buscarArtistas,
  borrarArtista,
  buscarPlaylists,
  getUsuarios
} from "./services/api";
import ArtistaList from "./components/Artista/ArtistaList";
import ArtistaDetalle from "./components/Artista/ArtistaDetalle";
import ArtistaForm from "./components/Artista/ArtistaForm";
import Paginacion from "./components/Artista/Paginacion";
import CancionDetalle from "./components/Cancion/CancionDetalle";
import PlaylistList from "./components/Playlist/PlaylistList";
import PlaylistDetalle from "./components/Playlist/PlaylistDetalle";

const TAMANIO_PAGINA = 3;

function App() {
  const [artistas, setArtistas] = useState([]);
  const [busquedaArtista, setBusquedaArtista] = useState("");
  const [artistaSeleccionado, setArtistaSeleccionado] = useState(null);
  const [cancionSeleccionada, setCancionSeleccionada] = useState(null);
  const [editando, setEditando] = useState(null);
  const [pagina, setPagina] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [version, setVersion] = useState(0);
  const [error, setError] = useState("");
  const [vista, setVista] = useState("artistas");
  const [playlists, setPlaylists] = useState([]);
  const [busquedaPlaylist, setBusquedaPlaylist] = useState("");
  const [paginaPlaylist, setPaginaPlaylist] = useState(0);
  const [totalPaginasPlaylist, setTotalPaginasPlaylist] = useState(1);
  const [playlistSeleccionado, setPlaylistSeleccionado] = useState(null);
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const texto = busquedaArtista.trim();
    if (texto !== "") {
      buscarArtistas(texto).then(setArtistas);
      setTotalPaginas(1);
    } else {
      getArtistasPaginado(pagina, TAMANIO_PAGINA).then((data) => {
        setArtistas(data.content ?? data);
        setTotalPaginas(data.totalPages ?? 1);
      });
    }
  }, [busquedaArtista, pagina, version]);

  useEffect(() => {
    if (vista !== "playlists") return;

     const texto = busquedaPlaylist.trim();

  if (texto !== "") {
    buscarPlaylists(texto)
      .then((data) => {
        setPlaylists(Array.isArray(data) ? data : []);
        setTotalPaginasPlaylist(1);
        setError("");
      })
      .catch((err) => setError(err.message));
  } else {
    getPlaylistsPaginado(paginaPlaylist, TAMANIO_PAGINA)
      .then((data) => {
        setPlaylists(data.content ?? data);
        setTotalPaginasPlaylist(data.totalPages ?? 1);
        setError("");
      })
      .catch((err) => setError(err.message));
  }
  }, [vista, busquedaPlaylist, paginaPlaylist]);

  useEffect(() => {
    getUsuarios()
      .then(setUsuarios)
      .catch(() => setUsuarios([]));
  }, []);

  if (playlistSeleccionado) {
    return (
      <PlaylistDetalle
        playlist={playlistSeleccionado}
        onVolver={() => setPlaylistSeleccionado(null)}
        onSeleccionarCancion={setCancionSeleccionada}
      />
    );
  }

  function recargar() {
    setVersion((v) => v + 1);
  }

  async function borrar(artista) {
    if (!window.confirm(`¿Borrar a ${artista.nombre}?`)) return;
    try {
      await borrarArtista(artista.id);
      setError("");
      if (artistas.length === 1 && pagina > 0) {
        setPagina(pagina - 1);
      } else {
        recargar();
      }
    } catch (err) {
      setError(err.message);
    }
  }

  if (cancionSeleccionada) {
  return (
    <CancionDetalle
      cancion={cancionSeleccionada}
      onVolver={() => setCancionSeleccionada(null)}
    />
  );
  }

  if (artistaSeleccionado) {
  return (
    <ArtistaDetalle
      artista={artistaSeleccionado}
      onVolver={() => setArtistaSeleccionado(null)}
      onSeleccionarCancion={setCancionSeleccionada}
    />
  );
  }


  const navegacion = (
  <nav>
    <button
      className={vista === "artistas" ? "activo" : ""}
      onClick={() => setVista("artistas")}
    >
      Artistas
    </button>
    <button
      className={vista === "playlists" ? "activo" : ""}
      onClick={() => setVista("playlists")}
    >
      Playlists
    </button>
  </nav>
  );

  if(vista=="artistas"){
  return (
    <div>
      {navegacion}
      <h1>Artistas</h1>
      <ArtistaForm
        key={editando ? editando.id : "nuevo"}
        artistaEditando={editando}
        onGuardado={() => {
          setEditando(null);
          recargar();
        }}
        onCancelar={() => setEditando(null)}
      />
      <input
        type="text"
        placeholder="Buscar artista..."
        value={busquedaArtista}
        onChange={(e) => {
          setBusquedaArtista(e.target.value);
          setPagina(0);
        }}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ArtistaList
        artistas={artistas}
        onSeleccionar={setArtistaSeleccionado}
        onEditar={setEditando}
        onBorrar={borrar}
      />
      <Paginacion
        pagina={pagina}
        totalPaginas={totalPaginas}
        onCambiar={setPagina}
      />
    </div>
  );
  }

  return (
    <div>
      {navegacion}
      <h1>Playlists</h1>
      <input
        type="text"
        placeholder="Buscar playlist..."
        value={busquedaPlaylist}
        onChange={(e) => {
          setBusquedaPlaylist(e.target.value);
          setPaginaPlaylist(0);
        }}
      />
      <PlaylistList
        playlists={playlists}
        nombreUsuarioPorId={Object.fromEntries(usuarios.map((u) => [u.id, u.nombre]))}
        onSeleccionar={setPlaylistSeleccionado}
      />
    </div>
  );
}

export default App;