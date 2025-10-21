import React, { useState } from 'react'
import ProductosService from '../Servicios/ProductosService';
import { useNavigate } from 'react-router-dom';
import './CrearProducto.css'

export const CrearProducto = () => {

  //se declaran las variables e inician los valores
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagen, setImagen] = useState(null);
  const [nombreArchivo, setNombreArchivo] = useState("");
  const [previewUrl, setPreviewUrl] = useState(""); // Nuevo estado para la previsualización
  const navigate = useNavigate();

  //se crea el metdo guardar
  const guardar = (e) => {
    e.preventDefault();
    
    // Se Crea el formulario 
    const ProductoDto = new FormData();
    ProductoDto.append('nombre', nombre);
    ProductoDto.append('precio', precio);
    ProductoDto.append('descripcion', descripcion);
    
    if (imagen) {
      ProductoDto.append('img', imagen);
    }

    //se envia el formulario para crear un producto en la base de datos
    ProductosService.crear(ProductoDto).then((response) => {
      console.log(response.data);
      //se redirige al listar productos
      navigate("/listar productos");
    }).catch(error => {
      console.log(error)
    })
  }

  const manejardorDeCambioDeImagen = (e) => {
    const file = e.target.files[0];
    
    if (file) {
      setImagen(file);// Guarda el objeto File
      setNombreArchivo(file.name);
      
      // Crear URL para previsualización
      const imageUrl = URL.createObjectURL(file);
      setPreviewUrl(imageUrl);// Para mostrar la imagen en <img src={previewUrl}>
    } else {
      setImagen(null);
      setNombreArchivo("");
      setPreviewUrl("");// Elimina la previsualización
    }
  };

  // Función para limpiar la imagen seleccionada
  const limpiarImagen = () => {
    setImagen(null);
    setNombreArchivo("");
    setPreviewUrl("");
    // Limpiar el input file
    const fileInput = document.getElementById('file-input');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  return (
    <div className="crear-producto-container">
      <div className="crear-producto-card">
        <div className="crear-producto-header">
          <h2 className="crear-producto-title">CREAR NUEVO PRODUCTO</h2>
        </div>
        <div className="crear-producto-body">
          <form>
            <div className="form-group">
              <label className="form-label">Nombre del Producto</label>
              <input
                type="text"
                name="nombre"
                className="form-control"
                value={nombre}
                placeholder="Ingresa el nombre del producto"
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Precio</label>
              <input
                type="number"
                name="precio"
                className="form-control"
                value={precio}
                placeholder="0.00"
                step="0.01"
                min="0"
                onChange={(e) => setPrecio(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Descripción</label>
              <input
                type="text"
                name="descripcion"
                className="form-control"
                value={descripcion}
                placeholder="Describe el producto"
                onChange={(e) => setDescripcion(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Imagen del Producto</label>
              <div className="file-input-container">
                <input
                  type="file"
                  className="file-input"
                  id="file-input"
                  onChange={manejardorDeCambioDeImagen}
                  accept="image/*"
                />
                <label htmlFor="file-input" className="file-input-label">
                  {nombreArchivo || "Seleccionar archivo de imagen"}
                </label>
              </div>
              
              {/* Mostrar información del archivo y botón para limpiar */}
              {imagen && (
                <div className="contenedor-archivo">
                  <div className="file-name">Archivo seleccionado: {imagen.name}</div>
                  <button 
                    type="button" 
                    className="btn-limpiar"
                    onClick={limpiarImagen}
                  >
                    ✕ Limpiar
                  </button>
                </div>
              )}
              
              {/* Previsualización de la imagen */}
              {previewUrl && (
                <div className="image-preview-container">
                  <h4 className="preview-title">Vista previa:</h4>
                  <div className="image-preview">
                    <img 
                      src={previewUrl} 
                      alt="Vista previa del producto" 
                      className="preview-image"
                    />
                  </div>
                </div>
              )}
            </div>

            <button className="btn-guardar" onClick={(e) => guardar(e)}>
              GUARDAR PRODUCTO
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CrearProducto