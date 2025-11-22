import { useState } from "react";
import CuotasUsuario from "../cuotas/CuotasUsuario";

/**
 * ver usuario por id con sus datos completos, categoria cuotas
 */
const UsuarioItem = ({ usuario, colorRol, onEdit, onDelete }) => {
  const [verDetalle, setVerDetalle] = useState(false);

  const claseCard =
    colorRol === "user"
      ? "card-user"
      : colorRol === "entrenador"
      ? "card-entrenador"
      : "";

  return (
    <div className={`usuario-card-base ${claseCard}`}>
      <h3>{usuario.nombre}</h3>
      <p>
        <strong>DNI:</strong> {usuario.dni}
      </p>
      <p>
        <strong> {usuario.categoriaId?.nombre || "Entrenador"}</strong>
      </p>
      <p>
        <strong>Email:</strong> {usuario.email}
      </p>
      <p>
        <strong>Rol:</strong> {usuario.rol}
      </p>
      <p>
        <strong>Teléfono:</strong> {usuario.celular || "No registrado"}
      </p>
      <p>
        <strong>Dirección:</strong> {usuario.direccion || "No registrada"}
      </p>

      <div className="usuario-card">
        <div className="acciones">
          {usuario.rol === "user" && (
            <button onClick={() => setVerDetalle(!verDetalle)}>
              <i className="fas fa-eye" style={{ marginRight: "6px" }}></i>
              {verDetalle ? "Ocultar detalles" : "Ver"}
            </button>
          )}

          <button onClick={onEdit}>
            <i className="fas fa-edit" style={{ marginRight: "6px" }}></i>
            Editar
          </button>

          <button onClick={onDelete}>
            <i className="fas fa-trash" style={{ marginRight: "6px" }}></i>
            Eliminar
          </button>
        </div>

        {verDetalle && (
          <div className="detalle-usuario">
            <CuotasUsuario usuarioId={usuario._id} rol="user" />
          </div>
        )}
      </div>
    </div>
  );
};

export default UsuarioItem;
