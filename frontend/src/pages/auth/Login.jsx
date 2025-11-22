import { useState, useContext, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../../contexto/AuthContext";


const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const emailRef = useRef();
  const passwordRef = useRef();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endPoint = "http://localhost:3001/api/usuarios/auth/";
      const user = {
        email: emailRef.current.value,
        password: passwordRef.current.value,
      };

      const response = await fetch(endPoint, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(user),
});


      const data = await response.json();

      login(data.jwt);

      
      localStorage.setItem("jwt", data.jwt);
      localStorage.setItem("rol", data.usuario.rol);

      switch (data.usuario.rol) {
        case "admin":
          navigate("/admin");
          break;
        case "entrenador":
          navigate("/entrenador");
          break;
        default:
          navigate("/user");
      }
    } catch (err) {
      console.error(err);
      setError("Error de conexión con el servidor");
    }
  };

  return (
    <main className="container-login">
      <div class="inicio">
        <div className="mb-4"><img src="/rugby.png" alt="Imagen pública" /></div>
        <strong>Bienvenidos a la aplicacion ClubRugby</strong>
        
      </div>
      <form onSubmit={handleSubmit} className="form-user">
        <h1>Login</h1>

        <label>Email</label>
        <input required ref={emailRef} type="email" />

        <label>Contraseña</label>
        <input required ref={passwordRef} type="password" />

        <button type="submit" className="m-4">Ingresar</button>

        {error && <p style={{ color: "red" }}>{error}</p>}
       <Link to="/register">Registrate aquí</Link>

      </form>
    </main>
  );
};

export default Login;
