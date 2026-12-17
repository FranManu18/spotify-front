function ArtistaCard({ artista, onSeleccionar, onBorrar }) {
  return (
    <li>
      <button onClick={() => onSeleccionar(artista)}>{artista.nombre}</button>{" "}
      {artista.verificado && "✔"} · {artista.oyentes} oyentes{" "}
      <button onClick={() => onBorrar(artista)}>Borrar</button>
    </li>
  );
}

export default ArtistaCard;