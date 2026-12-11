import { llamadaApi } from "./negocio.js";

const contenido = document.getElementById("contenido")
const informacion = document.getElementById("informacion")
const textoInformacion = document.getElementById("texto-informacion");

export function iniciarInterfaz() {
    asignacionEventos()
}

function asignacionEventos() {
    const botonCatalogo = document.getElementById("btn-catalogo")
    const botonLimpiar = document.getElementById("btn-limpiar")
    const botonRegistrarse = document.getElementById("btn-registro")
    const botonIniciarSesion = document.getElementById("btn-login")

    botonCatalogo.addEventListener("click", mostrarCatalogo)

    botonLimpiar.addEventListener("click", limpiarInformacion)

    botonRegistrarse.addEventListener("click", registrarUsuario)
}

async function mostrarCatalogo() {
    limpiarContenido();
    const url = "http://127.0.0.1:8000/productos"

    try {
        const productos = await llamadaApi(url);

        let tabla = document.createElement("div");
        tabla.setAttribute("id", "tabla-catalogo");

        let filas = "";

        for (let producto of productos) {
            filas += `
                <div class="fila producto">
                    <div>${producto.productoId}</div>
                    <div>${producto.nombre}</div>
                    <div>${producto.categoria}</div>
                    <div>${producto.precio}€</div>
                    <div>${producto.stock}</div>
                    <div>${producto.activo ? "Activo" : "Inactivo"}</div>
                </div>
            `;
        }

        tabla.innerHTML = `
            <div class="fila">
                <div>Id</div>
                <div>Nombre</div>
                <div>Categoria</div>
                <div>Precio</div>
                <div>Stock</div>
                <div>Estado</div>
            </div>

            ${filas}
        `;

        const filasProducto = tabla.querySelectorAll(".producto");

        filasProducto.forEach((fila, index) => {
            fila.addEventListener("click", () => mostrarProducto(productos[index]));
        });

        contenido.appendChild(tabla);

    } catch (error) {
        mostrarInformacion(error.message);
    }
}

async function mostrarProducto(producto) {
    limpiarContenido()
    const url = "http://127.0.0.1:8000/productos/"+producto.productoId
    const respuesta = await llamadaApi(url)
    let formulario = document.createElement("form")
    formulario.innerHTML = `
        <label for="productoid">Id:</label>
        <input id="productoid" value="${producto.productoId}" readonly>

        <label for="productonombre">Nombre:</label>
        <input id="productonombre" value="${producto.nombre}" readonly>

        <label for="productocategoria">Categoría:</label>
        <input id="productocategoria" value="${producto.categoria}" readonly>

        <label for="productoprecio">Precio:</label>
        <input id="productoprecio" value="${producto.precio}" readonly>

        <label for="productostock">Stock:</label>
        <input id="productostock" value="${producto.stock}" readonly>

        <label for="productoestado">Estado:</label>
        <input id="productoestado" value="${producto.activo ? "Activo" : "Inactivo"}" readonly>
    `;

    contenido.appendChild(formulario)
}

function limpiarContenido() {
    contenido.innerHTML = "";
}

function mostrarInformacion(mensaje) {
    textoInformacion.textContent = mensaje;
}

function limpiarInformacion() {
    textoInformacion.textContent = "";
}

async function registrarUsuario() {
    limpiarContenido()
    const url = "http://127.0.0.1:8000/usuarios"
    try {
        
        let formulario = document.createElement("form")
        formulario.innerHTML = `
            <label for="username">Nombre de usuario:</label>
            <input id="username" name="username" type="text" required>

            <label for="password">Contraseña:</label>
            <input id="password" name="password" type="password" required>

            <label for="name">Nombre:</label>
            <input id="name" name="nombre" type="text" required>

            <label for="email">Correo electronico:</label>
            <input id="email" name="email" type="email" required>

            <label for="phone">Telefono:</label>
            <input id="phone" name="telefono" type="tel">


            <label for="address">Direccion:</label>
            <input id="address" name="direccion" type="text" value="" >

            <button id="btnsubmit" name="btnsubmit" type="submit">Registrar</button>
        `;
        contenido.appendChild(formulario)
        

        formulario.addEventListener("submit", async (evento) =>{
            evento.preventDefault()
            const formData = new FormData(formulario)
            const datos = Object.fromEntries(formData)
            console.log(formData)
            const respuesta = await llamadaApi(url,datos, "POST")
        })
        
        
        
    } catch (error) {
        mostrarInformacion(error.message);
    }

}