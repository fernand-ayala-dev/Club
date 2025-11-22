import { useState, useRef, useContext, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";


const Login = () => {
  const navigate = useNavigate();
  const { login, user } = useContext(AuthContext);
  const emailRef = useRef();
  const passwordRef = useRef();
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  // Redirige automáticamente según rol
  useEffect(() => {
    if (!user) return;
    switch (user.rol) {
      case "admin":
        navigate("/admin");
        break;
      case "entrenador":
        navigate("/entrenador");
        break;
      case "user":
        navigate("/user");
        break;
      default:
        navigate("/");
        break;
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(false);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3001/api/usuarios/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: emailRef.current.value,
          password: passwordRef.current.value,
        }),
      });

      const json = await res.json();

      if (json.data) {
        login(json.data); 
      } else {
        setError(true);
      }
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <form onSubmit={handleSubmit} className="form-user">
        <div className="form-header">
          <h2>Login</h2>
        </div>

        <label htmlFor="inputEmail">Email</label>
        <input required ref={emailRef} type="text" id="inputEmail" />

        <label htmlFor="inputPassword">Contraseña</label>
        <input required ref={passwordRef} type="password" id="inputPassword" />

        <button type="submit" disabled={loading}>
          {loading ? "Ingresando..." : "Ingresar"}
        </button>

        {error && <Alert msg="Credenciales inválidas" />}

        <Link to="/register" className="text-white">
          ¿No tenes una cuenta? Registrate aquí
        </Link>
      </form>
    </main>
  );
};

export default Login;
