'use strict';
//negocio.js Repaso numero 3 logica de negocio y cominicacion con la api
//CONFIGURACION
const URL_BASE='http://localhost:8000';
let token=null;
let usuarioActual=null;

//------------FUNCIONES AUXILIARES (PRIVADAS)-----------------
function obtenerMensajeError(datos){
    if(datos===null||datos.detail===undefined){
        return 'sin mas informacion'
    }
    if(typeof datos.detail==='string'){
        return datos.detail;
    }
    let mensaje='';
    for(let i in datos.detail){
        let error=datos.detail[i];
        let campo=error.loc[error.loc.length-1];
        mensaje+=`${campo}: ${error.msg}.`;
    }
    return mensaje;
}

function interpretarErrorHttp(codigo,datos){
    let mensaje;
    switch(codigo){
        case 400:
            mensaje='la peticion es incorreta';
            break;
        case 401:
            mensaje='no estas autenticado bro';
            break;
        case 403:
            mensaje='no tienes permiso manin';
            break;
        case 404:
            mensaje='no lo he encontrao';
            break;
        case 422:
            mensaje='los datos no valen';
            break;
        defaul:
            mensaje='Error del servidor';
    }
    return `${mensaje} (${codigo}):
    ${obtenerMensajeError(datos)}`;
}

async function procesarRespuesta(respuesta) {
    if(respuesta.ok){
       if(respuesta.status===204){
        return null;
       }
       return await respuesta.json();
    }
    let datos=null;
    try{
        datos=await respuesta.json();
    }catch(error){
        datos=null;
    }
    throw new Error(interpretarErrorHttp(respuesta.status,datos));
}

async function peticionAsync(metodo, ruta, datos){
    let opciones={
        method:metodo,
        headers: {}
    };
    if(datos!==undefined){
        opciones.headers['Content-Type']='application/json';
        opciones.body=JSON.stringify(datos);
    }
    if(token!==null){
        opciones.headers['Authorization']=`Bearer ${token}`;
    }

    let respuesta;
    try{
        respuesta=await fetch(`${URL_BASE}${ruta}`, opciones);
    }catch(error){
        throw new Error('No se puede conectar con el servidor');
    }
    if(respuesta.status===401){
        borrarSesion();
    }
    return await procesarRespuesta(respuesta);
}

function guardarSesion(nuevoToken, nuevoUsuario){
    token=nuevoToken;
    usuarioActual=nuevoUsuario;
    sessionStorage.setItem('token',token);
    sessionStorage.setItem('usuario',JSON.stringify(usuarioActual));
}

function cargarSesion(){
    token=sessionStorage.getItem('token');
    let textoUsuario=sessionStorage.getItem('usuario');
    if(textoUsuario!==null){
        usuarioActual=JSON.parse(textoUsuario);
    }
}

function borrarSesion(){
    token=null;
    usuarioActual=null;
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('usuario');
}

export async function obtenerProductosAsync(categoria){
    let ruta='/productos';
    if(categoria!==''){
        ruta=`${ruta}?categoria=${categoria}`;
    }
    return await peticionAsync('GET', ruta);
}

export async function obtenerProductoAsync(productoId){
    return await peticionAsync('GET',`/productos/${productoId}`);
}

export async function registrarUsuarioAsync(usuario){
    return await peticionAsync('POST','/usuarios',usuario);
}

export function haySesion(){
    return token!==null;
}

export function obtenerUsuarioActual(){
    return usuarioActual;
}

export async function iniciarSesionAsync(username, password){
    let datos=await peticionAsync('POST','/auth/login', {username: username, password: password});
    guardarSesion(datos.access_token, {
        usuarioId: datos.usuarioId,
        username: datos.username,
        tipo: datos.tipo,
        nombre: datos.nombre
    });
    return usuarioActual;
}

export async function cerrarSesionAsync(){
    try{
        await peticionAsync('POST','/auth/logout');
    }catch(error){
        borrarSesion();
        throw error;
    }
    borrarSesion();
}

export async function obtenerPerfilAsync(){
    return await peticionAsync('GET','/usuarios/me');
}

export async function recuperarSesionAsync(){
    cargarSesion();
    if(token!==null){
        await obtenerPerfilAsync();
    }
}

export async function modificarPerfilAsync(datosPerfil){
    let usuario=await peticionAsync('PUT', '/usuarios/me', datosPerfil);
    usuarioActual.nombre=usuario.nombre;
    guardarSesion(token, usuarioActual);
    return usuario;
}


