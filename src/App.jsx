import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Cabecera from './Recursos/Cabecera'
import {  BrowserRouter, Route, Routes } from 'react-router-dom'
import ListarProductos from './Componentes/ListarProductos'
import CrearProducto from './Componentes/CrearProducto'
import ActualizarProductos from './Componentes/ActualizarProductos'
import PieDePagina from './Recursos/PieDePagina'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
{/* 
  BrowserRouter ES EL "MAPA DE TU CASA" (aplicación)

  Es como tener un plano de tu casa que te dice:
  - "En el SALÓN (ruta '/') verás el sofá y la TV"
  - "En la COCINA (ruta '/cocina') verás la nevera y los fogones"
  - "En el DORMITORIO (ruta '/dormitorio') verás la cama y el armario"

  PERO SIN TENER QUE SALIR DE LA CASA CADA VEZ!
*/}
      <BrowserRouter>
       {/* componente cabecera */}
        <Cabecera />
        <div className="container">
          {/* Routes: define las rutas de la aplicación */}
          <Routes>
            {/* Rutas para acceder a cada componente de la aplicacion */}
            <Route exact path="/" element={<ListarProductos />}></Route>
            <Route exact path="/listar productos" element={<ListarProductos />}></Route>
            <Route exact path="/crear producto" element={<CrearProducto />}></Route>
            <Route exact path="/actualizar producto/:id" element={<ActualizarProductos />}></Route>
          </Routes>
        </div>
        {/* componente Pie de pagina */}
        <PieDePagina />
      </BrowserRouter>
    </>
  )
}

export default App
