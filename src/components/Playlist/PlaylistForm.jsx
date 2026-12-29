import { useEffect, useState } from "react";
import { crearPlaylist, actualizarPlaylist, getUsuarios } from "../../services/api";

const VACIO = { idUsuario: "", nombre: "", publica: true, aleatorio: true, descripcion: "" };

function formDesde(playlist, idUsuarioPorDefecto) {
  if (!playlist) {
    return {
      ...VACIO,
      idUsuario: idUsuarioPorDefecto != null ? String(idUsuarioPorDefecto) : "",
    };
  }
  return {
    idUsuario: String(playlist.idUsuario ?? ""),
    nombre: playlist.nombre ?? "",
    publica: Boolean(playlist.publica),
    aleatorio: Boolean(playlist.aleatorio),
    descripcion: playlist.descripcion ?? "",
  };
  }

function PlaylistForm({ playlistEditando,idUsuarioPorDefecto, onGuardado, onCancelar }) {
  const [form, setForm] = useState(
    formDesde(playlistEditando, idUsuarioPorDefecto)
  );
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  

  useEffect(() => {
    getUsuarios()
      .then((data) => setUsuarios(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message));
  }, []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.idUsuario === "") {
      setError("Seleccioná un usuario.");
      return;
    }
    if (form.nombre.trim() === "") {
      setError("El nombre es obligatorio.");
      return;
    }

    setEnviando(true);
    setError("");
    try {
      const datos = {
        nombre: form.nombre.trim(),
        publica: form.publica,
        aleatorio: form.aleatorio,
        descripcion: form.descripcion.trim(),
      };

      if (playlistEditando) {
        await actualizarPlaylist(playlistEditando.id, playlistEditando.idUsuario, datos);
      } else {
        await crearPlaylist(Number(form.idUsuario), datos);
        setForm(VACIO);
      }
      onGuardado?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{playlistEditando ? "Editar playlist" : "Nueva playlist"}</h2>

      <select
        name="idUsuario"
        value={form.idUsuario}
        onChange={handleChange}
        disabled={Boolean(playlistEditando)}
      >
        <option value="">Seleccionar usuario...</option>
        {usuarios.map((u) => (
          <option key={u.id} value={String(u.id)}>
            {u.nombre}
          </option>
        ))}
      </select>

      <input
        name="nombre"
        placeholder="Nombre"
        value={form.nombre}
        onChange={handleChange}
      />

      <label>
        <input
          name="publica"
          type="checkbox"
          checked={form.publica}
          onChange={handleChange}
        />{" "}
        Pública
      </label>

      <label>
        <input
          name="aleatorio"
          type="checkbox"
          checked={form.aleatorio}
          onChange={handleChange}
        />{" "}
        Aleatoria
      </label>

      <input
        name="descripcion"
        placeholder="Descripción"
        value={form.descripcion}
        onChange={handleChange}
      />

      <button type="submit" disabled={enviando}>
        {enviando ? "Guardando..." : playlistEditando ? "Guardar cambios" : "Crear"}
      </button>
      {onCancelar && (
        <button type="button" onClick={onCancelar}>
        Cancelar
        </button>
      )}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default PlaylistForm;
