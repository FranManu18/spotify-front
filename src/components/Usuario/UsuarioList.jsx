import UsuarioCard from "./UsuarioCard";

function UsuarioList({ usuarios, onSeleccionar, onEditar, onBorrar }) {
  if (usuarios.length === 0) {
    return <p>No se encontraron usuarios.</p>;
  }

  return (
    <ul>
      {usuarios.map((u) => (
        <UsuarioCard
          key={u.id}
          usuario={u}
          onSeleccionar={onSeleccionar}
          onEditar={onEditar}
          onBorrar={onBorrar}
        />
      ))}
    </ul>
  );
}

export default UsuarioList;