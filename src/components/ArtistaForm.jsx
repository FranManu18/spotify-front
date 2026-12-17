import { useState } from "react";
import { crearArtista } from "../services/api";

const VACIO = { nombre: "", oyentes: "", seguidores: "", verificado: false };

function ArtistaForm({ onCreado }) {
  const [form, setForm] = useState(VACIO);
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
      await crearArtista({
        nombre: form.nombre.trim(),
        oyentes: Number(form.oyentes) || 0,
        seguidores: Number(form.seguidores) || 0,
        verificado: form.verificado,
        cancionMasEscuchada: null,
      });
      setForm(VACIO);
      onCreado();
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Nuevo artista</h2>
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
        {enviando ? "Guardando..." : "Crear"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default ArtistaForm;