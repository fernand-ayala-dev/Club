import Perfil from "../../componentes/usuario/Perfil";
import "./PerfilUser.css"

const PerfilUsuario = ({ user }) => {
  return (
    <div className="perfil-usuario-page">
      <h1>Bienvenido {user?.nombre}</h1>
      <Perfil />
    </div>
  );
};

export default PerfilUsuario;