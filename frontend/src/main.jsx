import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// Importaremos nuestras "páginas" aquí (las crearemos a continuación)
import LoginPage from './pages/LoginPage'
import CronogramaPage from './pages/CronogramaPage'
import AdminGeneralPage from './pages/AdminGeneralPage'
import AdminPosPage from './pages/AdminPosPage'
import ConfigCronoPage from './pages/ConfigCronoPage'

// Definimos las rutas (URLs) de nuestra aplicación
const router = createBrowserRouter([
  {
    path: '/',
    element: <LoginPage />,
  },
  {
    path: '/cronograma',
    element: <CronogramaPage />,
  },
  {
    path: '/admin_general',
    element: <AdminGeneralPage />,
  },
  {
    path: '/admin_pos',
    element: <AdminPosPage />,
  },
  {
    path: '/config_crono',
    element: <ConfigCronoPage />,
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)