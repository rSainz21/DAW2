'use strict';
const url_base= 'http://127.0.0.1:8000';

export async function obtenerProductos() {
    try{
        
        let url=`${url_base}/productos`;
        const response=await fetch(url);
        if(!response.ok){
            throw new Error(`Error http: ${response.status}`);
        }
        const data=await response.json();
        console.log('Datos recibidos: ',data);

    }catch(error){

        console.error('Error al realizar la solicitud: ', error.message);
    }
}

obtenerProductos();


