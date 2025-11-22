import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexto/AuthContext";

const PrivadoRoute = ({ children }) => {
  const { user, loadingAuth } = useContext(AuthContext);

  if (loadingAuth) return <p>Cargando...</p>;

  if (!user) return <Navigate to="/" replace />;

  return children;
};

export default PrivadoRoute;
