function Paginacion({ pagina, totalPaginas, onCambiar }) {
  if (totalPaginas <= 1) return null;

  return (
    <div>
      <button onClick={() => onCambiar(pagina - 1)} disabled={pagina === 0}>
        ← Anterior
      </button>
      <span>
        {" "}
        Página {pagina + 1} de {totalPaginas}{" "}
      </span>
      <button
        onClick={() => onCambiar(pagina + 1)}
        disabled={pagina >= totalPaginas - 1}
      >
        Siguiente →
      </button>
    </div>
  );
}

export default Paginacion;