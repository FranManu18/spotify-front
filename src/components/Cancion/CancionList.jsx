import CancionCard from "./CancionCard";

function CancionList({ canciones, onSeleccionar, onEditar, onBorrar }) {
  if (canciones.length === 0) {
    return <p>No se encontraron canciones.</p>;
  }

  return (
    <ul>
      {canciones.map((c) => (
        <CancionCard
          key={`${c.idArtista}-${c.nombre ?? c.nombreCancion}`}
          cancion={c}
          onSeleccionar={onSeleccionar}
          onEditar={onEditar}
          onBorrar={onBorrar}
        />
      ))}
    </ul>
  );
}

export default CancionList;