import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import ProductosService from '../Servicios/ProductosService';

export const ActualizarProductos = () => {
  const { id } = useParams();
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagen, setImagen] = useState(null);
  const [nombreArchivo, setNombreArchivo] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [imagenExistente, setImagenExistente] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    console.log('ID desde URL:', id);
    
    // Validar que el ID existe y es válido
    if (!id || id === 'null' || id === 'undefined') {
      console.error('ID no válido:', id);
      setError('ID del producto no válido');
      setCargando(false);
      return;
    }
    
    cargarProducto();
  }, [id]);

  const cargarProducto = async () => {
    try {
      setCargando(true);
      setError("");
      console.log('Cargando producto con ID:', id);
      
      // Validación adicional del ID
      if (!id) {
        throw new Error('ID no disponible');
      }

      const response = await ProductosService.recuperarPorId(id);
      console.log('Respuesta completa:', response);
      console.log('Datos del producto:', response.data);
      
      if (!response || !response.data) {
        throw new Error('Respuesta vacía del servidor');
      }
      
      let producto;
      if (Array.isArray(response.data) && response.data.length > 0) {
        producto = response.data[0];
      } else if (typeof response.data === 'object') {
        producto = response.data;
      } else {
        throw new Error('Formato de respuesta inválido');
      }
      
      if (!producto.id) {
        throw new Error('Producto no encontrado en la respuesta');
      }
      
      setNombre(producto.nombre || "");
      setPrecio(producto.precio ? producto.precio.toString() : "");
      setDescripcion(producto.descripcion || "");
      setImagenExistente(producto.imagenUrl || producto.imagen || "");
      
    } catch (error) {
      console.error('Error detallado al cargar producto:', error);
      setError(`Error al cargar los datos del producto: ${error.message}`);
    } finally {
      setCargando(false);
    }
  };

  const guardar = async (e) => {
    e.preventDefault();
    setError("");

    // Validar que el ID esté disponible
    if (!id) {
      setError('ID del producto no disponible');
      return;
    }

    if (!nombre || !precio || !descripcion) {
      setError('Por favor completa todos los campos requeridos');
      return;
    }

    try {
      const ProductoDto = new FormData();
      
      // Añadir todos los campos al FormData
      ProductoDto.append('id', id);
      ProductoDto.append('nombre', nombre);
      ProductoDto.append('precio', parseFloat(precio));
      ProductoDto.append('descripcion', descripcion);

      if (imagen) {
        ProductoDto.append('img', imagen);
      }

      console.log('Enviando datos con ID:', id);
      
      // Verificar el servicio de actualización
      await ProductosService.actualizar(ProductoDto);
      alert('Producto actualizado correctamente');
      navigate("/listar productos");
    } catch (error) {
      console.error('Error completo al actualizar producto:', error);
      
      // Mostrar más detalles del error
      if (error.response) {
        console.error('Respuesta del error:', error.response);
        setError(`Error del servidor: ${error.response.status} - ${error.response.data?.message || 'Error desconocido'}`);
      } else if (error.request) {
        setError('No se pudo conectar con el servidor');
      } else {
        setError(`Error: ${error.message}`);
      }
    }
  };

  const manejardorDeCambioDeImagen = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Por favor selecciona un archivo de imagen válido');
        return;
      }
      
      setImagen(file);
      setNombreArchivo(file.name);

      const imageUrl = URL.createObjectURL(file);
      setPreviewUrl(imageUrl);
      setError(""); // Limpiar error si había uno anterior
    } else {
      setImagen(null);
      setNombreArchivo("");
      setPreviewUrl("");
    }
  };

  const limpiarImagen = () => {
    setImagen(null);
    setNombreArchivo("");
    setPreviewUrl("");
    const fileInput = document.getElementById('file-input');
    if (fileInput) fileInput.value = '';
  };

  if (cargando) {
    return (
      <div className="crear-producto-container">
        <div className="cargando">Cargando...</div>
      </div>
    );
  }

  if (error && !cargando) {
    return (
      <div className="crear-producto-container">
        <div className="error-container">
          <div className="error-message">{error}</div>
          <button 
            className="btn-volver"
            onClick={() => navigate("/listar productos")}
          >
            Volver a la lista
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="crear-producto-container">
      <div className="crear-producto-card">
        <div className="crear-producto-header">
          <h2 className="crear-producto-title">ACTUALIZAR PRODUCTO</h2>
          <div className="producto-id">ID: {id}</div>
        </div>
        
        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}
        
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
              
              {imagenExistente && !previewUrl && (
                <div className="image-preview-container">
                  <h4 className="preview-title">Imagen actual:</h4>
                  <div className="image-preview">
                    <img
                      src={imagenExistente}
                      alt="Imagen actual del producto"
                      className="preview-image"
                      onError={(e) => {
                        console.error('Error cargando imagen existente:', imagenExistente);
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                </div>
              )}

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

              {previewUrl && (
                <div className="image-preview-container">
                  <h4 className="preview-title">Nueva imagen:</h4>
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

            <div className="button-group">
              <button 
                type="button" 
                className="btn-cancelar"
                onClick={() => navigate("/listar productos")}
              >
                CANCELAR
              </button>
              <button 
                className="btn-guardar" 
                onClick={(e) => guardar(e)}
                disabled={!id} // Deshabilitar si no hay ID
              >
                ACTUALIZAR PRODUCTO
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    )
}

export default ActualizarProductos
