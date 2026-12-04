'use strict';
import { obtenerProductos } from "./negocio";

function mostrarInformacion(mensaje){
    document.getElementById('texto-informacion').textContent=mensaje;
}

function limpiarInformacion(){
    document.getElementById('texto-informacion').textContent='';
}

export function iniciarInterfaz(){
    document.getElementById('btn-limpiar').addEventListener('click', 
    () => limpiarInformacion);

    /* document.getElementById('btn-catalogo').addEventListener('click',
    () =>
    ) */


}

let contenido=document.getElementById('contenido');

async function mostrarCatalogo(){
    let productos;

    try{
        productos=await obtenerProductos();

    }catch(error){
        mostrarInformacion(error.message);
        return;
    }

    contenido.innerHTML='';
    let titulo=document.createElement('h2');
    titulo.textContent='Catalogo de productos';
    contenido.appendChild(titulo);
}

function crearTablaCatalogo(productos){
    let tabla=document.createElement('div');
    tabla.className='tabla';
    tabla.id='tabla-catalogo';

    let cabecera=document.createElement('div');
    cabecera.className='fila';
    let titulos=['ID', 'Nombre', 'Categoria', 'Precio'];
    for(let i in titulos){
        let celda=document.createElement('div');
        celda.textContent=titulos[i];
        cabecera.appendChild(celda);
    }
    tabla.appendChild(cabecera);

    for(let i in productos){
        let producto=productos[i];
        let fila=document.createElement('div');
        fila.className='fila';

        let valores=[producto.productoId, producto.nombre, producto.categoria, producto.precio];
        for (let j in valores){
            let celda=document.createElement('div');
            celda.textContent=valores[j];
            fila.appendChild(celda);
        }

        
    }
}