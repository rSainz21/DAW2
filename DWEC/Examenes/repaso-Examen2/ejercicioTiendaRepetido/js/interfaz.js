'use strict';
import {
    obtenerProductosAsync, obtenerProductoAsync, registrarUsuarioAsync, haySesion,
    obtenerUsuarioActual, iniciarSesionAsync, cerrarSesionAsync, recuperarSesionAsync,
    obtenerPerfilAsync, modificarPerfilAsync
} from "./negocio.js";
//Repaso numero 3 para el examen - Eventos, navegacion y DOM
//------------VARIABLES---------------
const contenido = document.getElementById('contenido');
let categorias = [];
//campos del forumario de registro
const CAMPOS_REGISTRO = {
    username: { texto: 'Nombre de usuario', tipo: 'text', obligatorio: true },
    password: { texto: 'Contraseña', tipo: 'password', obligatorio: true },
    nombre: { texto: 'Nombre', tipo: 'text', obligatorio: true },
    email: { texto: 'Correo electrónico', tipo: 'email', obligatorio: true },
    telefono: { texto: 'Teléfono', tipo: 'tel', obligatorio: false },
    direccion: { texto: 'Dirección', tipo: 'text', obligatorio: false }
};

const CAMPOS_PERFIL={
    nombre: 'text',
    email: 'email',
    telefono: 'tel',
    direccion: 'text'
};

//muestras de los mensajes de informacion en el recuadro
//-------------MENSAJES DE INFORMACION-------
function mostrarInformacion(mensaje) {
    document.getElementById('texto-informacion').textContent = mensaje;
}

function limpiarInformacion() {
    document.getElementById('texto-informacion').textContent = '';
}

//Recoge los datos del forumario y los envia al server
async function enviarRegistro() {
    let usuario = {};
    for (let campo in CAMPOS_REGISTRO) {
        usuario[campo] = document.getElementById(`registro-${campo}`).value;
    }
    try {
        let creado = await registrarUsuarioAsync(usuario);
        mostrarInformacion(`Usuario "${creado.username}" registrado correctamente`);
        mostrarCatalogo('');
    } catch (error) {
        mostrarInformacion(error.message);
    }
}

function mostrarRegistro() {
    let campos = '';
    for (let campo in CAMPOS_REGISTRO) {
        let datos = CAMPOS_REGISTRO[campo];
        let asterisco = '';
        let obligatorio = '';
        if (datos.obligatorio) {
            asterisco = ' *';
            obligatorio = 'required';
        }
        campos += `
        <label for="registro-${campo}">${datos.texto}${asterisco}</label>
        <input id="registro-${campo}" type="${datos.tipo}" ${obligatorio}>`;
    }

    contenido.innerHTML = `
    <h1>Registro de usuario</h1>
    <form id="form-registro">
        ${campos}
        <button type="submit">Registrarse</button>
        <button type="button" id="btn-cancelar">Cancelar</button>
    </form>`;

    document.getElementById('btn-cancelar').addEventListener('click', () => mostrarCatalogo(''));
    //al enviar que no se recargue la pagina que se manden los datos
    document.getElementById('form-registro').addEventListener('submit', (evento) => {
        evento.preventDefault();
        enviarRegistro();
    });
}

//--------VISTA CATALOGO------------
async function mostrarCatalogo(categoria) {
    try {
        let productos = await obtenerProductosAsync(categoria);
        if (categoria === '') {
            categorias = [];
            for (let i in productos) {
                let encontrada = false;
                for (let j in categorias) {
                    if (categorias[j] === productos[i].categoria) {
                        encontrada = true;
                    }
                }
                if (!encontrada) {
                    categorias.push(productos[i].categoria);
                }
            }
        }
        let opciones = '<option value="">Todas</option>';
        for (let i in categorias) {
            let seleccionada = '';
            if (categorias[i] === categoria) {
                seleccionada = 'selected';
            }
            opciones += `<option value="${categorias[i]}"${seleccionada}>${categorias[i]}</option>`;

        }
        let filas = '';
        for (let i in productos) { //cabecera del forumario
            let producto = productos[i];
            filas += `
            <div class="fila">
                <div>${producto.nombre}</div>
                <div>${producto.categoria}</div>
                <div>${producto.precio}</div>
                <div><button type="button"
                id="ver-${producto.productoId}">Ver</button></div>
            </div>`;
        }

        contenido.innerHTML = `
        <h1>Catalogo de productos</h1>
        <div>
            <label for="filtro-categoria">Categoria:</label>
            <select id="filtro-categoria">${opciones}</select>
        <div class="tabla" id="tabla-catalogo">
            <div class="fila">
                <div>Nombre</div>
                <div>Categoria</div>
                <div>Precio</div>
                <div>Acciones</div>
            </div>
            ${filas}
        </div>`;

        let selector = document.getElementById('filtro-categoria');
        selector.addEventListener('change', () =>
            mostrarCatalogo(selector.value));

        for (let i in productos) {
            let producto = productos[i];
            document.getElementById(`ver-${producto.productoId}`)
                .addEventListener('click', () => mostrarProducto(producto.productoId));
        }

    } catch (error) {
        mostrarInformacion(error.message);
    }
}

//-----------------MOSTRAR PRODUCTO---------------
async function mostrarProducto(productoId) {
    try {
        let producto = await obtenerProductoAsync(productoId);

        let campos = '';
        for (let propiedad in producto) {
            campos += `
            <label for="producto-${propiedad}">${propiedad}</label>
            <input id="producto-${propiedad}" value="${producto[propiedad]}" readonly>`;
        }
        contenido.innerHTML = `
        <h1>${producto.nombre}</h1>
        <form>
            ${campos}
            <button type="button" id="btn-volver">Volver al catalogo</button>
        </form>`;
        document.getElementById('btn-volver').addEventListener('click', () => mostrarCatalogo(''));
    } catch (error) {
        mostrarInformacion(error.message);
    }
}

function actualizarCabecera() {
    let autenticado = haySesion();

    document.getElementById('usuario-anonimo').hidden = autenticado;
    document.getElementById('usuario-autenticado').hidden = !autenticado;
    document.getElementById('menu-cliente').hidden = !autenticado;

    if (autenticado) {
        document.getElementById('datos-usuario').textContent = obtenerUsuarioActual().nombre;
    } else {
        document.getElementById('datos-usuario').textContent = '';
    }
}

async function enviarLogin() {
    let username = document.getElementById('login-username').value;
    let password = document.getElementById('login-password').value;
    try {
        let usuario = await iniciarSesionAsync(username, password);
        actualizarCabecera();
        mostrarInformacion(`Bienvenido, ${usuario.nombre}`);
        mostrarCatalogo('');
    } catch (error) {
        mostrarInformacion(error.message);
    }
}

function mostrarLogin() {
    contenido.innerHTML = `
    <h1>Iniciar sesion</h1>
    <form id="form-login">
        <label for="login-username">Nombre de usuario *</label>
        <input id="login-username" required>
        <label for="login-password">Contraseña *</label>
        <input id="login-password" type="password" required>
        <button type="submit">Entrar</button>
        <button type="button" id="btn-cancelar">Cancelar</button>
    </form>`;

    document.getElementById('btn-cancelar').addEventListener('click', () => mostrarCatalogo(''));
    document.getElementById('form-login').addEventListener('submit', (evento) => {
        evento.preventDefault();
        enviarLogin();
    });
}

async function cerrarSesion() {
    try {
        await cerrarSesionAsync();
        mostrarInformacion('Sesion cerrado');
    } catch (error) {
        mostrarInformacion(error.message);
    }
    actualizarCabecera();
    mostrarCatalogo('');
}

async function guardarPerfil(){
    let datosPerfil={};
    for (let campo in CAMPOS_PERFIL){
        datosPerfil[campo]=document.getElementById(`perfil-${campo}`).value;
    }
    try{
        await modificarPerfilAsync(datosPerfil);
        actualizarCabecera();
        mostrarInformacion('Datos guardaos corretamente');
    }catch(error){
        mostrarInformacion(error.message);
        actualizarCabecera('');
    }
}


//----------ARRANQUE DE LA APP-----------------

export async function iniciarInterfaz() {
    document.getElementById('btn-limpiar').addEventListener('click', limpiarInformacion);
    document.getElementById('btn-catalogo').addEventListener('click', () => mostrarCatalogo(''));
    document.getElementById('btn-registro').addEventListener('click', mostrarRegistro);
    document.getElementById('btn-login').addEventListener('click', mostrarLogin);
    document.getElementById('btn-logout').addEventListener('click', cerrarSesion);

    try {
        await recuperarSesionAsync();
    } catch (error) {
        mostrarInformacion(error.message);
    }
    actualizarCabecera();
    //vista del catalogo al arrancar
    mostrarCatalogo('');
}



