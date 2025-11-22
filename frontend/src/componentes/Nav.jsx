import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../contexto/AuthContext";

const Nav = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    console.log("Antes logout, user:", user);
    logout();
    // opcional: esperar microtask para asegurarse que estados se apliquen
    setTimeout(() => {
      console.log("Después logout, localStorage jwt:", localStorage.getItem("jwt"));
      navigate("/");
    }, 0);
  };

  return (
    <nav className="navbar">
     
    <div className="navbar-logo"><img src="/rugby.png" alt="Imagen pública" />CR</div>

      <div className="navbar-links">
       

        {user && (
          <>
            <span className="nav-user">Hola, {user.nombre}</span>

            {user.rol === "admin" && <Link to="/admin" className="nav-link">Admin</Link>}
            {user.rol === "entrenador" && <Link to="/entrenador" className="nav-link">Entrenador</Link>}
            

            <button onClick={handleLogout} className="nav-logout">Salir</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Nav;
