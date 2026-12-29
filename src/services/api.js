const BASE_URL = "http://localhost:8081";

export async function getArtistas() {
  const res = await fetch(`${BASE_URL}/artista`);
  if (!res.ok) throw new Error("Error al obtener los artistas");
  return res.json();
}

export async function buscarArtistas(nombre) {
  const res = await fetch(
    `${BASE_URL}/artista/buscar?nombre=${encodeURIComponent(nombre)}`
  );
  if (res.status === 404) return [];
  if (!res.ok) throw new Error("Error al buscar artistas");
  return res.json();
}

export async function getCancionesDeArtista(idArtista) {
  const res = await fetch(`${BASE_URL}/cancion`);
  if (!res.ok) throw new Error("Error al obtener las canciones");
  const canciones = await res.json();
  return canciones.filter((c) => c.idArtista === idArtista);
}

export async function getCancionPorClave(idArtista, nombre) {
  const res = await fetch(
    `${BASE_URL}/cancion/${idArtista}/${encodeURIComponent(nombre)}`
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Error al obtener la canción");
  return res.json();
}

async function lanzarError(res, mensaje) {
  let detalle = "";
  try {
    const data = await res.json();
    detalle = data.message || data.error || "";
  } catch {
    // la respuesta no traía JSON
  }
  throw new Error(`${mensaje} (${res.status})${detalle ? ": " + detalle : ""}`);
}

export async function crearArtista(artista) {
  const res = await fetch(`${BASE_URL}/artista`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(artista),
  });
  if (!res.ok) await lanzarError(res, "No se pudo crear el artista");
}

export async function borrarArtista(id) {
  const res = await fetch(`${BASE_URL}/artista/${id}`, { method: "DELETE" });
  if (!res.ok) await lanzarError(res, "No se pudo borrar el artista");
}

export async function getArtistasPaginado(pagina, tamanio) {
  const res = await fetch(
    `${BASE_URL}/artista/paginado?page=${pagina}&size=${tamanio}`
  );
  if (!res.ok) throw new Error("Error al obtener los artistas");
  return res.json();
}

export async function actualizarArtista(id, artista) {
  const res = await fetch(`${BASE_URL}/artista/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(artista),
  });
  if (!res.ok) await lanzarError(res, "No se pudo actualizar el artista");
}

export async function getCancion(id) {
  const res = await fetch(`${BASE_URL}/cancion/${id}`);
  if (!res.ok) throw new Error("Error al obtener la canción");
  return res.json();
}

export async function getCanciones() {
  const res = await fetch(`${BASE_URL}/cancion`);
  if (!res.ok) throw new Error("Error al obtener las canciones");
  return res.json();
}

export async function crearCancion(cancion) {
  const res = await fetch(`${BASE_URL}/cancion`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cancion),
  });
  if (!res.ok) await lanzarError(res, "No se pudo crear la cancion");
}

export async function actualizarCancion(idArtista, nombre, cancion) {
  const res = await fetch(
    `${BASE_URL}/cancion/${idArtista}/${encodeURIComponent(nombre)}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cancion),
    }
  );
  if (!res.ok) await lanzarError(res, "No se pudo actualizar la cancion");
}

export async function buscarCancion(nombre) {
  const res = await fetch(
    `${BASE_URL}/cancion/${encodeURIComponent(nombre)}`
  );
  if (res.status === 404) return [];
  if (!res.ok) throw new Error("Error al buscar la cancion");
  return res.json();
}

export async function borrarCancion(idArtista, nombre) {
  const res = await fetch(
    `${BASE_URL}/cancion/${idArtista}/${encodeURIComponent(nombre)}`,
    { method: "DELETE" }
  );
  if (!res.ok) await lanzarError(res, "No se pudo borrar la cancion");
}

export async function getCancionesPaginado(pagina, tamanio) {
  const res = await fetch(
    `${BASE_URL}/cancion/paginado?page=${pagina}&size=${tamanio}`
  );
  if (!res.ok) throw new Error("Error al obtener las canciones");
  return res.json();
}

export async function getPlaylists() {
  const res = await fetch(`${BASE_URL}/lista`);
  if (!res.ok) throw new Error("Error al obtener las playlists");
  return res.json();
}

export async function buscarPlaylists(nombre) {
  const res = await fetch(
    `${BASE_URL}/lista/buscar?nombre=${encodeURIComponent(nombre)}`
  );
  if (res.status === 404) return [];
  if (!res.ok) throw new Error("Error al buscar playlists");
  return res.json();
}

export async function getPlaylistsPaginado(pagina, tamanio) {
  const res = await fetch(
    `${BASE_URL}/lista/paginado?page=${pagina}&size=${tamanio}`
  );
  if (!res.ok) throw new Error("Error al obtener las playlists");
  return res.json();
}

export async function getCancionesDePlaylist(idLista,idUsuario) {
  const res = await fetch(`${BASE_URL}/listaCancion/lista/${idLista}/${idUsuario}`);
  if (!res.ok) throw new Error("Error al obtener las canciones");
  const canciones = await res.json();
  return canciones
    .filter((c) => c.idLista === idLista && c.idUsuario === idUsuario)
    .map((c) => ({ ...c, nombre: c.nombre ?? c.nombreCancion }));
}

export async function quitarCancionDePlaylist(idArtista, nombreCancion,idLista,idUsuario) {
  const res = await fetch(
    `${BASE_URL}/listaCancion/${idLista}/${idUsuario}/${encodeURIComponent(nombreCancion)}/${idArtista}`,
    { method: "DELETE" }
  );
  if (!res.ok) await lanzarError(res, "No se pudo borrar la cancion de la playlist");
}

export async function agregarCancionAPlaylist(idLista, idUsuario, nombreCancion, idArtista) {
  const res = await fetch(
    `${BASE_URL}/listaCancion/${idLista}/${idUsuario}/${encodeURIComponent(nombreCancion)}/${idArtista}`,
    { method: "POST" }
  );
  if (!res.ok) await lanzarError(res, "No se pudo agregar la canción a la playlist");
}

export async function crearPlaylist(idUsuario, playlist) {
  const res = await fetch(`${BASE_URL}/lista/${idUsuario}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(playlist),
  });
  if (!res.ok) await lanzarError(res, "No se pudo crear la playlist");
}

export async function actualizarPlaylist(id, idUsuario, playlist) {
  const res = await fetch(`${BASE_URL}/lista/${id}/${idUsuario}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(playlist),
  });
  if (!res.ok) await lanzarError(res, "No se pudo actualizar la playlist");
}

export async function borrarPlaylist(id, idUsuario) {
  const res = await fetch(`${BASE_URL}/lista/${id}/${idUsuario}`, { method: "DELETE" });
  if (!res.ok) await lanzarError(res, "No se pudo borrar la playlist");
}

export async function getUsuarios() {
  const res = await fetch(`${BASE_URL}/usuario`);
  if (!res.ok) throw new Error("Error al obtener los usuarios");
  return res.json();
}

export async function getFeatsDeCancion(idArtista, nombreCancion) {
  const res = await fetch(
    `${BASE_URL}/featCancion/cancion/${idArtista}/${encodeURIComponent(nombreCancion)}`
  );
  if (!res.ok) throw new Error("Error al obtener los feats de la canción");
  return res.json();
}

export async function getCancionesConFeat(idFeat) {
  const res = await fetch(`${BASE_URL}/featCancion/feat/${idFeat}`);
  if (!res.ok) throw new Error("Error al obtener las canciones con feat");
  return res.json();
}

export async function agregarFeat(idArtista, nombreCancion, idFeat) {
  const res = await fetch(
    `${BASE_URL}/featCancion/${idArtista}/${encodeURIComponent(nombreCancion)}/${idFeat}`,
    { method: "POST" }
  );
  if (!res.ok) await lanzarError(res, "No se pudo agregar el feat");
}

export async function quitarFeat(idArtista, nombreCancion, idFeat) {
  const res = await fetch(
    `${BASE_URL}/featCancion/${idArtista}/${encodeURIComponent(nombreCancion)}/${idFeat}`,
    { method: "DELETE" }
  );
  if (!res.ok) await lanzarError(res, "No se pudo quitar el feat");
}

export async function getUsuariosPaginado(pagina, tamanio) {
  const res = await fetch(
    `${BASE_URL}/usuario/paginado?page=${pagina}&size=${tamanio}`
  );
  if (!res.ok) throw new Error("Error al obtener los usuarios");
  return res.json();
}

export async function buscarUsuarios(nombre) {
  const res = await fetch(`${BASE_URL}/usuario/buscar?nombre=${encodeURIComponent(nombre)}`);
  if (res.status === 404) return [];
  if (!res.ok) throw new Error("Error al buscar usuarios");
  return res.json();
}

export async function crearUsuario(usuario) {
  const res = await fetch(`${BASE_URL}/usuario`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(usuario),
  });
  if (!res.ok) await lanzarError(res, "No se pudo crear el usuario");
}

export async function actualizarUsuario(id, usuario) {
  const res = await fetch(`${BASE_URL}/usuario/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(usuario),
  });
  if (!res.ok) await lanzarError(res, "No se pudo actualizar el usuario");
}

export async function borrarUsuario(id) {
  const res = await fetch(`${BASE_URL}/usuario/${id}`, { method: "DELETE" });
  if (!res.ok) await lanzarError(res, "No se pudo borrar el usuario");
}