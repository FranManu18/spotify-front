import PlaylistCard from "./PlaylistCard"

function PlaylistList({ playlists, nombreUsuarioPorId = {}, onSeleccionar, onEditar, onBorrar }) {
  if (playlists.length === 0) {
    return <p>No se encontraron playlists.</p>;
  }

  return (
    <ul>
      {playlists.map((p) => (
        <PlaylistCard
          key={`${p.idUsuario}-${p.id}`}
          playlist={p}
          onSeleccionar={onSeleccionar}
          nombreUsuario={nombreUsuarioPorId[p.idUsuario] ?? `Usuario ${p.idUsuario}`}
          onEditar={onEditar}
          onBorrar={onBorrar}
        />
      ))}
    </ul>
  );
}

export default PlaylistList;