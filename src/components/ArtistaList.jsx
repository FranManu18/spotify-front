import ArtistaCard from "./ArtistaCard";

function ArtistaList({ artistas }) {
  return (
    <ul>
      {artistas.map((a) => (
        <ArtistaCard key={a.id} artista={a} />
      ))}
    </ul>
  );
}

export default ArtistaList;