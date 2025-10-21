import axios from "axios";//ES EL COMPONENTE NECESARIO PARA HACER PUENTE A LA BASE DE DATOS DEL BACKEND

const DIRECCION_URL_BASE_CLIENTES = "http://localhost:8080/";

class ProductosService {//RECUPERA LOS DATOS DE LA BASE DE DATOS

    recuperarProductos() {
        return axios.get(DIRECCION_URL_BASE_CLIENTES + "recuperarProductos");
    }

    crear(ProductoDto) {
        return axios.post(DIRECCION_URL_BASE_CLIENTES + "crearProducto", ProductoDto);
    }

    recuperarPorId(idProducto) {
        return axios.get(DIRECCION_URL_BASE_CLIENTES + "recuperarProductoPorId/" + idProducto);
    }

    actualizar(ProductoDto) {
        return axios.put(DIRECCION_URL_BASE_CLIENTES + "actualizarProducto", ProductoDto);
    }

    borrar(idProducto) {
        return axios.delete(DIRECCION_URL_BASE_CLIENTES + "borrarProducto/" + idProducto);
    }

}

export default new ProductosService();
