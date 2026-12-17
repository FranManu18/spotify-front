function ArtistaCard({ artista }) {
  return (
    <li>
      {artista.nombre} {artista.verificado && "✔"} · {artista.oyentes} oyentes
    </li>
  );
}

export default ArtistaCard;