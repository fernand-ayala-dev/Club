import { useRef, useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../contexto/AuthContext";

const UsuarioForm = ({ usuarioEdit, onFinish, onClose }) => {
  const { token } = useContext(AuthContext);
  const [mensaje, setMensaje] = useState("");

  const nombreRef = useRef();
  const emailRef = useRef();
  const dniRef = useRef();
  const rolRef = useRef();
  const fechaNacRef = useRef();
  const direccionRef = useRef();
  const celularRef = useRef();
  const passwordRef = useRef();

  useEffect(() => {
    if (usuarioEdit) {
      nombreRef.current.value = usuarioEdit.nombre || "";
      emailRef.current.value = usuarioEdit.email || "";
      dniRef.current.value = usuarioEdit.dni || "";
      rolRef.current.value = usuarioEdit.rol || "user";
      fechaNacRef.current.value = usuarioEdit.fechaNac || "";
      direccionRef.current.value = usuarioEdit.direccion || "";
      celularRef.current.value = usuarioEdit.celular || "";
      passwordRef.current.value = "";
    } else {
      nombreRef.current.value = "";
      emailRef.current.value = "";
      dniRef.current.value = "";
      rolRef.current.value = "user";
      fechaNacRef.current.value = "";
      direccionRef.current.value = "";
      celularRef.current.value = "";
      passwordRef.current.value = "";
    }
  }, [usuarioEdit]);

 const handleSubmit = async (e) => {
  e.preventDefault();

  const form = {
    nombre: nombreRef.current.value.trim(),
    email: emailRef.current.value.trim(),
    dni: dniRef.current.value.trim(),
    rol: rolRef.current.value,
    fechaNac: fechaNacRef.current.value,
    direccion: direccionRef.current.value.trim(),
    celular: celularRef.current.value.trim(),
  };

  // Si es nuevo usuario → password obligatorio
  if (!usuarioEdit) {
    if (!passwordRef.current.value) {
      setMensaje("La contraseña es obligatoria");
      return;
    }
    form.password = passwordRef.current.value;
  } else {
    // Si se desea actualizar la contraseña opcionalmente
    if (passwordRef.current.value) {
      form.password = passwordRef.current.value;
    }
  }

  const method = usuarioEdit ? "PUT" : "POST";
  const url = usuarioEdit
    ? `http://localhost:3001/api/usuarios/${usuarioEdit._id}`
    : `http://localhost:3001/api/usuarios`;

  try {
    const resp = await fetch(url, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await resp.json();

    if (!resp.ok) {
      setMensaje(data.msg || data.message || "Error debe completar todos los campos");
      return;
    }

    setMensaje(usuarioEdit ? "Usuario editado con éxito" : "Usuario creado con éxito");
    setTimeout(() => setMensaje(""), 3000);

    onFinish(); 
    onClose();  
  } catch (error) {
    console.error(error);
    setMensaje("Error del servidor");
    setTimeout(() => setMensaje(""), 3000);
  }
};


  return (
    <div className="modalOverlay">
      <div className="modalContent">
        <h3>{usuarioEdit ? "Editar Usuario" : "Crear Usuario"}</h3>
        <form onSubmit={handleSubmit}>
          <label htmlFor="nombre">Nombre:</label>
          <input placeholder="*Nombre" ref={nombreRef} />
          <label htmlFor="email">Email:</label>
          <input placeholder="*Email" type="email" ref={emailRef} />
          <label htmlFor="DNI">DNI:</label>
          <input placeholder="*DNI" ref={dniRef} />
        <label htmlFor="rol">Rol:</label>
          <select ref={rolRef}>
            <option value="user">Usuario</option>
            <option value="entrenador">Entrenador</option>
            <option value="admin">Admin</option>
          </select>
          <label htmlFor="date">Fecha:</label>
          <input type="date" ref={fechaNacRef} />
          <label htmlFor="Dirección">Dirección:</label>
          <input placeholder="*Dirección" ref={direccionRef} />
          <label htmlFor="celular">Celular:</label>
          <input placeholder="*Celular" type="tel" ref={celularRef} />
          <label htmlFor="Contraseña">Contraseña:</label>
          <input placeholder="*Contraseña" type="password" ref={passwordRef} />

          <div className="modalButtons">
            <button type="submit">Guardar</button>
            <button type="button" onClick={onClose}>Cancelar</button>
          </div>
        </form>
        {mensaje && <p className="errorSmall">{mensaje}</p>}
        {mensaje && <p className="mensajeCorrecto">{mensaje}</p>}
      </div>
    </div>
  );
};

export default UsuarioForm;
