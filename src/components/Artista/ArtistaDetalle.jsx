import { useEffect, useState } from "react";
import { getCancionesDeArtista, borrarCancion } from "../../services/api";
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
  }, [artista.id, version]);

  useEffect(() => {
    setCargando(true);
    getCancionesDeArtista(artista.id)
      .then((data) => {
        setCanciones(Array.isArray(data) ? data : (data?.content ?? []));
        setCargando(false);
      })
      .catch(() => {
        setCanciones([]);
        setCargando(false);
      });
  }, [artista.id, version]);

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
      {error && <p style={{ color: "red" }}>{error}</p>}
      {cargando ? (
        <p>Cargando...</p>
      ) : canciones.length === 0 ? (
        <p>Este artista no tiene canciones.</p>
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
