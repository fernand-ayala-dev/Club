import { useRef, useState } from "react";

const UserRegisterForm = () => {
  const [mensaje, setMensaje] = useState("");

  const nombreRef = useRef();
  const emailRef = useRef();
  const dniRef = useRef();
  const fechaNacRef = useRef();
  const direccionRef = useRef();
  const celularRef = useRef();
  const passwordRef = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = {
      nombre: nombreRef.current.value.trim(),
      email: emailRef.current.value.trim(),
      dni: dniRef.current.value.trim(),
      rol: "user",
      fechaNac: fechaNacRef.current.value,
      direccion: direccionRef.current.value.trim(),
      celular: celularRef.current.value.trim(),
      password: passwordRef.current.value,
    };

    try {
      const resp = await fetch("http://localhost:3001/api/usuarios/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await resp.json();

      if (!resp.ok) {
        setMensaje(data.msg || "Error en el registro");
        return;
      }

      setMensaje("Cuenta creada con éxito. Redirigiendo...");
      setTimeout(() => {
        window.location.href = "/login";
      }, 1800);
    } catch (err) {
      console.error(err);
      setMensaje("Error del servidor");
    }
  };

  return (
    <div className="register-box">
      <h1>Crear Cuenta</h1>

      <form className="register-form" onSubmit={handleSubmit}>
        <input placeholder="Nombre" ref={nombreRef} required />
        <input type="email" placeholder="Email" ref={emailRef} required />
        <input placeholder="DNI" ref={dniRef} required />
        <input type="date" ref={fechaNacRef} required />
        <input placeholder="Dirección" ref={direccionRef} required />
        <input placeholder="Celular" ref={celularRef} required />
        <input type="password" placeholder="Contraseña" ref={passwordRef} required />

        <button type="submit" className="btn-register">Registrarme</button>
      </form>

      {mensaje && <p className="register-msg">{mensaje}</p>}
    </div>
  );
};

export default UserRegisterForm;
