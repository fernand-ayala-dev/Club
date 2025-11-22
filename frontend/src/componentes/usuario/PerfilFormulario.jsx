import { useState, useEffect, useTransition } from "react";

const PerfilFormulario = ({ perfil, actualizarPerfil, mensaje, error }) => {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    direccion: "",
    fechaNac: "",
    celular: ""
  });

  const [isPending, startTransition] = useTransition();


  useEffect(() => {
    if (!perfil) return;

    startTransition(() => {
      setForm({
        nombre: perfil.nombre || "",
        email: perfil.email || "",
        direccion: perfil.direccion || "",
        fechaNac: perfil.fechaNac ? perfil.fechaNac.slice(0, 10) : "",
        celular: perfil.celular || "",
      });
    });
  }, [perfil]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    actualizarPerfil(form);
  };

  return (
    <form onSubmit={handleSubmit} className="perfil-form">
      <h2>Editar Perfil</h2>

      
      <label>Nombre</label>
      <input
        type="text"
        name="nombre"
        value={form.nombre}
        onChange={handleChange}
        required
      />

      <label>Email</label>
      <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <label>Dirección</label>
      <input
        type="text"
        name="direccion"
        value={form.direccion}
        onChange={handleChange}
      />

      <label>Fecha de nacimiento</label>
      <input
        type="date"
        name="fechaNac"
        value={form.fechaNac}
        onChange={handleChange}
      />

      <label>Celular</label>
      <input
        type="text"
        name="celular"
        value={form.celular}
        onChange={handleChange}
      />

      <button type="submit" disabled={isPending}>
        {isPending ? "Cargando..." : "Guardar"}
      </button>

      {error && <p className="error w-100">{error}</p>}
      {mensaje && <p className="success w-100">{mensaje}</p>}


    </form>
  );
};

export default PerfilFormulario;
