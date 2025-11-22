// src/router/AppRouter.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import PerfilAdmin from "../pages/admin/PerfilAdmin";
import PerfilEntrenador from "../pages/entrenador/PerfilEntrenador";
import PerfilUsuario from "../pages/user/PerfilUsuario";

import PrivadoRoute from "./PrivadoRoute";
import GuestRoute from "./GuestRoute";
import RolRoute from "./RolRoute";

import MainLayout from "../componentes/MainLayout";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>

       
        <Route
          path="/"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />
        
        <Route
          path="/register"
          element={
            <GuestRoute>
              <Register />
            </GuestRoute>
          }
        />

       
        <Route element={<MainLayout />}>

          <Route
            path="/admin"
            element={
              <PrivadoRoute>
                <RolRoute allowed={["admin"]}>
                  <PerfilAdmin />
                </RolRoute>
              </PrivadoRoute>
            }
          />

          <Route
            path="/entrenador"
            element={
              <PrivadoRoute>
                <RolRoute allowed={["entrenador"]}>
                  <PerfilEntrenador />
                </RolRoute>
              </PrivadoRoute>
            }
          />

          <Route
            path="/user"
            element={
              <PrivadoRoute>
                <RolRoute allowed={["user"]}>
                  <PerfilUsuario />
                </RolRoute>
              </PrivadoRoute>
            }
          />

        </Route>

     
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
