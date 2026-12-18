import { useEffect, useState } from "react";
import {
  getArtistasPaginado,
  buscarArtistas,
  borrarArtista,
} from "./services/api";
import ArtistaList from "./components/Artista/ArtistaList";
import ArtistaDetalle from "./components/Artista/ArtistaDetalle";
import ArtistaForm from "./components/Artista/ArtistaForm";
import Paginacion from "./components/Artista/Paginacion";
import CancionDetalle from "./components/Cancion/CancionDetalle";

const TAMANIO_PAGINA = 3;

function App() {
  const [artistas, setArtistas] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [seleccionado, setSeleccionado] = useState(null);
  const [cancionSeleccionada, setCancionSeleccionada] = useState(null);
  const [editando, setEditando] = useState(null);
  const [pagina, setPagina] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [version, setVersion] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    const texto = busqueda.trim();
    if (texto !== "") {
      buscarArtistas(texto).then(setArtistas);
      setTotalPaginas(1);
    } else {
      getArtistasPaginado(pagina, TAMANIO_PAGINA).then((data) => {
        setArtistas(data.content ?? data);
        setTotalPaginas(data.totalPages ?? 1);
      });
    }
  }, [busqueda, pagina, version]);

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

  if (seleccionado) {
  return (
    <ArtistaDetalle
      artista={seleccionado}
      onVolver={() => setSeleccionado(null)}
      onSeleccionarCancion={setCancionSeleccionada}
    />
  );
  }

  return (
    <div>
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
        value={busqueda}
        onChange={(e) => {
          setBusqueda(e.target.value);
          setPagina(0);
        }}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ArtistaList
        artistas={artistas}
        onSeleccionar={setSeleccionado}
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

export default App;