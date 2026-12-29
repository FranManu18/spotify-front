import { useState } from "react";
import { crearUsuario,actualizarUsuario } from "../../services/api";

const VACIO = { id: "", nombre: "", seguidores: ""};

function formDesde(usuario) {
  if (!usuario) return VACIO;
  return {
    id: usuario.id,
    nombre: usuario.nombre,
    seguidores: String(usuario.seguidores)
  };
}

function UsuarioForm({ usuarioEditando, onGuardado, onCancelar }) {
  const [form, setForm] = useState(formDesde(usuarioEditando));
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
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
        seguidores: Number(form.seguidores) || 0,
      };
      if (usuarioEditando) {
        await actualizarUsuario(usuarioEditando.id, datos);
      } else {
        await crearUsuario(datos);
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
      <h2>{usuarioEditando ? "Editar usuario" : "Nuevo usuario"}</h2>
      <input
        name="nombre"
        placeholder="Nombre"
        value={form.nombre}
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
      <button type="submit" disabled={enviando}>
        {enviando
          ? "Guardando..."
          : usuarioEditando
          ? "Guardar cambios"
          : "Crear"}
      </button>
      {usuarioEditando && (
        <button type="button" onClick={onCancelar}>
          Cancelar
        </button>
      )}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default UsuarioForm;