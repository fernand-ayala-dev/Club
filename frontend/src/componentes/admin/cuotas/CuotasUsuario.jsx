import { useEffect, useState } from "react";

const CuotasUsuario = ({ usuarioId }) => {
  const [cuotas, setCuotas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    if (!usuarioId) return;

    fetch(`http://localhost:3001/api/cuotas/${usuarioId}`)
      .then((resp) => resp.json())
      .then((json) => {
        const cuotasData = Array.isArray(json) ? json : json.data || [];
        setCuotas(cuotasData);
      })
      .catch((err) => console.error("Error cargando cuotas:", err))
      .finally(() => setLoading(false));
  }, [usuarioId, setCuotas]);

  const pagarCuota = async (idCuota) => {
    try {
      const resp = await fetch(
        `http://localhost:3001/api/cuotas/pagar/${idCuota}`,
        {
          method: "PUT",
        }
      );
      const json = await resp.json();

      if (!resp.ok) {
        console.error("Error al pagar:", json);
        return;
      }

      // Actualizar estado local
      setCuotas((prev) =>
        prev.map((c) => (c._id === idCuota ? { ...c, pagado: true } : c))
      );

      setMensaje("✔ Pago exitoso");
      setTimeout(() => setMensaje(""), 3000);
    } catch (err) {
      console.error("Error al pagar:", err);
    }
  };

  if (loading) return <p>Cargando cuotas...</p>;

  const cuotasPendientes = cuotas.filter((c) => !c.pagado);
  const cuotasPagadas = cuotas.filter((c) => c.pagado);
  const ultimaCuotaPagada = [...cuotasPagadas].sort((a, b) => {
    if (a.anio !== b.anio) return b.anio - a.anio; 
    return b.mes - a.mes; 
  })[0];
  return (
    <div className="cuotas-container">
      {mensaje && <div className="mensaje">{mensaje}</div>}

      <h4>Cuotas Pendientes</h4>
      {cuotasPendientes.length === 0 ? (
        <p className="no-cuotas p-4 ">No tienes cuotas pendientes</p>
      ) : (
        cuotasPendientes.map((c) => (
          <div className="cuota-card" key={c._id}>
            <p>
              <strong>
                {c.mes} {c.anio}
              </strong>
            </p>
            <p>Monto: ${c.monto}</p>
            <p className="estado">Estado: Pendiente</p>
            <button className="btn-pagar" onClick={() => pagarCuota(c._id)}>
              Pagar
            </button>
          </div>
        ))
      )}

      <h4>Última Cuota Pagada</h4>
      {!ultimaCuotaPagada ? (
        <p>No has pagado ninguna cuota aún.</p>
      ) : (
        <div className="cuota-card pagada" key={ultimaCuotaPagada._id}>
          <p>
            <strong>
              {ultimaCuotaPagada.mes} {ultimaCuotaPagada.anio}
            </strong>
          </p>
          <p>Monto: ${ultimaCuotaPagada.monto}</p>
          <p className="estado">Pagado</p>
        </div>
      )}
    </div>
  );
};

export default CuotasUsuario;
