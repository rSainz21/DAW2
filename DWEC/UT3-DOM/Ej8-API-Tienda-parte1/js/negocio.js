'use strict';
const url_base = 'http://127.0.0.1:8000';

<<<<<<< HEAD
export async function obtenerProductos() {
    try {

        let url = `${url_base}/productos`;
        if (categoria !== '') {
            url = `${url}?categoria=${categoria}`;
        }
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Error http: ${response.status}`);
        }
        const data = await response.json();
        console.log('Datos recibidos: ', data);

    } catch (error) {

        console.error('Error al realizar la solicitud: ', error.message);
=======
async function peticion(metodo, ruta, cuerpo=null){
    let opciones= {method: metodo, headers: {} };

    if (cuerpo !== null){
        opciones.headers['Content-Type']='application/json';
        opciones.body=JSON.stringify(cuerpo);
>>>>>>> 1a5a8c418f9882f3123635ec20e9c66bb8c9b626
    }
    if(token !== null){
        opciones.headers['Authorization']=`Bearer ${token}`;
    }

    let respuesta;
    try{
        respuesta=await fetch(`${url_base}${ruta}`, opciones);
    }catch(error){
        throw new Error('No se puede conectar con el servidor');
    }
    return await procesarRespuesta(respuesta);
}

export async function obtenerProductos(categoria='') {
    let ruta = '/productos';

    if(categoria !== ''){
        ruta = `${ruta}?categoria=${categoria}`;
    }
    return await peticion('GET',ruta);
}

<<<<<<< HEAD
export async function obtenerProducto(productoId) {
    let respuesta = await fetch(`${url_base}/productos/${productoId}`);
    return await respuesta.json();
}

export async function registrarUsuarioAsync(datosUsuario) {
    let respuesta = await fetch(`${URL_BASE}/usuarios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosUsuario)
    });
    return await respuesta.json();
=======
export async function obtenerProducto(productoId){
    return await peticion('GET', `/productos/${productoId}`);
>>>>>>> 1a5a8c418f9882f3123635ec20e9c66bb8c9b626
}

export async function registrarUsuario(datosUsuario){
    return await peticion('POST', '/usuarios', datosUsuario);
}

export async function iniciarSesion(username, password){
    let datos=await peticion('POST', '/auth/login', {username, password});

}

export async function obtenerPerfil(){
    return await peticion('GET', '/usuarios/me');
}



async function procesarRespuesta(respuesta){
    
    if(respuesta.ok){
        return await respuesta.json();
    }

    let datos=null;
    try{
        datos=await respuesta.json();
    }catch(error){
        datos=null;
    }

    throw new Error(interpretarErrorHttp(respuesta.status, datos));
    
}


obtenerProductos();


