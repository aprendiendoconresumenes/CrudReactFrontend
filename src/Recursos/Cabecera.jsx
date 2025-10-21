import React from 'react'
import { Link } from 'react-router-dom'
import './Cabecera.css'

export const Cabecera = () => {
    return (
        <div>
            {/* CONTENEDOR DE BOTONES  */}
            <div className="top-buttons-container">
                {/* BOTONES DE NAVEGACION  */}
                <Link className="top-btn btn-primary" to="/crear producto">
                    Crear Producto
                </Link>
                <Link className="top-btn btn-secondary" to="/listar productos">
                    Listar Productos
                </Link>
            </div>

        </div>
    )
}

export default Cabecera
