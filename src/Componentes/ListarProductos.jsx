import React, { useEffect, useState } from 'react'
import ProductosService from '../Servicios/ProductosService';
import { Link } from 'react-router-dom';
import './ListarProductos.css'


export const ListarProductos = () => {

  const [productos, setProductos] = useState([]);

  const borrar = (productoId) => {
    ProductosService.borrar(productoId).then((response) => {
      listarProductos();
    }).catch(error => {
      console.log(error);
    });
  }

  const listarProductos = () => {
    ProductosService.recuperarProductos().then(response => {
      setProductos(response.data);
      console.log(response.data);
    }).catch(error => {
      console.log(error);
    });
  }

  useEffect(() => {
    listarProductos();
  }, []);

  return (
    <div className="productos-container">
      <div className="productos-header">
        <h2 className="productos-title">LISTA DE PRODUCTOS</h2>
      </div>
      
      <div className="table-wrapper">
        <table className="productos-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>NOMBRE</th>
              <th>DESCRIPCION</th>
              <th>PRECIO</th>
              <th>IMAGEN</th>
              <th>ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {productos.length > 0 ? (
              productos.map(producto =>
                <tr key={producto.id}>
                  <td>{producto.id}</td>
                  <td>{producto.nombre}</td>
                  <td>{producto.descripcion}</td>
                  <td>${producto.precio}</td>
                  <td>
                    {producto.byteImg ? (
                      <img 
                        src={`data:image/jpeg;base64,${producto.byteImg}`}
                        alt={producto.nombre}
                        className="producto-imagen"
                      />
                    ) : (
                      <span>Sin imagen</span>
                    )}
                  </td>
                  <td>
                    <div className="acciones-cell">
                      <Link 
                        className="btn-accion btn-info" 
                        to={`/actualizar producto/${producto.id}`}
                      >
                        Actualizar
                      </Link>
                      <button 
                        className="btn-accion btn-danger" 
                        onClick={() => borrar(producto.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              )
            ) : (
              <tr>
                <td colSpan="6" className="table-empty">
                  <div>
                    <i>📦</i>
                    <p>No hay productos registrados</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
  
}

export default ListarProductos
