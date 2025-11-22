import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../contexto/AuthContext";
import AsistenciasContainer from "../../componentes/entrenador/AsistenciasContainer";
import AsistenciaItem from "../../componentes/entrenador/AsistenciaItem";
import "./PerfilEntrenador.css";

const PerfilEntrenador = () => {
  const { user, token } = useContext(AuthContext);

  const [categorias, setCategorias] = useState([]);
  const [asistencias, setAsistencias] = useState([]);
  const [visible, setVisible] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || !token) return;

    const fetchCategorias = async () => {
      try {
        const res = await fetch(
          `http://localhost:3001/api/categorias/entrenador/${user.id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const data = await res.json();
        if (!res.ok) return setError(data.msg || "Error en el servidor");

        setCategorias(data.data);
      } catch (err) {
        console.error(err);
        setError("Error de conexión con el servidor");
      }
    };

    fetchCategorias();
  }, [user, token]);

  const fetchAsistencias = async (categoriaId) => {
    try {
      const res = await fetch(
        `http://localhost:3001/api/asistencias/cat/${categoriaId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const data = await res.json();
      if (!res.ok) return setError(data.msg || "Error cargando asistencias");

      setAsistencias(data);
    } catch (err) {
      console.error(err);
      setError("Error de conexión con el servidor");
    }
  };

  const crearAsistencia = async (categoriaId) => {
    try {
      const res = await fetch("http://localhost:3001/api/asistencias", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ categoriaId }),
      });

      const data = await res.json();
      if (!res.ok) return setError(data.msg || "Error creando asistencia");

      await fetchAsistencias(categoriaId);
      setVisible(categoriaId);
    } catch (err) {
      console.error(err);
      setError("Error de conexión con el servidor");
    }
  };

  const marcarPresente = async (asistenciaId, usuarioId, presente) => {
    try {
      const res = await fetch(
        `http://localhost:3001/api/asistencias/${asistenciaId}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ usuarios: [{ usuarioId, presente }] }),
        }
      );

      const data = await res.json();
      if (!res.ok) return setError(data.msg || "Error actualizando asistencia");

      // Recargar solo si esa asistencia pertenece a la categoría visible
      if (visible === data.asistencia.categoriaId._id) {
        fetchAsistencias(data.asistencia.categoriaId._id);
      }
    } catch (err) {
      console.error(err);
      setError("Error de conexión con el servidor");
    }
  };

  return (
    <div className="perfil-entrenador">
      <h1>Entrenador {user.nombre}</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <h2>Jugadores</h2>
      <div className="lista">
        <ul>
          {categorias.map((c) => (
            <li key={c._id}>
              <strong>Lista de {c.nombre}</strong>

              {c.usuarioId?.length > 0 ? (
                <ul>
                  {c.usuarioId.map((u) => (
                    <li key={u._id}>
                      {u.nombre}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No hay usuarios asignados a esta categoría.</p>
              )}

              <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
                <button onClick={() => crearAsistencia(c._id)}>
                  Crear Asistencia
                </button>

                <button
                  onClick={() => {
                    if (visible === c._id) {
                      setVisible(null);
                      setAsistencias([]);
                    } else {
                      fetchAsistencias(c._id);
                      setVisible(c._id);
                    }
                  }}
                >
                  {visible === c._id ? "Cerrar" : "Ver Asistencias"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <AsistenciasContainer>
        {visible &&
          asistencias.map((a, index) => (
            <AsistenciaItem
              key={a._id}
              asistencia={a}
              marcarPresente={marcarPresente}
              esUltima={index === 0}
            />
          ))}
      </AsistenciasContainer>
    </div>
  );
};

export default PerfilEntrenador;
