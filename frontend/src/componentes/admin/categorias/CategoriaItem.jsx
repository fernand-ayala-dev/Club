const CategoriaItem = ({ categoria, usuarios }) => {
  const claseCard = "card-user"
    
      
  return (
     <div className={`usuario-card-base ${claseCard}`}>
      <h3>{categoria.nombre }</h3>

      <p>
        <strong>Entrenador:</strong>{" "}
        {categoria.entrenador?.nombre || "Sin entrenador"}
      </p>

      <p>
        <strong>Jugadores:</strong> {usuarios?.length || 0}
      </p>

      {usuarios?.length > 0 && (
  <ul>
    {usuarios.map((u) => (
      <li key={u._id}>
        {u.nombre}
      </li>
    ))}
  </ul>
)}

    </div>
  );
};

export default CategoriaItem;
