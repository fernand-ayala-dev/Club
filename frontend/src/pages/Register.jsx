import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';


const Register = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const nameRef = useRef();
  const fechaNacRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const name = nameRef.current.value.trim();
    const fechaNac = fechaNacRef.current.value;
    const email = emailRef.current.value.trim();
    const password = passwordRef.current.value;
    

    // Validaciones básicas
    if (!name || !fechaNac || !email || !password) {
      setError('Todos los campos son obligatorios');
      return;
    }

 

    try {
      const endPoint = "http://localhost:3000/api/usuarios"; 
      const user = { name, fechaNac, email, password: password };

      const options = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
      };

      const response = await fetch(endPoint, options);
      const json = await response.json();

      if (response.ok) {       
        navigate('/login');
      } else {
        setError(json.msg || 'Error al registrar usuario');
      }
    } catch (err) {
      console.error(err);
      setError('Error de conexión con el servidor');
    }
  };

  return (
    <main className="container">
      <form onSubmit={handleSubmit} className="form-user">
        <div className="form-header">
          <h2>Register</h2>
        </div>

        {error && <Alert msg={error} />}

        <label htmlFor="inputNombre">Nombre</label>
        <input ref={nameRef} name="name" id="inputNombre" type="text" required />

        <label htmlFor="inputFechaNac">Fecha de Nacimiento</label>
        <input ref={fechaNacRef} name="fechaNac" id="inputFechaNac" type="date" required />

        <label htmlFor="inputEmail">Email</label>
        <input ref={emailRef} name="email" id="inputEmail" type="email" required />

        <label htmlFor="inputPassword">Contraseña</label>
        <input ref={passwordRef} name="password1" id="inputPassword" type="password" required />

        

        <button type="submit">Crear Cuenta</button>
        <Link to="/login"> ¿Ya tenes una cuenta? Ingresa aquí</Link>
      </form>
    </main>
  );
};

export default Register;