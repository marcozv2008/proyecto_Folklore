// En: frontend/src/pages/ConfigCronoPage.jsx

import React, { useState, useEffect } from 'react';

// URL base de tu API de Flask
const API_URL = 'http://127.0.0.1:5000/api/config_crono';

function ConfigCronoPage() {
  // --- Estados para guardar los datos de la API ---
  const [noches, setNoches] = useState([]);
  const [eventosNoche, setEventosNoche] = useState([]);
  const [fechaSeleccionada, setFechaSeleccionada] = useState('');
  const [bandaAEditar, setBandaAEditar] = useState(null);
  const [idxBandaAEditar, setIdxBandaAEditar] = useState(null);
  const [mensaje, setMensaje] = useState(''); // Para mostrar mensajes de éxito/error

  // --- Estados para los formularios ---
  const [formNocheFecha, setFormNocheFecha] = useState('');
  const [formNocheHora, setFormNocheHora] = useState('');
  
  const [formBandaNombre, setFormBandaNombre] = useState('');
  const [formBandaHoraInicio, setFormBandaHoraInicio] = useState('');
  const [formBandaHoraFin, setFormBandaHoraFin] = useState('');

  // --- Función para cargar/recargar todos los datos de la página ---
  // El 'fechaQuery' es para pedir los datos de una noche específica
  const fetchData = (fechaQuery = null) => {
    let url = API_URL;
    if (fechaQuery) {
      // Si pedimos una noche, la añadimos como query param
      url += `?fecha_noche=${fechaQuery}`;
    }
    
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setNoches(data.noches || []);
        setEventosNoche(data.eventos_noche || []);
        setFechaSeleccionada(data.fecha_seleccionada || '');
        setBandaAEditar(data.banda_a_editar || null);
        setIdxBandaAEditar(data.idx_banda_editar || null);

        // Si se está editando una banda, rellenar el formulario
        if (data.banda_a_editar) {
          setFormBandaNombre(data.banda_a_editar.nombre);
          setFormBandaHoraInicio(data.banda_a_editar.hora);
          setFormBandaHoraFin(data.banda_a_editar.hora_fin);
        } else {
          // Si no, limpiar formulario de banda
          limpiarFormularioBanda();
        }
      })
      .catch(err => console.error("Error al cargar datos:", err));
  };

  // --- Cargar datos al iniciar la página ---
  useEffect(() => {
    fetchData(); // Carga inicial
  }, []); // El [] vacío hace que se ejecute 1 sola vez

  // --- Función para enviar datos (POST) a la API ---
  const postData = async (body) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      
      const data = await response.json();
      
      // Mostrar mensaje de la API
      if (data.message) setMensaje(data.message);

      // Recargar todos los datos para reflejar los cambios
      // Si acabamos de hacer algo con una noche, la mantenemos seleccionada
      fetchData(fechaSeleccionada || body.fecha_banda || body.fecha_noche);

    } catch (error) {
      console.error('Error al enviar datos:', error);
      setMensaje('Error de conexión con la API.');
    }
  };

  // --- Manejadores de Formularios ---
  const handleAgregarNoche = (e) => {
    e.preventDefault();
    postData({
      fecha: formNocheFecha,
      hora_inicio: formNocheHora
    });
    // Limpiar formulario de noche
    setFormNocheFecha('');
    setFormNocheHora('');
  };

  const handleAgregarModificarBanda = (e) => {
    e.preventDefault();
    let body = {
      fecha_banda: fechaSeleccionada,
      nombre: formBandaNombre,
      hora_inicio_banda: formBandaHoraInicio,
      hora_fin: formBandaHoraFin
    };

    // Si estamos editando, añadimos el índice
    if (bandaAEditar && idxBandaAEditar !== null) {
      body.modificar_banda = idxBandaAEditar;
    }

    postData(body);
    limpiarFormularioBanda();
  };

  // --- Manejadores de Botones ---
  const handleVerNoche = (fecha) => {
    fetchData(fecha); // Recarga los datos para esa fecha
  };

  const handleEliminarNoche = (fecha) => {
    if (window.confirm(`¿Seguro que quieres eliminar la noche ${fecha}?`)) {
      postData({ eliminar_noche: fecha });
    }
  };

  const handleEliminarBanda = (idx) => {
    if (window.confirm(`¿Seguro que quieres eliminar esta banda?`)) {
      postData({
        eliminar_banda: idx,
        fecha_banda: fechaSeleccionada
      });
    }
  };

  // Botón "Modificar" (para rellenar el formulario)
  const handleEditarBandaClick = (idx) => {
    // Recargamos la data pidiendo la banda a editar
    fetchData(fechaSeleccionada, idx); 
  };
  
  // Función para recargar la data con la banda a editar
  const fetchBandaParaEditar = (fechaQuery, idxQuery) => {
    let url = `${API_URL}?fecha_noche=${fechaQuery}&editar_banda=${idxQuery}`;
    
    fetch(url)
      .then(res => res.json())
      .then(data => {
        // ... (misma lógica que en fetchData) ...
        setNoches(data.noches || []);
        setEventosNoche(data.eventos_noche || []);
        setFechaSeleccionada(data.fecha_seleccionada || '');
        setBandaAEditar(data.banda_a_editar || null);
        setIdxBandaAEditar(data.idx_banda_editar || null);

        if (data.banda_a_editar) {
          setFormBandaNombre(data.banda_a_editar.nombre);
          setFormBandaHoraInicio(data.banda_a_editar.hora);
          setFormBandaHoraFin(data.banda_a_editar.hora_fin);
        }
      })
      .catch(err => console.error("Error al cargar banda:", err));
  };


  // --- Limpiadores de formularios ---
  const limpiarFormularioNoche = () => {
    setFormNocheFecha('');
    setFormNocheHora('');
  };

  const limpiarFormularioBanda = () => {
    setFormBandaNombre('');
    setFormBandaHoraInicio('');
    setFormBandaHoraFin('');
    setBandaAEditar(null);
    setIdxBandaAEditar(null);
  };


  // --- RENDERIZADO (JSX) ---
  return (
    <>
      <div id="barra-superior">
        <a id="boton-inicio" href="/">
          <img src="/img/inicio.png" alt="Inicio" />
        </a>
        <h1>Configuración del Cronograma</h1>
      </div>

      {/* Mostramos el mensaje de la API si existe */}
      {mensaje && <div style={{ padding: '10px', backgroundColor: 'lightblue', textAlign: 'center' }}>{mensaje}</div>}

      <main>
        {/* === AGREGAR UNA NUEVA NOCHE === */}
        <section id="formulario-config">
          <h2>AGREGAR UNA NUEVA NOCHE</h2>
          <form onSubmit={handleAgregarNoche}>
            <label htmlFor="fecha">Fecha:</label>
            <input 
              type="date" 
              name="fecha" 
              required 
              value={formNocheFecha}
              onChange={(e) => setFormNocheFecha(e.target.value)}
            />
            <label htmlFor="hora_inicio">Hora inicio:</label>
            <input 
              type="time" 
              name="hora_inicio" 
              required 
              value={formNocheHora}
              onChange={(e) => setFormNocheHora(e.target.value)}
            />
            <div className="botones-formulario">
              <button type="submit">Guardar</button>
              <button type="button" onClick={limpiarFormularioNoche}>Cancelar</button>
            </div>
          </form>

          <h2>NOCHES</h2>
          {/* Reemplazo de {% for fecha in noches %} */}
          {noches.map((fecha) => (
            <div className="banda-item" key={fecha}>
              <strong>{fecha}</strong>
              <div className="botones-noche">
                {/* Botón "Ver" (carga los eventos de esa noche) */}
                <button type="button" onClick={() => handleVerNoche(fecha)}>Ver</button>
                
                {/* Botón "Eliminar" (elimina la noche) */}
                <button type="button" className="eliminar-btn" onClick={() => handleEliminarNoche(fecha)}>
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* === EVENTOS PROGRAMADOS === */}
        <section id="lista-eventos">
          <h2>EVENTOS PROGRAMADOS PARA LA NOCHE</h2>
          <div id="contenedor-eventos">
            {/* Reemplazo de {% if eventos %} */}
            {eventosNoche.length > 0 ? (
              eventosNoche.map((evento) => (
                <div className="evento-item" key={evento.idx}>
                  <strong>{evento.nombre}</strong><br />
                  De {evento.hora} a {evento.hora_fin}
                  <div className="botones-formulario">
                    {/* Botón Modificar */}
                    <button type="button" onClick={() => fetchBandaParaEditar(fechaSeleccionada, evento.idx)}>
                      Modificar
                    </button>
                    {/* Botón Eliminar */}
                    <button type="button" className="eliminar-btn" onClick={() => handleEliminarBanda(evento.idx)}>
                      Eliminar
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>No hay eventos programados.</p>
            )}
          </div>
        </section>

        {/* === AGREGAR/MODIFICAR NUEVA BANDA === */}
        <section id="nueva-banda">
          {/* Reemplazo de {% if banda_a_editar %} */}
          <h2>{bandaAEditar ? 'MODIFICAR BANDA' : 'AGREGAR NUEVA BANDA'}</h2>
          
          <form onSubmit={handleAgregarModificarBanda}>
            {/* El formulario solo funciona si hay una fecha seleccionada */}
            {!fechaSeleccionada && <p style={{color: 'red'}}>Selecciona una noche para agregar bandas.</p>}
            
            <label>Nombre de la Banda:</label>
            <input 
              type="text" 
              name="nombre" 
              required 
              value={formBandaNombre}
              onChange={(e) => setFormBandaNombre(e.target.value)}
              disabled={!fechaSeleccionada}
            />
            <label>Hora de Inicio:</label>
            <input 
              type="time" 
              name="hora_inicio_banda" 
              required 
              value={formBandaHoraInicio}
              onChange={(e) => setFormBandaHoraInicio(e.target.value)}
              disabled={!fechaSeleccionada}
            />
            <label>Hora de Finalización:</label>
            <input 
              type="time" 
              name="hora_fin" 
              required 
              value={formBandaHoraFin}
              onChange={(e) => setFormBandaHoraFin(e.target.value)}
              disabled={!fechaSeleccionada}
            />
            <div className="botones-formulario">
              <button type="submit" disabled={!fechaSeleccionada}>
                {bandaAEditar ? 'Guardar Cambios' : 'Guardar Banda'}
              </button>
              <button type="button" onClick={limpiarFormularioBanda}>Limpiar</button>
            </div>
          </form>
        </section>
      </main>

      <footer>© Epsilon consultora</footer>
    </>
  );
}

export default ConfigCronoPage;