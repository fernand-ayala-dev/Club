// PerfilContainer.js
import { useEffect, useState, useContext, useCallback } from "react";
import { AuthContext } from "../../contexto/AuthContext";

const PerfilContainer = () => {
  const { user, token } = useContext(AuthContext);

  const [perfil, setPerfil] = useState(null);
  const [cuotas, setCuotas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const cargarPerfil = useCallback(async () => {
    if (!user?.id || !token) return;

    setLoading(true);

    try {
      const resp = await fetch(
        `http://localhost:3001/api/usuarios/perfil/${user.id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const json = await resp.json();

      if (!resp.ok || !json.perfil) {
        setError("No se pudo cargar el perfil");
        return;
      }

      setPerfil(json.perfil);
      setCuotas(json.cuotas || []);
      setError("");

    } catch (err) {
      setError(`Error al conectar: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, [user?.id, token]);

  useEffect(() => {
    cargarPerfil();
  }, [cargarPerfil]);


  
  const actualizarPerfil = async (data) => {
    try {
      const resp = await fetch(
        `http://localhost:3001/api/usuarios/${user.id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const json = await resp.json();

      if (!resp.ok) {
        setMensaje(json.msg || "No se pudo actualizar");
        return false; 
      }

      setMensaje(json.msg || "Perfil actualizado correctamente");
      await cargarPerfil(); 
      return true; 

    } catch (err) {
      setMensaje(`Error del servidor: ${err.message}`);
      return false;
    }
  };

  return {
    perfil,
    cuotas,
    setCuotas,
    loading,
    error,
    mensaje,
    actualizarPerfil,
  };
};

export default PerfilContainer;
