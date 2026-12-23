function PlaylistCard({ playlist, onSeleccionar, nombreUsuario, onEditar, onBorrar }) {
  return (
    <li>
      <button onClick={() => onSeleccionar?.(playlist)}>{playlist.nombre}</button>{" "}
      · Creada por: {nombreUsuario}{" "}
      {onEditar && <button onClick={() => onEditar(playlist)}>Editar</button>}{" "}
      {onBorrar && <button onClick={() => onBorrar(playlist)}>Borrar</button>}
    </li>
  );
}

export default PlaylistCard