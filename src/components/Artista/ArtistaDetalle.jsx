import { useEffect, useState } from "react";
import { getCancionesDeArtista,borrarCancion } from "../../services/api";
import CancionCard from "../Cancion/CancionCard";
import CancionForm from "../Cancion/CancionForm";


function ArtistaDetalle({ artista, onVolver, onSeleccionarCancion }) {
  const [canciones, setCanciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [editando, setEditando] = useState(null);
  const [version, setVersion] = useState(0);
  const [error, setError] = useState("");
  
  function recargar() { setVersion((v) => v + 1); }

  useEffect(() => {
    setCargando(true);
    getCancionesDeArtista(artista.id)
      .then((data) => { setCanciones(Array.isArray(data) ? data : (data?.content ?? [])); setCargando(false); })
      .catch(() => { setCanciones([]); setCargando(false); });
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
        <ul>
          {canciones.map((c) => (
            <CancionCard
              key={c.id ?? c.nombre}
              cancion={c}
              onSeleccionar={onSeleccionarCancion}
              onEditar={setEditando}
              onBorrar={borrar}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default ArtistaDetalle;