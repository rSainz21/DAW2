// =====================================================================
// interfaz.js  ·  Pinta las vistas y gestiona los eventos. NO hace fetch.
// =====================================================================
import {
    haySesion, obtenerUsuario, iniciarSesionAsync, cerrarSesionAsync, recuperarSesionAsync,
    obtenerProductosAsync,
    obtenerProductosAdminAsync, crearProductoAsync, modificarProductoAsync, eliminarProductoAsync,
    obtenerUsuariosAsync, cambiarEstadoUsuarioAsync, eliminarUsuarioAsync
} from './negocio.js';

// ---------- Variables del módulo ----------
const contenido = document.getElementById('contenido');   // aquí se pintan TODAS las vistas
let categorias = [];                                        // para el filtro del catálogo


// =====================================================================
// ZONA DE INFORMACIÓN
// =====================================================================
function mostrarInformacion(mensaje) {
    document.getElementById('texto-informacion').textContent = mensaje;
}

function limpiarInformacion() {
    document.getElementById('texto-informacion').textContent = '';
}

// Para todos los catch: enseña el mensaje y repinta la cabecera
// (si el error fue un 401, negocio ya borró la sesión)
function mostrarError(error) {
    mostrarInformacion(error.message);
    actualizarCabecera();
}


// =====================================================================
// CABECERA: qué botones se ven según quién haya entrado
// =====================================================================
function actualizarCabecera() {
    let usuario = obtenerUsuario();
    let esAdmin = haySesion() && usuario.tipo === 'administrador';
    let esCliente = haySesion() && usuario.tipo === 'cliente';

    document.getElementById('usuario-anonimo').hidden = haySesion();
    document.getElementById('usuario-autenticado').hidden = !haySesion();
    document.getElementById('menu-admin').hidden = !esAdmin;
    document.getElementById('menu-cliente').hidden = !esCliente;

    if (haySesion()) {
        document.getElementById('datos-usuario').textContent = usuario.nombre;
    } else {
        document.getElementById('datos-usuario').textContent = '';
    }
}


// =====================================================================
// ARRANQUE (lo único que se exporta)
// =====================================================================
export async function iniciarInterfaz() {
    // OJO: () => mostrarCatalogo('')  y no  mostrarCatalogo  (si no, recibe el evento)
    document.getElementById('btn-catalogo').addEventListener('click', () => mostrarCatalogo(''));
    document.getElementById('btn-login').addEventListener('click', mostrarLogin);
    document.getElementById('btn-logout').addEventListener('click', cerrarSesion);
    document.getElementById('btn-admin-productos').addEventListener('click', mostrarProductosAdmin);
    document.getElementById('btn-admin-usuarios').addEventListener('click', mostrarUsuariosAdmin);
    document.getElementById('btn-limpiar').addEventListener('click', limpiarInformacion);

    try {
        await recuperarSesionAsync();          // ¿había sesión guardada? ¿sigue valiendo?
    } catch (error) {
        mostrarInformacion(error.message);
    }
    actualizarCabecera();
    mostrarCatalogo('');
}


// =====================================================================
// AYUDANTES PARA TABLAS Y FORMULARIOS
// =====================================================================

// Crea <div class="fila"> con un <div> (celda) por cada texto del array
function crearFila(textos) {
    let fila = document.createElement('div');
    fila.classList.add('fila');
    for (let i in textos) {
        let celda = document.createElement('div');
        celda.textContent = textos[i];
        fila.appendChild(celda);
    }
    return fila;
}

// Crea un <button type="button"> con su texto y su función
function crearBoton(texto, funcion) {
    let boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = texto;
    boton.addEventListener('click', funcion);
    return boton;
}

// Añade al formulario un <label> y un <input> enlazados por id
function crearCampo(formulario, etiqueta, id, tipo, valor) {
    let label = document.createElement('label');
    label.htmlFor = id;
    label.textContent = etiqueta;

    let input = document.createElement('input');
    input.id = id;
    input.type = tipo;
    input.value = valor;

    formulario.appendChild(label);
    formulario.appendChild(input);
    return input;                              // lo devolvemos por si hay que tocarle algo más
}


// =====================================================================
// VISTA 1: CATÁLOGO (público) con filtro por categoría
// =====================================================================
async function mostrarCatalogo(categoria) {
    let productos;
    try {
        productos = await obtenerProductosAsync(categoria);
    } catch (error) {
        mostrarError(error);
        return;
    }

    // Las categorías se sacan solo del listado COMPLETO
    if (categoria === '') {
        categorias = [];
        for (let i in productos) {
            if (!categorias.includes(productos[i].categoria)) {
                categorias.push(productos[i].categoria);
            }
        }
    }

    contenido.innerHTML = '';                  // SPA: vaciamos y pintamos la vista nueva

    let titulo = document.createElement('h1');
    titulo.textContent = 'Catálogo de productos';
    contenido.appendChild(titulo);

    // --- <select> de categorías ---
    let selector = document.createElement('select');
    let opcionTodas = document.createElement('option');
    opcionTodas.value = '';
    opcionTodas.textContent = 'Todas las categorías';
    selector.appendChild(opcionTodas);
    for (let i in categorias) {
        let opcion = document.createElement('option');
        opcion.value = categorias[i];
        opcion.textContent = categorias[i];
        selector.appendChild(opcion);
    }
    selector.value = categoria;                // deja marcada la elegida
    selector.addEventListener('change', () => mostrarCatalogo(selector.value));
    contenido.appendChild(selector);

    // --- la tabla ---
    let tabla = document.createElement('div');
    tabla.classList.add('tabla');
    tabla.id = 'tabla-catalogo';
    tabla.appendChild(crearFila(['ID', 'Nombre', 'Categoría', 'Precio']));   // fila de cabecera
    for (let i in productos) {
        let p = productos[i];
        tabla.appendChild(crearFila([p.productoId, p.nombre, p.categoria, `${p.precio} €`]));
    }
    contenido.appendChild(tabla);
}


// =====================================================================
// VISTA 2: LOGIN / LOGOUT
// =====================================================================
function mostrarLogin() {
    contenido.innerHTML = '';

    let titulo = document.createElement('h1');
    titulo.textContent = 'Iniciar sesión';
    contenido.appendChild(titulo);

    let formulario = document.createElement('form');
    let inputUsuario = crearCampo(formulario, 'Usuario', 'login-username', 'text', '');
    let inputPassword = crearCampo(formulario, 'Contraseña', 'login-password', 'password', '');
    inputUsuario.required = true;
    inputPassword.required = true;

    let botonEntrar = document.createElement('button');
    botonEntrar.type = 'submit';               // submit: el navegador comprueba los required
    botonEntrar.textContent = 'Entrar';
    formulario.appendChild(botonEntrar);

    formulario.addEventListener('submit', async (evento) => {
        evento.preventDefault();               // ¡sin esto la página se recarga!
        try {
            let usuario = await iniciarSesionAsync(inputUsuario.value, inputPassword.value);
            mostrarInformacion(`Bienvenido, ${usuario.nombre}`);
            actualizarCabecera();
            mostrarCatalogo('');
        } catch (error) {
            mostrarInformacion(error.message); // el formulario se queda como está
        }
    });

    contenido.appendChild(formulario);
}

async function cerrarSesion() {
    await cerrarSesionAsync();
    mostrarInformacion('Sesión cerrada');
    actualizarCabecera();
    mostrarCatalogo('');
}


// =====================================================================
// VISTA 3: ADMINISTRAR PRODUCTOS (listado + nuevo + editar + eliminar)
// =====================================================================
async function mostrarProductosAdmin() {
    let productos;
    try {
        productos = await obtenerProductosAdminAsync();
    } catch (error) {
        mostrarError(error);
        return;
    }

    contenido.innerHTML = '';

    let titulo = document.createElement('h1');
    titulo.textContent = 'Administrar productos';
    contenido.appendChild(titulo);

    contenido.appendChild(crearBoton('Nuevo producto', () => mostrarFormularioProducto(null)));

    let tabla = document.createElement('div');
    tabla.classList.add('tabla');
    tabla.id = 'tabla-productos-admin';
    tabla.appendChild(crearFila(['ID', 'Nombre', 'Categoría', 'Precio', 'Stock', 'Activo', 'Acciones']));

    for (let i in productos) {
        let producto = productos[i];          // let dentro del bucle: cada botón recuerda SU producto
        let fila = crearFila([
            producto.productoId,
            producto.nombre,
            producto.categoria,
            `${producto.precio} €`,
            producto.stock,
            producto.activo ? 'Sí' : 'No'
        ]);

        // Última celda: los botones
        let celdaBotones = document.createElement('div');
        celdaBotones.appendChild(crearBoton('Editar', () => mostrarFormularioProducto(producto)));
        celdaBotones.appendChild(crearBoton('Eliminar', () => eliminarProducto(producto)));
        fila.appendChild(celdaBotones);

        tabla.appendChild(fila);
    }
    contenido.appendChild(tabla);
}

// producto === null  → modo CREAR
// producto = {...}   → modo EDITAR (campos rellenos)
function mostrarFormularioProducto(producto) {
    let esNuevo = producto === null;
    contenido.innerHTML = '';

    let titulo = document.createElement('h1');
    titulo.textContent = esNuevo ? 'Nuevo producto' : `Editar producto ${producto.productoId}`;
    contenido.appendChild(titulo);

    // Valores iniciales: vacíos si es nuevo, los del producto si editamos
    let valores = { nombre: '', descripcion: '', precio: '', stock: '', categoria: '' };
    if (!esNuevo) {
        valores = producto;
    }

    let formulario = document.createElement('form');
    let inputNombre = crearCampo(formulario, 'Nombre *', 'prod-nombre', 'text', valores.nombre);
    let inputDescripcion = crearCampo(formulario, 'Descripción *', 'prod-descripcion', 'text', valores.descripcion);
    let inputPrecio = crearCampo(formulario, 'Precio *', 'prod-precio', 'number', valores.precio);
    let inputStock = crearCampo(formulario, 'Stock *', 'prod-stock', 'number', valores.stock);
    let inputCategoria = crearCampo(formulario, 'Categoría *', 'prod-categoria', 'text', valores.categoria);
    inputNombre.required = true;
    inputDescripcion.required = true;
    inputPrecio.required = true;
    inputPrecio.step = '0.01';                 // permite decimales
    inputStock.required = true;
    inputCategoria.required = true;

    // "Activo" solo tiene sentido al editar
    let inputActivo = null;
    if (!esNuevo) {
        inputActivo = crearCampo(formulario, 'Activo', 'prod-activo', 'checkbox', '');
        inputActivo.checked = producto.activo;
    }

    let botonGuardar = document.createElement('button');
    botonGuardar.type = 'submit';
    botonGuardar.textContent = 'Guardar';
    formulario.appendChild(botonGuardar);
    formulario.appendChild(crearBoton('Cancelar', mostrarProductosAdmin));

    formulario.addEventListener('submit', async (evento) => {
        evento.preventDefault();

        // Montamos el objeto JSON que espera la API (los números con Number)
        let datos = {
            nombre: inputNombre.value,
            descripcion: inputDescripcion.value,
            precio: Number(inputPrecio.value),
            stock: Number(inputStock.value),
            categoria: inputCategoria.value
        };

        try {
            if (esNuevo) {
                let creado = await crearProductoAsync(datos);
                mostrarInformacion(`Producto ${creado.productoId} creado`);
            } else {
                datos.activo = inputActivo.checked;
                await modificarProductoAsync(producto.productoId, datos);
                mostrarInformacion(`Producto ${producto.productoId} modificado`);
            }
            mostrarProductosAdmin();           // volvemos al listado (con datos nuevos del servidor)
        } catch (error) {
            mostrarError(error);               // el formulario NO se borra
        }
    });

    contenido.appendChild(formulario);
}

async function eliminarProducto(producto) {
    try {
        await eliminarProductoAsync(producto.productoId);     // devuelve 204, sin cuerpo
        mostrarInformacion(`Producto "${producto.nombre}" eliminado`);
        mostrarProductosAdmin();                             // repintamos la tabla
    } catch (error) {
        mostrarError(error);
    }
}


// =====================================================================
// VISTA 4: ADMINISTRAR USUARIOS (listado + activar/desactivar + eliminar)
// =====================================================================
async function mostrarUsuariosAdmin() {
    let usuarios;
    try {
        usuarios = await obtenerUsuariosAsync();
    } catch (error) {
        mostrarError(error);
        return;
    }

    contenido.innerHTML = '';

    let titulo = document.createElement('h1');
    titulo.textContent = 'Administrar usuarios';
    contenido.appendChild(titulo);

    let tabla = document.createElement('div');
    tabla.classList.add('tabla');
    tabla.id = 'tabla-usuarios-admin';
    tabla.appendChild(crearFila(['ID', 'Usuario', 'Nombre', 'Tipo', 'Activo', 'Acciones']));

    for (let i in usuarios) {
        let u = usuarios[i];
        let fila = crearFila([u.usuarioId, u.username, u.nombre, u.tipo, u.activo ? 'Sí' : 'No']);

        let celdaBotones = document.createElement('div');
        let textoEstado = u.activo ? 'Desactivar' : 'Activar';
        celdaBotones.appendChild(crearBoton(textoEstado, () => cambiarEstadoUsuario(u)));
        celdaBotones.appendChild(crearBoton('Eliminar', () => eliminarUsuario(u)));
        fila.appendChild(celdaBotones);

        tabla.appendChild(fila);
    }
    contenido.appendChild(tabla);
}

async function cambiarEstadoUsuario(u) {
    try {
        await cambiarEstadoUsuarioAsync(u.usuarioId, !u.activo);   // le mandamos lo contrario
        mostrarInformacion(`Usuario ${u.username} ${u.activo ? 'desactivado' : 'activado'}`);
        mostrarUsuariosAdmin();
    } catch (error) {
        mostrarError(error);
    }
}

async function eliminarUsuario(u) {
    try {
        await eliminarUsuarioAsync(u.usuarioId);
        mostrarInformacion(`Usuario ${u.username} eliminado`);
        mostrarUsuariosAdmin();
    } catch (error) {
        mostrarError(error);
    }
}
