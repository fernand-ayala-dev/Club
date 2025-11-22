import { useState, useEffect, useContext, useCallback } from "react";
import { AuthContext } from "../../../contexto/AuthContext";

const CuotasGlobales = () => {
  const { token } = useContext(AuthContext);

  const [cuotas, setCuotas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mensaje, setMensaje] = useState("");

  const [form, setForm] = useState({
    mes: "",
    anio: "",
    monto: "",
  });

  const cargarCuotas = useCallback(async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await fetch("http://localhost:3001/api/cuotas", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Error al cargar las cuotas");

      const data = await res.json();
      setCuotas(data.data || data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    cargarCuotas();
  }, [cargarCuotas]);

  // Función para crear cuota global
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.mes || !form.anio || !form.monto) {
      setMensaje("Por favor, completa todos los campos");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/api/cuotas/global", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          mes: form.mes,
          anio: Number(form.anio),
          monto: Number(form.monto),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMensaje(data.message || "Error al crear cuota");
        return;
      }

      setMensaje("✔ Cuota global creada con éxito");
      setForm({ mes: "", anio: "", monto: "" });

      // Recargar automáticamente la lista
      cargarCuotas();

      setTimeout(() => setMensaje(""), 3000);
    } catch (error) {
      console.error(error);
      setMensaje("Error del servidor");
      setTimeout(() => setMensaje(""), 3000);
    }
  };

  

  return (
    <div className="container-cuotas py-4">
      <h2 className="text-center mb-4">Cuotas Globales</h2>

      <div className="row justify-content-center mb-4">
        
        <div className="col-12 col-md-10 col-lg-8">
          <form
            onSubmit={handleSubmit}
            className="form-cuota d-flex flex-wrap gap-2"
          >
            <input
              className="form-control flex-grow-1"
              placeholder="Mes"
              value={form.mes}
              onChange={(e) => setForm({ ...form, mes: e.target.value })}
              required
            />
            <input
              className="form-control flex-grow-1"
              placeholder="Año"
              type="number"
              value={form.anio}
              onChange={(e) => setForm({ ...form, anio: e.target.value })}
              required
            />
            <input
              className="form-control flex-grow-1"
              placeholder="Monto"
              type="number"
              value={form.monto}
              onChange={(e) => setForm({ ...form, monto: e.target.value })}
              required
            />
            <button type="submit" className="btn-asignar d-block">
              Crear cuota global
            </button>
          </form>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          {mensaje && (
            <p className="alert alert-success text-center">{mensaje}</p>
          )}

          {loading ? (
            <p className="text-center">Cargando cuotas...</p>
          ) : cuotas.length === 0 ? (
            <p className="text-center">No hay cuotas globales creadas aún.</p>
          ) : (
            <ul className="list-group">
              {cuotas.map((c) => (
                <li
                  key={c._id}
                  className="list-group-item d-flex justify-content-between"
                >
                  <span>
                    {c.mes} {c.anio}
                  </span>
                  <strong>${c.monto}</strong>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default CuotasGlobales;
