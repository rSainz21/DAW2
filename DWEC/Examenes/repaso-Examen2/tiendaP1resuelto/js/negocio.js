'use strict';
//negocio.js Repaso numero 3 logica de negocio y cominicacion con la api
//CONFIGURACION
const URL_BASE='http://localhost:8000';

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

export async function registrarUsuarioAsync(usuario){
    let respuesta;
    try{
        respuesta=await fetch(`${URL_BASE}/usuarios`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(usuario)
        });
    }catch(error){
        throw new Error('No se puede conectar con el servidor');
    }
    return await procesarRespuesta(respuesta);
}
