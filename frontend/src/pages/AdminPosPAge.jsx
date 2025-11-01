// En: frontend/src/pages/AdminPosPage.jsx

import React from 'react';

function AdminPosPage() {
  return (
    <>
      <div id="barra-superior">
        <a id="boton-inicio" href="/">
          <img src="/img/inicio.png" alt="Inicio" />
        </a>
        <a id="boton-cronograma" href="/cronograma">Ver cronograma</a>
      </div>

      <main id="contenedor-principal">
        <div className="cuadro-central">
          <h1 className="titulo-colorido">Panel de Administración POS</h1>
          <nav className="links-panel">
            {/* Dejé estos enlaces como # ya que no tenemos esas páginas */}
            <a href="#">Vender entrada</a>
            <a href="#">Reembolsar entrada</a>
            <a href="#">Entradas de POS</a>
          </nav>
        </div>
      </main>

      <footer>© Epsilon consultora</footer>
    </>
  );
}

export default AdminPosPage;