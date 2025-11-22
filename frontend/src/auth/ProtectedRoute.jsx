import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexto/AuthContext";

const ProtectedRoute = ({ children, roles = [] }) => {
  const { token, user } = useContext(AuthContext);

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (roles.length > 0 && !roles.includes(user?.role)) {
   
    return <Navigate to="/unauthorized" />; 
  }

  return children;
};

export default ProtectedRoute;
