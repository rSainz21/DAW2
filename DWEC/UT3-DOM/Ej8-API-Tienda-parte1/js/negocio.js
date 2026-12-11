'use strict';
const url_base= 'http://127.0.0.1:8000';

async function peticion(metodo, ruta, cuerpo=null){
    let opciones= {method: metodo, headers: {} };

    if (cuerpo !== null){
        opciones.headers['Content-Type']='application/json';
        opciones.body=JSON.stringify(cuerpo);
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

export async function obtenerProducto(productoId){
    return await peticion('GET', `/productos/${productoId}`);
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


