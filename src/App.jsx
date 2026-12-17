import { useEffect, useState } from "react";
import { getArtistas, buscarArtistas, borrarArtista } from "./services/api";
import ArtistaList from "./components/ArtistaList";
import ArtistaDetalle from "./components/ArtistaDetalle";
import ArtistaForm from "./components/ArtistaForm";

function App() {
  const [artistas, setArtistas] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [seleccionado, setSeleccionado] = useState(null);
  const [version, setVersion] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    const texto = busqueda.trim();
    const cargar = texto === "" ? getArtistas() : buscarArtistas(texto);
    cargar.then(setArtistas);
  }, [busqueda, version]);

  function recargar() {
    setVersion((v) => v + 1);
  }

  async function borrar(artista) {
    if (!window.confirm(`¿Borrar a ${artista.nombre}?`)) return;
    try {
      await borrarArtista(artista.id);
      setError("");
      recargar();
    } catch (err) {
      setError(err.message);
    }
  }

  if (seleccionado) {
    return (
      <ArtistaDetalle
        artista={seleccionado}
        onVolver={() => setSeleccionado(null)}
      />
    );
  }

  return (
    <div>
      <h1>Artistas</h1>
      <ArtistaForm onCreado={recargar} />
      <input
        type="text"
        placeholder="Buscar artista..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ArtistaList
        artistas={artistas}
        onSeleccionar={setSeleccionado}
        onBorrar={borrar}
      />
    </div>
  );
}

export default App;