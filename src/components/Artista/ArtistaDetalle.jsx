import { useEffect, useState } from "react";
import { getCancionesDeArtista, borrarCancion, buscarCancion } from "../../services/api";
import CancionForm from "../Cancion/CancionForm";
import CancionList from "../Cancion/CancionList";
import Paginacion from "../Artista/Paginacion";

const TAMANIO_PAGINA_CANCIONES = 3;

function ArtistaDetalle({ artista, onVolver, onSeleccionarCancion }) {
  const [canciones, setCanciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [editando, setEditando] = useState(null);
  const [version, setVersion] = useState(0);
  const [error, setError] = useState("");
  const [pagina, setPagina] = useState(0);
  const [busquedaCancion, setBusquedaCancion] = useState("");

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
  }, [artista.id, busquedaCancion, version]);

  useEffect(() => {
    setCargando(true);
    const texto = busquedaCancion.trim();

    const promesa =
      texto !== ""
        ? buscarCancion(texto).then((data) =>
            (Array.isArray(data) ? data : []).filter(
              (c) => c.idArtista === artista.id
            )
          )
        : getCancionesDeArtista(artista.id);

    promesa
      .then((data) => {
        setCanciones(Array.isArray(data) ? data : (data?.content ?? []));
        setCargando(false);
        setError("");
      })
      .catch((err) => {
        setCanciones([]);
        setCargando(false);
        setError(err.message);
      });
  }, [artista.id, busquedaCancion, version]);

  async function borrar(cancion) {
    if (!window.confirm(`¿Borrar a ${cancion.nombre}?`)) return;
    try {
      await borrarCancion(cancion.idArtista, cancion.nombre);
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
        {artista.nombre} {artista.verificado && "✔"}
      </h1>
      <p>
        {artista.oyentes} oyentes · {artista.seguidores} seguidores
      </p>
      <p>Canción más escuchada: {artista.cancionMasEscuchada ?? "—"}</p>

      <h2>Canciones</h2>
      <CancionForm
        key={editando ? `${editando.idArtista}-${editando.nombre}` : "nuevo"}
        cancionEditando={editando}
        idArtistaPorDefecto={artista.id}
        onGuardado={() => {
          setEditando(null);
          recargar();
        }}
        onCancelar={() => setEditando(null)}
      />
      <input
        type="text"
        placeholder="Buscar canción de este artista..."
        value={busquedaCancion}
        onChange={(e) => setBusquedaCancion(e.target.value)}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      {cargando ? (
        <p>Cargando...</p>
      ) : canciones.length === 0 ? (
        <p>No se encontraron canciones para este artista.</p>
      ) : (
        <>
          <CancionList
            canciones={cancionesVisibles}
            onSeleccionar={onSeleccionarCancion}
            onEditar={setEditando}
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

export default ArtistaDetalle;
