// En: frontend/src/pages/AdminGeneralPage.jsx

import React from 'react';

function AdminGeneralPage() {
  return (
    <>
      <div id="barra-superior">
        {/* Los enlaces ahora apuntan a las rutas de React */}
        <a id="boton-inicio" href="/">
          <img src="/img/inicio.png" alt="Inicio" />
        </a>
        <a id="boton-cronograma" href="/cronograma">Ver cronograma</a>
      </div>

      <main id="contenedor-principal">
        <div className="cuadro-central">
          <h1 className="titulo-colorido">Panel de Administración</h1>
          <nav className="links-panel">
            <a href="#">Configurar estadio</a>
            {/* Este enlace te llevará a la página de config_crono */}
            <a href="/config_crono">Configurar cronograma</a>
            <a href="#">Configurar POS</a>
            <a href="#">Configurar entradas</a>
          </nav>
        </div>
      </main>

      <footer>© Epsilon consultora</footer>
    </>
  );
}

export default AdminGeneralPage;