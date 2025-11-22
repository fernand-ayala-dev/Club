import { useState } from "react";
import UsuariosList from "../../componentes/admin/usuarios/UsuariosList";
import CategoriasList from "../../componentes/admin/categorias/CategoriasList";
import CuotasGlobales from "../../componentes/admin/cuotas/CuotasGlobales";
import "./perfilAdmin.css";

const PerfilAdmin = () => {
  const [view, setView] = useState("home");
  const botones = [
    { key: "usuarios", label: "Usuarios" },
    { key: "categorias", label: "Categorias" },
    { key: "cuotas", label: "Cuotas" },
  ];

  return (
    <main className="container">
   
      <div className="admin-content">
        <h1>Panel de Administrador</h1>
        {view === "home"}
        <div className="admin-buttons">
          {botones.map((b) => (
            <button
              key={b.key}
              className={view === b.key ? "active" : ""}
              onClick={() => setView(b.key)}
            >
              {b.label}
           </button>
          ))}
        </div>
      </div>

      {view === "usuarios" && <UsuariosList />}
      {view === "categorias" && <CategoriasList />}
      {view === "cuotas" && <CuotasGlobales />}
  
    </main>
  );
};

export default PerfilAdmin;
