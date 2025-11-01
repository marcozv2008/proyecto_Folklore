// En: frontend/src/pages/CronogramaPage.jsx
import React, { useState, useEffect } from 'react';

function CronogramaPage() {
  // --- ESTADOS DE REACT ---
  // 1. 'eventos': Guarda el objeto JSON completo que viene de la API
  const [eventos, setEventos] = useState({}); 
  
  // 2. 'fechaSeleccionada': Guarda la fecha en la que el usuario hizo clic
  const [fechaSeleccionada, setFechaSeleccionada] = useState(null);

  // --- EFECTO PARA CARGAR DATOS ---
  // Esto se ejecuta 1 sola vez cuando el componente se carga
  useEffect(() => {
    // Llama a tu API de Flask
    fetch('http://127.0.0.1:5000/api/cronograma')
      .then(response => response.json())
      .then(data => {
        setEventos(data); // Guarda los eventos en el estado
      })
      .catch(error => console.error('Error al cargar el cronograma:', error));
  }, []); // El [] vacío significa "ejecutar solo una vez"

  
  // --- MANEJADORES DE EVENTOS ---
  // Función que se llama al hacer clic en un botón de fecha
  const handleFechaClick = (fecha) => {
    setFechaSeleccionada(fecha);
  };

  // --- LÓGICA DE RENDERIZADO ---
  // Obtenemos las fechas (keys del objeto) y las bandas del día seleccionado
  const fechasDisponibles = Object.keys(eventos);
  const bandasDelDia = eventos[fechaSeleccionada] || [];

  // Ordenamos las bandas por hora (como en tu Jinja)
  const bandasOrdenadas = [...bandasDelDia].sort((a, b) => 
    a.hora.localeCompare(b.hora)
  );

  // --- JSX (Tu HTML convertido) ---
  // (class -> className, <img ... />)
  return (
    <>
      <div id="barra-superior">
        <a id="boton-inicio" href="/">
          <img src="/img/inicio.png" alt="Inicio" />
        </a>
        <a id="boton-cronograma" href="/cronograma">Ver cronograma</a>
      </div>

      <main id="contenedor-cronograma">
        <div id="fechas">
          
          {/* Reemplazo de Jinja: {% for fecha in eventos.keys() %} */}
          {fechasDisponibles.map((fecha) => (
            // Usamos un <button> normal, no un <form>
            <button
              key={fecha} // React necesita una 'key' única para cada item
              type="button"
              // Lógica para la clase 'activo'
              className={`fecha ${fecha === fechaSeleccionada ? 'activo' : ''}`}
              onClick={() => handleFechaClick(fecha)} // Llama a la función al hacer clic
            >
              {fecha}
            </button>
          ))}

        </div>
        <div 
          // Lógica para la clase 'activo'
          id="panel-eventos" 
          className={fechaSeleccionada ? 'activo' : ''}
        >

          {/* Reemplazo de Jinja: {% if fecha_seleccionada ... %} */}
          {fechaSeleccionada ? (
            
            // Reemplazo de Jinja: {% if eventos[fecha_seleccionada] %}
            bandasOrdenadas.length > 0 ? (
              
              // Reemplazo de Jinja: {% for banda in ... %}
              bandasOrdenadas.map((banda) => (
                <div className="banda" key={banda.nombre + banda.hora}>
                  <strong>{banda.nombre}</strong><br />
                  {banda.hora} - {banda.hora_fin}
                </div>
              ))

            ) : (
              <p>No hay bandas para este día.</p>
            )

          ) : (
            <p>Selecciona un día para ver las bandas.</p>
          )}

        </div>
      </main>

      <footer>© Epsilon consultora</footer>
    </>
  );
}

export default CronogramaPage;