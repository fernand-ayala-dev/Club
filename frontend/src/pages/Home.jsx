import PerfilUsuario from "./user/PerfilUsuario";
import PerfilAdmin from "./admin/PerfilAdmin";
import PerfilEntrenador from "./entrenador/PerfilEntrenador";

const Home = () => {
  const rol = localStorage.getItem("rol");
  const userId = localStorage.getItem("userId");

  return (
    <main>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            {rol === "user" && <PerfilUsuario userId={userId} />}

            {rol === "admin" && <PerfilAdmin />}

            {rol === "entrenador" && <PerfilEntrenador userId={userId} />}

            {!rol && (
              <p className="text-center text-danger fw-bold">
                No hay rol válido
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
