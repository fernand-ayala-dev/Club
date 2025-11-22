import { useRef, useState, useEffect, useContext } from "react";
import { AuthContext } from "../../../contexto/AuthContext";

const AsignarEntrenadorForm = ({ onFinish }) => {
  const { token } = useContext(AuthContext);
  const [categorias, setCategorias] = useState([]);
  const [entrenadores, setEntrenadores] = useState([]);
  const [mensaje, setMensaje] = useState("");

  const categoriaRef = useRef();
  const entrenadorRef = useRef();

  useEffect(() => {
    fetch("http://localhost:3001/api/categorias", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((json) => setCategorias(json.data));

    fetch("http://localhost:3001/api/usuarios", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((json) =>
        setEntrenadores(json.data.filter((u) => u.rol === "entrenador"))
      );
  }, [token]);

  const asignar = async () => {
    const categoriaId = categoriaRef.current.value;
    const entrenadorId = entrenadorRef.current.value;

    if (!categoriaId || !entrenadorId) {
      setMensaje("Por favor selecciona categoría y entrenador");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:3001/api/categorias/${categoriaId}/entrenador`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ entrenadorId }),
        }
      );

      if (!res.ok) throw new Error("Error al asignar entrenador");

      setMensaje(" Entrenador asignado correctamente");
      onFinish();

      setTimeout(() => setMensaje(""), 3000);
    } catch (error) {
      setMensaje(` Error al asignar entrenador`, error);
    }
  };

  return (
    <div className="container-asignar">
      <h3>Asignar Entrenador</h3>

      <div className="row-asignar">
        <div className="col-12 col-md-6 col-lg-4 mb-3">
          <label htmlFor="categoria">Categoría:</label>
          <select id="categoria" ref={categoriaRef}>
            <option value="">Seleccionar categoría</option>

            {categorias
              .filter(
                (c) =>
                  c.nombre &&
                  !["-", "entrenador", "sin categoría"].includes(
                    c.nombre.toLowerCase()
                  )
              )
              .map((c) => (
                <option key={c._id} value={c._id}>
                  {c.nombre}
                </option>
              ))}
          </select>
        </div>
        <div className="col-12 col-md-6 col-lg-4 mb-3">
          <label htmlFor="entrenador">Entrenador:</label>
          <select id="entrenador" ref={entrenadorRef}>
            <option value="">Seleccionar entrenador</option>
            {entrenadores.map((e) => (
              <option key={e._id} value={e._id}>
                {e.nombre}
              </option>
            ))}
          </select>
            <button className="btn-asignar mt-3" onClick={asignar}>Asignar</button>
        </div>
        
        
       
       
      </div>
       {mensaje && <p className="mensajeCorrecto">{mensaje}</p>}
    </div>
  );
};

export default AsignarEntrenadorForm;
