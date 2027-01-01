'use strict';
<<<<<<< HEAD
import { obtenerProductos, obtenerProducto, registrarUsuarioAsync } from "./negocio";
=======
import { obtenerProductosAsync, obtenerProductoAsync, registrarUsuarioAsync } from './negocio.js';
>>>>>>> 1a5a8c418f9882f3123635ec20e9c66bb8c9b626

function mostrarInformacion(mensaje) {
    document.getElementById('texto-informacion').textContent = mensaje;
}

function limpiarInformacion() {
    document.getElementById('texto-informacion').textContent = '';
}

export function iniciarInterfaz() {
    document.getElementById('btn-limpiar').addEventListener('click', limpiarInformacion);

    document.getElementById('btn-catalogo').addEventListener('click', () => mostrarCatalogo('')); 

    document.getElementById('btn-registro').addEventListener('click', mostrarRegistro);  

    mostrarCatalogo('');                                                                 
}


let contenido = document.getElementById('contenido');

let categorias = [];                                                

async function mostrarCatalogo(categoria) {
    let productos;
    try {
        // await: esperamos a que llegue la respuesta del servidor
        productos = await obtenerProductosAsync(categoria);
    } catch (error) {
        // Si algo falla, lo mostramos y no pintamos nada nuevo
        mostrarInformacion(error.message);
        return;
    }

    // Solo con el listado completo (sin filtro) calculamos las categorías  
    if (categoria === '') {                                                 
        categorias = [];                                                   
        for (let i in productos) {                                          
            if (!categorias.includes(productos[i].categoria)) {            
                categorias.push(productos[i].categoria);                
            }                                          
        }                             
    }                                               

    // 1. Título y filtro: los escribimos directamente en "contenido".
    contenido.innerHTML = '<h2>Catálogo de productos</h2>';

    // --- Filtro por categoría ---------------------------------------- 
    // Vamos sumando una <option> por categoría a un texto
    let opciones = '<option value="">Todas</option>';               
    for (let i in categorias) {                            
        opciones += `<option value="${categorias[i]}">${categorias[i]}</option>`;   
    }                                                                       

    let filtro = document.createElement('div');                             
    filtro.innerHTML = `
        <label for="filtro-categoria">Categoría: </label>
        <select id="filtro-categoria">${opciones}</select>
    `;                                                                      
    contenido.appendChild(filtro);                                         

    // Montamos todas las filas en un texto
    let filas = '';
    for (let i in productos) {
        let producto = productos[i];
        filas += `
            <div class="fila">
                <div>${producto.productoId}</div>
                <div>${producto.nombre}</div>
                <div>${producto.categoria}</div>
                <div>${producto.precio.toFixed(2)} €</div>
                <div><button type="button" id="ver-${producto.productoId}">Ver</button></div>
            </div>
        `;
    }

    let tabla = document.createElement('div');
    tabla.className = 'tabla';
    tabla.id = 'tabla-catalogo';
    // Cabecera + filas de golpe (el CSS pone en negrita la primera fila)
    tabla.innerHTML = `
        <div class="fila">
            <div>ID</div>
            <div>Nombre</div>
            <div>Categoría</div>
            <div>Precio</div>
            <div>Acciones</div>
        </div>
        ${filas}
    `;
    contenido.appendChild(tabla);

    // 2. Eventos: ahora que el HTML ya está en la página
    let selector = document.getElementById('filtro-categoria');            
    // Dejamos marcada la categoría que se está viendo
    selector.value = categoria;                                             
    // Al cambiar de categoría hacemos una petición nueva al servidor
    selector.addEventListener('change', () => mostrarCatalogo(selector.value));   

    // Un evento por botón Ver: cada botón tiene id "ver-" + su productoId  
    for (let i in productos) {                                              
        let producto = productos[i];                                        
        document.getElementById(`ver-${producto.productoId}`)               
            .addEventListener('click', () => mostrarProducto(producto.productoId));  
    }                                                                      
}

// Pide un producto al servidor y lo muestra en un formulario de solo lectura
async function mostrarProducto(productoId) {
    let producto;
    try {
        producto = await obtenerProductoAsync(productoId);
    } catch (error) {
        mostrarInformacion(error.message);
        return;
    }

    // "activo" es true/false: lo enseñamos como Sí/No
    let activo = 'No';
    if (producto.activo) {
        activo = 'Sí';
    }

    contenido.innerHTML = '<h2>Detalle del producto</h2>';

    // Un solo createElement: el formulario. Todo lo de dentro con innerHTML.
    // readonly: se ve, pero no se puede modificar.
    let formulario = document.createElement('form');
    formulario.innerHTML = `
        <label for="producto-id">Identificador</label>
        <input id="producto-id" value="${producto.productoId}" readonly>

        <label for="producto-nombre">Nombre</label>
        <input id="producto-nombre" value="${producto.nombre}" readonly>

        <label for="producto-descripcion">Descripción</label>
        <input id="producto-descripcion" value="${producto.descripcion}" readonly>

        <label for="producto-precio">Precio (€)</label>
        <input id="producto-precio" value="${producto.precio}" readonly>

        <label for="producto-stock">Stock</label>
        <input id="producto-stock" value="${producto.stock}" readonly>

        <label for="producto-categoria">Categoría</label>
        <input id="producto-categoria" value="${producto.categoria}" readonly>

        <label for="producto-fecha">Fecha de alta</label>
        <input id="producto-fecha" value="${producto.fechaAlta}" readonly>

        <label for="producto-activo">Activo</label>
        <input id="producto-activo" value="${activo}" readonly>

        <button type="button" id="btn-volver">Volver al catálogo</button>
    `;
    contenido.appendChild(formulario);

    // Evento del botón, cuando ya está en la página
    document.getElementById('btn-volver').addEventListener('click', () => mostrarCatalogo(''));
}


// Pinta el formulario de registro (no llama al servidor hasta enviarlo)
function mostrarRegistro() {
    contenido.innerHTML = '<h2>Registro de usuario</h2>';

    // Un solo createElement: el formulario. Los * marcan los obligatorios.
    // required: el navegador no deja enviar el campo vacío.
    let formulario = document.createElement('form');
    formulario.innerHTML = `
        <label for="registro-username">Nombre de usuario *</label>
        <input type="text" id="registro-username" required>

        <label for="registro-password">Contraseña *</label>
        <input type="password" id="registro-password" required>

        <label for="registro-nombre">Nombre *</label>
        <input type="text" id="registro-nombre" required>

        <label for="registro-email">Correo electrónico *</label>
        <input type="email" id="registro-email" required>

        <label for="registro-telefono">Teléfono</label>
        <input type="tel" id="registro-telefono">

        <label for="registro-direccion">Dirección</label>
        <input type="text" id="registro-direccion">

        <button type="submit">Registrarse</button>
        <button type="button" id="btn-cancelar">Cancelar</button>
    `;
    contenido.appendChild(formulario);

    // Eventos, cuando el formulario ya está en la página
    document.getElementById('btn-cancelar').addEventListener('click', () => mostrarCatalogo(''));

    // Al enviar: evitamos que el navegador recargue la página y mandamos los datos
    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();
        enviarRegistro();
    });
}

// Recoge los datos del formulario y los manda al servidor
async function enviarRegistro() {
    // Los opcionales vacíos se mandan como null (sin valor)
    let telefono = document.getElementById('registro-telefono').value;
    if (telefono === '') {
        telefono = null;
    }
    let direccion = document.getElementById('registro-direccion').value;
    if (direccion === '') {
        direccion = null;
    }

    // Objeto JSON con los nombres que espera la API
    let datosUsuario = {
        username: document.getElementById('registro-username').value,
        password: document.getElementById('registro-password').value,
        nombre: document.getElementById('registro-nombre').value,
        email: document.getElementById('registro-email').value,
        telefono: telefono,
        direccion: direccion
    };

    try {
        let usuarioCreado = await registrarUsuarioAsync(datosUsuario);
        mostrarInformacion(`Usuario "${usuarioCreado.username}" registrado correctamente`);
        // Registro correcto: volvemos al catálogo
        await mostrarCatalogo('');
    } catch (error) {
        // No tocamos el formulario: los datos siguen ahí para corregirlos
        mostrarInformacion(error.message);
    }
}