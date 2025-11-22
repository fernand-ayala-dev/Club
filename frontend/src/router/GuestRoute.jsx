import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexto/AuthContext";

const GuestRoute = ({ children }) => {
  const { user, loadingAuth } = useContext(AuthContext);

  if (loadingAuth) return null;

  if (user) {
    const goTo =
      user.rol === "admin"
        ? "/admin"
        : user.rol === "entrenador"
        ? "/entrenador"
        : "/user";

    return <Navigate to={goTo} replace />;
  }

  return children;
};

export default GuestRoute;
