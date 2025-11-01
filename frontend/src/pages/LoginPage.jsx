// En: frontend/src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    try {
      // NOTA: Asegúrate de que tu API esté corriendo en la carpeta correcta
      const response = await fetch('http://127.0.0.1:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data.success) {
        if (data.role === 'admin_general') {
          navigate('/admin_general');
        } else if (data.role === 'admin_pos') {
          navigate('/admin_pos');
        }
      } else {
        alert(data.message || 'Error en el inicio de sesión');
      }
    } catch (error) {
      console.error('Error de conexión:', error);
      alert('No se pudo conectar al servidor.');
    }
  };

  // *** ESTE ES EL JSX CORRECTO QUE ARREGLA TU CSS ***
  return (
    <>
      <div id="barra-superior">
        <a id="boton-inicio" href="/">
          <img src="/img/inicio.png" alt="Inicio" />
        </a>
        <a id="boton-cronograma" href="/cronograma">Ver cronograma</a>
      </div>

      <main id="contenedor-principal">
        <div className="caja-login">
          
          {/* Esta 'logo-empresa' es la que te falta */}
          <div className="logo-empresa">
            <img src="/img/logo.png" alt="Logo de la empresa" />
          </div>
          
          {/* Esta etiqueta 'h1' es la que te falta */}
          <h1>Iniciar sesión</h1>
          
          <p className="subtitulo">Ingresa tus datos para continuar</p>
          <div className="formulario">
            <form onSubmit={handleLogin}>
              <div className="grupo-input">
                {/* Esto funcionará cuando agregues 'icono-input.png' */}
                <div className="icono"></div> 
                <input
                  type="text"
                  name="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="grupo-input">
                {/* Esto funcionará cuando agregues 'icono-input.png' */}
                <div className="icono"></div> 
                <input
                  type="password"
                  name="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <button className="boton-ingresar" type="submit">Ingresar</button>
            </form>
          </div>
        </div>
      </main>

      <footer>© Epsilon consultora</footer>
    </>
  );
}

export default LoginPage;