function ArtistaCard({ artista, onSeleccionar, onEditar, onBorrar }) {
  return (
    <li>
      <button onClick={() => onSeleccionar(artista)}>{artista.nombre}</button>{" "}
      {artista.verificado && "✔"} · {artista.oyentes} oyentes{" "}
      <button onClick={() => onEditar(artista)}>Editar</button>{" "}
      <button onClick={() => onBorrar(artista)}>Borrar</button>
    </li>
  );
}

export default ArtistaCard;