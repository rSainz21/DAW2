'use strict';
import { obtenerProductosAsync, obtenerProductoAsync } from "./negocio.js";
//Repaso numero 3 para el examen - Eventos, navegacion y DOM
//------------VARIABLES---------------
const contenido = document.getElementById('contenido');
let categorias=[];

//muestras de los mensajes de informacion en el recuadro
//-------------MENSAJES DE INFORMACION-------
function mostrarInformacion(mensaje) {
    document.getElementById('texto-informacion').textContent = mensaje;
}

function limpiarInformacion() {
    document.getElementById('texto-informacion').textContent = '';
}

//--------VISTA CATALOGO------------
async function mostrarCatalogo(categoria) {
    try {
        let productos = await obtenerProductosAsync(categoria);
        if(categoria===''){
            categorias=[];
            for(let i in productos){
                let encontrada=false;
                for(let j in categorias){
                    if(categorias[j]===productos[i].categoria){
                        encontrada=true;
                    }
                }
                if(!encontrada){
                    categorias.push(productos[i].categoria);
                }
            }
        }
        let opciones='<option value="">Todas</option>';
        for(let i in categorias){
            let seleccionada='';
            if(categorias[i]===categoria){
                seleccionada='selected';
            }
            opciones+=`<option value="${categorias[i]}"${seleccionada}>${categorias[i]}</option>`;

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

        contenido.innerHTML= `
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

        let selector=document.getElementById('filtro-categoria');
        selector.addEventListener('change',()=>
        mostrarCatalogo(selector.value));

        for(let i in productos){
            let producto=productos[i];
            document.getElementById(`ver-${producto.productoId}`)
            .addEventListener('click', () => mostrarProducto(producto.productoId));
        }

    }catch(error){
        mostrarInformacion(error.message);
    }
}

//-----------------MOSTRAR PRODUCTO---------------
async function mostrarProducto(productoId){
    try{
        let producto=await obtenerProductoAsync(productoId);

        let campos='';
        for (let propiedad in producto){
            campos+=`
            <label for="producto-${propiedad}">${propiedad}</label>
            <input id="producto-${propiedad}" value="${producto[propiedad]}" readonly>`;
        }
        contenido.innerHTML=`
        <h1>${producto.nombre}</h1>
        <form>
            ${campos}
            <button type="button" id="btn-volver">Volver al catalogo</button>
        </form>`;
        document.getElementById('btn-volver').addEventListener('click',() => mostrarCatalogo(''));
    }catch(error){
        mostrarInformacion(error.message);
    }
}

//----------ARRANQUE DE LA APP-----------------

export function iniciarInterfaz() {
    document.getElementById('btn-limpiar').addEventListener('click', limpiarInformacion);
    document.getElementById('btn-catalogo').addEventListener('click', () => mostrarCatalogo(''));
    //vista del catalogo al arrancar
    mostrarCatalogo('');
}



