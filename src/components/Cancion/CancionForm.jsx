import { useEffect, useState } from "react";
import { crearCancion, actualizarCancion, getArtistas } from "../../services/api";

const VACIO = { idArtista: "", nombre: "", reproducciones: "", duracion: "", portada: "" };

function formDesde(cancion, idArtistaPorDefecto) {
  if (!cancion) {
    return {
      ...VACIO,
      idArtista: idArtistaPorDefecto != null ? String(idArtistaPorDefecto) : "",
    };
  }
  return {
    idArtista: String(cancion.idArtista ?? ""),
    nombre: cancion.nombre ?? "",
    reproducciones: String(cancion.reproducciones ?? ""),
    duracion: cancion.duracion ?? "",
    portada: cancion.portada ?? "",
  };
}

function CancionForm({ cancionEditando, idArtistaPorDefecto, onGuardado, onCancelar }) {
  const [form, setForm] = useState(formDesde(cancionEditando, idArtistaPorDefecto));
  const [artistas, setArtistas] = useState([]);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    getArtistas().then((data) => {
      setArtistas(Array.isArray(data) ? data : (data?.content ?? []));
    });
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.idArtista) {
      setError("Seleccioná un artista.");
      return;
    }
    if (form.nombre.trim() === "") {
      setError("El nombre de la canción es obligatorio.");
      return;
    }

    setEnviando(true);
    setError("");
    try {
      const datos = {
        idArtista: Number(form.idArtista),
        nombre: form.nombre.trim(),
        reproducciones: Number(form.reproducciones) || 0,
        duracion: form.duracion.trim(),
        portada: form.portada.trim(),
      };

      if (cancionEditando) {
        await actualizarCancion(cancionEditando.idArtista, cancionEditando.nombre, datos);
      } else {
        await crearCancion(datos);
        setForm(formDesde(null, idArtistaPorDefecto));
      }
      onGuardado();
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{cancionEditando ? "Editar canción" : "Nueva canción"}</h2>

      <select name="idArtista" value={form.idArtista} onChange={handleChange}>
        <option value="">Seleccionar artista...</option>
        {artistas.map((a) => (
          <option key={a.id} value={String(a.id)}>
            {a.nombre}
          </option>
        ))}
      </select>

      <input 
        name="nombre" 
        placeholder="Nombre" 
        value={form.nombre} 
        onChange={handleChange} 
        />
      <input 
        name="reproducciones" 
        type="number" min="0" 
        placeholder="Reproducciones" 
        value={form.reproducciones} 
        onChange={handleChange} 
        />
      <input
        name="duracion"
        placeholder="Duración (HH:MM:SS)"
        value={form.duracion}
        onChange={handleChange}
        />
      <input 
        name="portada" 
        placeholder="Portada (URL)" 
        value={form.portada} 
        onChange={handleChange} 
        />

      <button type="submit" disabled={enviando}>
        {enviando ? "Guardando..." : cancionEditando ? "Guardar cambios" : "Crear"}
      </button>
      {cancionEditando && (
        <button type="button" onClick={onCancelar}>Cancelar</button>
      )}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default CancionForm;