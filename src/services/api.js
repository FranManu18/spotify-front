const BASE_URL = "http://localhost:8081";

export async function getArtistas() {
  const res = await fetch(`${BASE_URL}/artista`);
  if (!res.ok) throw new Error("Error al obtener los artistas");
  return res.json();
}