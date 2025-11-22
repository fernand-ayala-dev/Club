import { useState, useEffect, useContext, useCallback } from "react";
import { AuthContext } from "../../../contexto/AuthContext";
import UsuarioItem from "./UsuariosItem";
import UsuarioForm from "./UsuarioForm";

/**
 * lista de los usuarios separados por entrenadores y user/jugadores
 */
const UsuariosList = () => {
  const { token } = useContext(AuthContext);
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mensaje, setMensaje] = useState("");

  const [modalVisible, setModalVisible] = useState(false);
  const [usuarioEdit, setUsuarioEdit] = useState(null);
  const [usuarioAEliminar, setUsuarioAEliminar] = useState(null);

  const cargarUsuarios = useCallback(async () => {
    if (!token) {
      setUsuarios([]);
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("http://localhost:3001/api/usuarios", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      setUsuarios(json.data || []);
    } catch (error) {
      console.error("Error al traer usuarios:", error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    cargarUsuarios();
  }, [cargarUsuarios]);

  const eliminarUsuario = async (id) => {
    try {
      const res = await fetch(`http://localhost:3001/api/usuarios/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (!res.ok) {
        setMensaje(data.message || "Error al eliminar");
        setTimeout(() => setMensaje(""), 3000);
        return;
      }

      setUsuarios((prev) => prev.filter((u) => u._id !== id));
      setMensaje("Usuario eliminado con éxito");
      setTimeout(() => setMensaje(""), 3000);
    } catch (error) {
      console.error(error);
      setMensaje("Error del servidor");
      setTimeout(() => setMensaje(""), 3000);
    }

    setUsuarioAEliminar(null);
  };

  const usuariosNormales = usuarios.filter((u) => u.rol === "user");
  const entrenadores = usuarios.filter((u) => u.rol === "entrenador");

  return (
    <>
     
      {mensaje && <p style={{ color: "green" }}>{mensaje}</p>}

      {loading ? (
        <p>Cargando usuarios...</p>
      ) : (
        <>
        
          <button
  className="btn-asignar d-block m-auto mb-5 mt-5 "
  onClick={() => {
    setUsuarioEdit(null);
    setModalVisible(true);
  }}
>
  Crear Usuario
</button>
<h2 className="titulo">Usuarios</h2> 
          {usuariosNormales.length === 0 ? (
            <p>No hay usuarios registrados.</p>
          ) : (
            <div className="container">
              <div className="row">
                {usuariosNormales.map((u) => (
                  <div key={u._id} className="col-12 col-md-6 col-lg-4 mb-3">
                    <UsuarioItem
                      usuario={u}
                      colorRol="user"
                      onEdit={() => {
                        setUsuarioEdit(u);
                        setModalVisible(true);
                      }}
                      onDelete={() => setUsuarioAEliminar(u)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
 <h2>Entrenadores</h2>
          <div className="container">
            <div className="row">
              {entrenadores.map((u) => (
                <div key={u._id} className="col-12 col-md-6 col-lg-4 mb-3">
                  <UsuarioItem
                    usuario={u}
                    colorRol="entrenador"
                    onEdit={() => {
                      setUsuarioEdit(u);
                      setModalVisible(true);
                    }}
                    onDelete={() => setUsuarioAEliminar(u)}
                  />
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {modalVisible && (
        <UsuarioForm
          usuarioEdit={usuarioEdit}
          onFinish={() => {
            cargarUsuarios();
            setModalVisible(false);
          }}
          onClose={() => setModalVisible(false)}
        />
      )}

      {usuarioAEliminar && (
        <div className="modalOverlay">
          <div className="modalContent">
            <p>¿Seguro que querés eliminar a {usuarioAEliminar.nombre}?</p>
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => eliminarUsuario(usuarioAEliminar._id)}>
                Sí, eliminar
              </button>
              <button onClick={() => setUsuarioAEliminar(null)}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UsuariosList;
