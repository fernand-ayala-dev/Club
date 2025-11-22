import { createContext, useState, useEffect } from "react";
import {jwtDecode} from "jwt-decode";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("jwt") || null);
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  // Efecto para inicializar usuario desde token
  useEffect(() => {
    if (!token) {
      setUser(null);
      setLoadingAuth(false);
      return;
    }

    try {
      const decoded = jwtDecode(token);
      setUser(decoded.usuario || decoded);
    } catch (err) {
      console.error("Token inválido", err);
      localStorage.removeItem("jwt");
      setToken(null);
      setUser(null);
    } finally {
      setLoadingAuth(false);
    }
  }, [token]);

  // Login: guarda token y usuario decodificado
  const login = (jwt) => {
    if (!jwt || typeof jwt !== "string") return;

    localStorage.setItem("jwt", jwt);
    setToken(jwt);

    try {
      const decoded = jwtDecode(jwt);
      setUser(decoded.usuario || decoded);
    } catch (err) {
      console.error("Token inválido al loguear", err);
      setUser(null);
      localStorage.removeItem("jwt");
      setToken(null);
    }
  };

  // Logout: limpia token y usuario
  const logout = () => {
    localStorage.removeItem("jwt");
    setToken(null);
    setUser(null);
  };

  // Función para verificar rol
  const hasRole = (rol) => {
    if (!user || !user.rol) return false;
    return user.rol === rol;
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout, hasRole, loadingAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
