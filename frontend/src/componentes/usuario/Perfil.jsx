import { useState, useContext } from "react";
import { AuthContext } from "../../contexto/AuthContext";
import PerfilContainer from "./PerfilContainer";
import PerfilFormulario from "./PerfilFormulario";
import CuotasUsuario from "../admin/cuotas/CuotasUsuario";

const Perfil = () => {
  const { user } = useContext(AuthContext);
  
  const {
    perfil,
    cuotas,
    setCuotas,
    loading,
    error,
    mensaje,
    actualizarPerfil,
  } = PerfilContainer();

  const [mostrarModal, setMostrarModal] = useState(false);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!perfil) return <p>No se encontró el perfil.</p>;

  return (
    <div className="perfil-usuario">
      <h2>Mi Perfil</h2>

      <div className="perfil-info">
        <p><strong>Nombre:</strong> {perfil.nombre}</p>
        <p><strong>Email:</strong> {perfil.email}</p>
        <p><strong>Dirección:</strong> {perfil.direccion}</p>
        <p><strong>Nacimiento:</strong> {perfil.fechaNac?.slice(0, 10)}</p>
        <p><strong>Celular:</strong> {perfil.celular}</p>

        <button onClick={() => setMostrarModal(true)}>Editar perfil</button>
      </div>

      <CuotasUsuario usuarioId={user.id} cuotas={cuotas} setCuotas={setCuotas} />

    
      {mostrarModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header">
                
                <button className="btn-close" onClick={() => setMostrarModal(false)}></button>
              </div>

              <div className="modal-body">
                <PerfilFormulario
                  perfil={perfil}
                  mensaje={mensaje}
                  error={error}
                  actualizarPerfil={async (data) => {
                    const ok = await actualizarPerfil(data);
                    if (ok) setMostrarModal(false);
                  }}
                />
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Perfil;
