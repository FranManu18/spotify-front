import { useEffect, useState } from "react";
import {
  getArtistasPaginado,
  getPlaylistsPaginado,
  getUsuariosPaginado,
  buscarArtistas,
  borrarArtista,
  borrarUsuario,
  buscarPlaylists,
  getUsuarios,
  borrarPlaylist,
  buscarUsuarios
} from "./services/api";
import ArtistaList from "./components/Artista/ArtistaList";
import ArtistaDetalle from "./components/Artista/ArtistaDetalle";
import ArtistaForm from "./components/Artista/ArtistaForm";
import Paginacion from "./components/Artista/Paginacion";
import CancionDetalle from "./components/Cancion/CancionDetalle";
import PlaylistList from "./components/Playlist/PlaylistList";
import PlaylistDetalle from "./components/Playlist/PlaylistDetalle";
import PlaylistForm from "./components/Playlist/PlaylistForm";
import UsuarioForm from "./components/Usuario/UsuarioForm";
import UsuarioDetalle from "./components/Usuario/UsuarioDetalle";
import UsuarioList from "./components/Usuario/UsuarioList";

const TAMANIO_PAGINA = 3;

function App() {
  const [artistas, setArtistas] = useState([]);
  const [busquedaArtista, setBusquedaArtista] = useState("");
  const [artistaSeleccionado, setArtistaSeleccionado] = useState(null);
  const [cancionSeleccionada, setCancionSeleccionada] = useState(null);
  const [artistaEditando, setArtistaEditando] = useState(null);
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
  const [usuariosLista, setUsuariosLista] = useState([]);
  const [playlistEditando, setPlaylistEditando] = useState(null);
  const [usuarioEditando, setUsuarioEditando] = useState(null);
  const [busquedaUsuario, setBusquedaUsuario] = useState("");
  const [paginaUsuario, setPaginaUsuario] = useState(0);
  const [totalPaginasUsuario, setTotalPaginasUsuario] = useState(1);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);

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
  }, [vista, busquedaPlaylist, paginaPlaylist, version]);

  useEffect(() => {
    if (vista !== "usuarios") return;
    const texto = busquedaUsuario.trim();
    if (texto !== "") {
      buscarUsuarios(texto)
        .then((data) => {
          setUsuariosLista(
            Array.isArray(data) ? data : data?.id != null ? [data] : []
          );
          setTotalPaginasUsuario(1);
          setError("");
        })
        .catch((err) => setError(err.message));
    } else {
      getUsuariosPaginado(paginaUsuario, TAMANIO_PAGINA)
        .then((data) => {
          setUsuariosLista(data.content ?? data);
          setTotalPaginasUsuario(data.totalPages ?? 1);
          setError("");
        })
        .catch((err) => {
          setUsuariosLista([]);
          setError(err.message);
        });
    }
  }, [vista, busquedaUsuario, paginaUsuario, version]);

  useEffect(() => {
    getUsuarios()
      .then(setUsuarios)
      .catch(() => setUsuarios([]));
  }, [version]);

  function recargar() {
    setVersion((v) => v + 1);
  }

  async function handleBorrarArtista(artista) {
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

  async function handleBorrarPlaylist(playlist) {
    if (!window.confirm(`¿Borrar a ${playlist.nombre}?`)) return;
    try {
      await borrarPlaylist(playlist.id, playlist.idUsuario);
      setError("");
      if (playlists.length === 1 && paginaPlaylist > 0) {
        setPaginaPlaylist(paginaPlaylist - 1);
      } else {
        recargar();
      }
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleBorrarUsuario(usuario) {
    if (!window.confirm(`¿Borrar a ${usuario.nombre}?`)) return;
    try {
      await borrarUsuario(usuario.id);
      setError("");
      if (usuariosLista.length === 1 && paginaUsuario > 0) {
        setPaginaUsuario(paginaUsuario - 1);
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

  if (playlistSeleccionado) {
    return (
      <PlaylistDetalle
        playlist={playlistSeleccionado}
        onVolver={() => setPlaylistSeleccionado(null)}
        onSeleccionarCancion={setCancionSeleccionada}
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
  
  if (usuarioSeleccionado) {
    return (
      <UsuarioDetalle
        usuario={usuarioSeleccionado}
        onVolver={() => setUsuarioSeleccionado(null)}
        onSeleccionarPlaylist={setPlaylistSeleccionado}
      />
    );
  }


  const navegacion = (
  <nav>
    <button
      className={vista === "artistas" ? "activo" : ""}
      onClick={() => {
        setVista("artistas");
        setPagina(0);
      }}
    >
      Artistas
    </button>
    <button
      className={vista === "playlists" ? "activo" : ""}
      onClick={() => {
        setVista("playlists");
        setPaginaPlaylist(0);
      }}
    >
      Playlists
    </button>
    <button
      className={vista === "usuarios" ? "activo" : ""}
      onClick={() => {
        setVista("usuarios");
        setPaginaUsuario(0);
      }}
    >
      Usuarios
    </button>
  </nav>
  );

  if(vista=="artistas"){
  return (
    <div>
      {navegacion}
      <h1>Artistas</h1>
      <ArtistaForm
        key={artistaEditando ? artistaEditando.id : "nuevo"}
        artistaEditando={artistaEditando}
        onGuardado={() => {
          setArtistaEditando(null);
          recargar();
        }}
        onCancelar={() => setArtistaEditando(null)}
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
        onEditar={setArtistaEditando}
        onBorrar={handleBorrarArtista}
      />
      <Paginacion
        pagina={pagina}
        totalPaginas={totalPaginas}
        onCambiar={setPagina}
      />
    </div>
  );
  }

  if(vista=="usuarios"){
  return (
    <div>
      {navegacion}
      <h1>Usuarios</h1>
      <UsuarioForm
        key={usuarioEditando ? usuarioEditando.id : "nuevo"}
        usuarioEditando={usuarioEditando}
        onGuardado={() => {
          setUsuarioEditando(null);
          recargar();
        }}
        onCancelar={() => setUsuarioEditando(null)}
      />
      <input
        type="text"
        placeholder="Buscar usuario..."
        value={busquedaUsuario}
        onChange={(e) => {
          setBusquedaUsuario(e.target.value);
          setPaginaUsuario(0);
        }}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <UsuarioList
        usuarios={usuariosLista}
        onSeleccionar={setUsuarioSeleccionado}
        onEditar={setUsuarioEditando}
        onBorrar={handleBorrarUsuario}
      />
      <Paginacion
        pagina={paginaUsuario}
        totalPaginas={totalPaginasUsuario}
        onCambiar={setPaginaUsuario}
      />
    </div>
  );
  }

  return (
    <div>
      {navegacion}
      <h1>Playlists</h1>
      <PlaylistForm
        key={playlistEditando ? `${playlistEditando.idUsuario}-${playlistEditando.id}` : "nuevo"}
        playlistEditando={playlistEditando}
        onGuardado={() => {
          setPlaylistEditando(null);
          recargar();
        }}
        onCancelar={() => setPlaylistEditando(null)}
      />
      <input
        type="text"
        placeholder="Buscar playlist..."
        value={busquedaPlaylist}
        onChange={(e) => {
          setBusquedaPlaylist(e.target.value);
          setPaginaPlaylist(0);
        }}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <PlaylistList
        playlists={playlists}
        nombreUsuarioPorId={Object.fromEntries(usuarios.map((u) => [u.id, u.nombre]))}
        onSeleccionar={setPlaylistSeleccionado}
        onEditar={setPlaylistEditando}
        onBorrar={handleBorrarPlaylist}
      />
      <Paginacion
        pagina={paginaPlaylist}
        totalPaginas={totalPaginasPlaylist}
        onCambiar={setPaginaPlaylist}
      />
    </div>
  );
}

export default App;