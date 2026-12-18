import { useState } from "react";
import { crearArtista, actualizarArtista } from "../../services/api";

const VACIO = { nombre: "", oyentes: "", seguidores: "", verificado: false };

function formDesde(artista) {
  if (!artista) return VACIO;
  return {
    nombre: artista.nombre,
    oyentes: String(artista.oyentes),
    seguidores: String(artista.seguidores),
    verificado: artista.verificado,
  };
}

function ArtistaForm({ artistaEditando, onGuardado, onCancelar }) {
  const [form, setForm] = useState(formDesde(artistaEditando));
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.nombre.trim() === "") {
      setError("El nombre es obligatorio.");
      return;
    }
    setEnviando(true);
    setError("");
    try {
      const datos = {
        nombre: form.nombre.trim(),
        oyentes: Number(form.oyentes) || 0,
        seguidores: Number(form.seguidores) || 0,
        verificado: form.verificado,
        cancionMasEscuchada: artistaEditando
          ? artistaEditando.cancionMasEscuchada
          : null,
      };
      if (artistaEditando) {
        await actualizarArtista(artistaEditando.id, datos);
      } else {
        await crearArtista(datos);
        setForm(VACIO);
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
      <h2>{artistaEditando ? "Editar artista" : "Nuevo artista"}</h2>
      <input
        name="nombre"
        placeholder="Nombre"
        value={form.nombre}
        onChange={handleChange}
      />
      <input
        name="oyentes"
        type="number"
        min="0"
        placeholder="Oyentes"
        value={form.oyentes}
        onChange={handleChange}
      />
      <input
        name="seguidores"
        type="number"
        min="0"
        placeholder="Seguidores"
        value={form.seguidores}
        onChange={handleChange}
      />
      <label>
        <input
          name="verificado"
          type="checkbox"
          checked={form.verificado}
          onChange={handleChange}
        />{" "}
        Verificado
      </label>
      <button type="submit" disabled={enviando}>
        {enviando
          ? "Guardando..."
          : artistaEditando
          ? "Guardar cambios"
          : "Crear"}
      </button>
      {artistaEditando && (
        <button type="button" onClick={onCancelar}>
          Cancelar
        </button>
      )}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default ArtistaForm;