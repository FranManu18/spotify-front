import ArtistaCard from "./ArtistaCard";

function ArtistaList({ artistas, onSeleccionar, onBorrar }) {
  if (artistas.length === 0) {
    return <p>No se encontraron artistas.</p>;
  }

  return (
    <ul>
      {artistas.map((a) => (
        <ArtistaCard
          key={a.id}
          artista={a}
          onSeleccionar={onSeleccionar}
          onBorrar={onBorrar}
        />
      ))}
    </ul>
  );
}

export default ArtistaList;