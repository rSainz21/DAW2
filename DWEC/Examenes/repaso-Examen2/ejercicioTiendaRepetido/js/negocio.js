'use strict';
//negocio.js Repaso numero 3 logica de negocio y cominicacion con la api
//CONFIGURACION
const URL_BASE='http://localhost:8000';

//------------FUNCIONES AUXILIARES (PRIVADAS)-----------------
function obtenerMensajeError(datos){
    if(datos===null||datos.detail===undefined){
        return 'sin mas informacion'
    }
    return datos.detail;
}

function interpretarErrorHttp(codigo,datos){
    let mensaje;
    switch(codigo){
        case 400:
            mensaje='Peticion incorrecta';
            break;
        case 401:
            mensaje='No autenticado';
            break;
        case 403:
            mensaje='No tienes permiso';
            break;
        case 404:
            mensaje='No encontrado';
            break;
        case 422:
            mensaje='Datos no validos';
            break;
        defaul:
            mensaje='Error del servidor';
    }
    return `${mensaje} (${codigo}):
    ${obtenerMensajeError(datos)}`;
}

async function procesarRespuesta(respuesta) {
    if(respuesta.ok){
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

export async function obtenerProductosAsync(categoria){
    let url=`${URL_BASE}/productos`;
    if(categoria!==''){
        url=`${url}?categoria=${categoria}`;
    }
    let respuesta;
    try{
        respuesta=await fetch(url);
    }catch(error){
        throw new Error('No se puede conectar con el servidor');
    }
    return await procesarRespuesta(respuesta);
}

export async function obtenerProductoAsync(productoId){
    let respuesta;
    try{
        respuesta=await fetch(`${URL_BASE}/productos/${productoId}`);
    }catch(error){
        throw new Error('No se puede conectar copn el servidor');
    }
    return await procesarRespuesta(respuesta);
}
