import { useState } from "react";

const AsistenciaItem = ({ asistencia, marcarPresente, esUltima }) => {
  const [visible, setVisible] = useState(false);
  const fechaFormat = new Date(asistencia.fecha).toLocaleDateString();

  const totalPresentes = asistencia.usuarios.filter((u) => u.presente).length;
  const totalAusentes = asistencia.usuarios.length - totalPresentes;

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">

          <li className={`asistencia ${esUltima ? "asistencia-ultima" : ""}`}>
            <div className="asistencia-header">
              <p>
                <strong>Fecha:</strong> {fechaFormat}
              </p>

              <div className="buttons-header">
                <button onClick={() => setVisible(!visible)}>
                  {visible ? "Cerrar" : "Ver"}
                </button>
              </div>
            </div>

            <p>
              <strong>Presentes:</strong> {totalPresentes} |{" "}
              <strong>Ausentes:</strong> {totalAusentes}
            </p>

            {visible && (
              <ul>
                {asistencia.usuarios.map((u) => (
                  <li key={u._id}>
                    {u.usuarioId.nombre} -
                    <button
                      className={u.presente ? "presente" : "ausente"}
                      onClick={() =>
                        marcarPresente(
                          asistencia._id,
                          u.usuarioId._id,
                          !u.presente
                        )
                      }
                    >
                      {u.presente ? "✅ Presente" : "❌ Ausente"}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>

        </div>
      </div>
    </div>
  );
};

export default AsistenciaItem;

