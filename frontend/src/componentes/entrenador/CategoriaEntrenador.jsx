const CategoriaEntrenador = ({ nombre, entrenador, usuarios }) => {
  return (
    <div className="categoria-card">
      <h3>{nombre} — Listado de jugadores</h3>

      <p>
        <strong>Entrenador:</strong>{" "}
        {entrenador?.nombre || "Sin entrenador"}
      </p>

      <p>
        <strong>Jugadores:</strong> {usuarios?.length || 0}
      </p>

      {usuarios?.length > 0 && (
        <ul className="list-group">
          {usuarios.map((u) => (
            <li key={u._id} className="list-group-item d-flex justify-content-between">
              <span>{u.nombre}</span>
              <small className="text-muted">{u.dni}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CategoriaEntrenador;
