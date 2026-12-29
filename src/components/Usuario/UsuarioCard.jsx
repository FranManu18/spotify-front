function UsuarioCard({ usuario, onSeleccionar, onEditar, onBorrar }) {
  return (
    <li>
      <button onClick={() => onSeleccionar?.(usuario)}>{usuario.nombre}</button>{" "}
      {usuario.seguidores} seguidores{" "}
      {onEditar && <button onClick={() => onEditar(usuario)}>Editar</button>}{" "}
      {onBorrar && <button onClick={() => onBorrar(usuario)}>Borrar</button>}
    </li>
  );
}

export default UsuarioCard;