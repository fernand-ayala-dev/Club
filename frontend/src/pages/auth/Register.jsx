import UserRegisterForm from "../../componentes/auth/UserRegisterForm";
//import "../style/Register.css";
import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="container-login">
      <div class="inicio">
        <div className="mb-4">
          <img src="/rugby.png" alt="Imagen pública" />
        </div>
        <strong>Bienvenidos a la aplicacion ClubRugby </strong>
        <strong>Registrate</strong>
      </div>
      <UserRegisterForm />
      <div className="txt-link">
        <p className="register-link-login">
          ¿Ya tenés cuenta?{" "}
          <Link to="/login" className="register-login-a">
            Iniciá sesión aquí
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
