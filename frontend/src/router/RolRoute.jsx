// src/routes/RolRoute.jsx
import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexto/AuthContext";

const RolRoute = ({ allowed, children }) => {
  const { user } = useContext(AuthContext);

  if (!user || !allowed.includes(user.rol)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RolRoute;
