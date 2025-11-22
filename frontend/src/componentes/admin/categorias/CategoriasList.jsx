import { useEffect, useState, useContext, useCallback } from "react";
import { AuthContext } from "../../../contexto/AuthContext";
import CategoriaItem from "./CategoriaItem";
import AsignarEntrenadorForm from "./AsignarEntrenadorForm";

const CategoriasList = () => {
  const { token } = useContext(AuthContext);
  const [categorias, setCategorias] = useState([]);
  const [setEditando] = useState(null);

  const actualizarCategorias = useCallback(async () => {
    if (!token) return;

    try {
      const resp = await fetch("http://localhost:3001/api/categorias", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await resp.json();

      setCategorias(json.data || []);
    } catch (error) {
      console.error("Error al traer categorías:", error);
    }
  }, [token]);

  useEffect(() => {
    const fetchCategorias = async () => {
      if (!token) return;

      try {
        const resp = await fetch("http://localhost:3001/api/categorias", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await resp.json();
        console.log("Categorias:", json.data); 
        setCategorias(json.data || []);
      } catch (error) {
        console.error("Error al traer categorías:", error);
      }
    };

    fetchCategorias();
  }, [token]);

  return (
    <>
      
      <div className="container mt-5">
        <div className="row">
          <AsignarEntrenadorForm onFinish={actualizarCategorias} />

          {categorias
            .filter(
              (c) =>
                c.nombre &&
                !["-", "entrenador", "sin categoría"].includes(
                  c.nombre.toLowerCase()
                )
            )
            .map((c) => (
              <div key={c._id} className="col-12 col-md-6 col-lg-4 mb-3">
                <CategoriaItem
                  key={c._id}
                  categoria={c}
                  usuarios={c.usuarioId || []}
                  onEdit={() => setEditando(c)}
                />
              </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default CategoriasList;
