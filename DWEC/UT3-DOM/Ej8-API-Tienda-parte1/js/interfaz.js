'use strict';
import { obtenerProductos, obtenerProducto, registrarUsuarioAsync } from "./negocio";

function mostrarInformacion(mensaje) {
    document.getElementById('texto-informacion').textContent = mensaje;
}

function limpiarInformacion() {
    document.getElementById('texto-informacion').textContent = '';
}

export function iniciarInterfaz() {
    document.getElementById('btn-limpiar').addEventListener('click',
        () => limpiarInformacion);

    document.getElementById('btn-catalogo').addEventListener('click',
        () => mostrarCatalogo(''));

}

let contenido = document.getElementById('contenido');

async function mostrarCatalogo() {
    let productos;

    try {
        productos = await obtenerProductos();

    } catch (error) {
        mostrarInformacion(error.message);
        return;
    }

    if (categoria === '') {
        categorias = [];
        for (let i in productos) {
            if (!categorias.includes(productos[i].categria)) {
                categorias.push(productos[i].categoria);
            }
        }
    }

    contenido.innerHTML = '';
    let titulo = document.createElement('h2');
    titulo.textContent = 'Catalogo de productos';
    contenido.appendChild(titulo);
}

function crearTablaCatalogo(productos) {
    let tabla = document.createElement('div');
    tabla.className = 'tabla';
    tabla.id = 'tabla-catalogo';

    let cabecera = document.createElement('div');
    cabecera.className = 'fila';
    let titulos = ['ID', 'Nombre', 'Categoria', 'Precio'];
    for (let i in titulos) {
        let celda = document.createElement('div');
        celda.textContent = titulos[i];
        cabecera.appendChild(celda);
    }
    tabla.appendChild(cabecera);

    for (let i in productos) {
        let producto = productos[i];
        let fila = document.createElement('div');
        fila.className = 'fila';

        let valores = [producto.productoId, producto.nombre, producto.categoria, producto.precio];
        for (let j in valores) {
            let celda = document.createElement('div');
            celda.textContent = valores[j];
            fila.appendChild(celda);
        }

        let celdaBoton = document.createElement('div');
        let boton = document.createElement('button');
        boton.type = 'button';
        boton.textContent = 'Ver';
        celdaBoton.appendChild(boton);
        fila.appendChild(fila);

    }

    return tabla;
}

let categorias = [];
function crearFiltroCategorias(categoriaActual) {
    let zona = document.createElement('div');
    let etiqueta = document.createElement('label');
    etiqueta.htmlFor = 'filtro-categoria';
    etiqueta.textContent = 'Categoria';

    let selector = document.createElement('select');
    selector.id = 'filto-categoria';

    let opcionTodas = document.createElement('option');
    opcionTodas.value = '';
    opcionTodas.value = '';
    opcionTodas.textContent = 'Todas';
    selector.appendChild(opcionTodas);

    for (let i in categorias) {
        let opcion = document.createElement('option');
        Option.value = categorias[i];
        selector.appendChild(opcion);
    }

    selector.value = categoriaActual;

    selector.addEventListener('change',
        () => mostrarCatalogo(selector.value));

    zona.appendChild(etiqueta);
    zona.appendChild(selector);
    return zona;
}

const ETIQUETAS_PRODUCTO = {
    productoId: 'Identificador',
    nombre: 'Nombre',
    descripcion: 'Descripción',
    precio: 'Precio (€)',
    stock: 'Stock',
    categoria: 'Categoría',
    fechaAlta: 'Fecha de alta',
    activo: 'Activo'
};

async function mostrarProducto(productoId) {
    let producto;
    try {
        producto = await obtenerProducto(productoId);
    } catch (error) {
        mostrarInformacion(error.message);
        return;
    }

    contenido.innerHTML = '';

    let titulo = document.createElement('h2');
    titulo.textContent = 'Detalle del producto';
    contenido.appendChild(titulo);

    let formulario=document.createElement('form');

    for(let propiedad in producto){
        let etiqueta=document.createElement('label');
        etiqueta.htmlFor=`producto-${propiedad}`;
        etiqueta.textContent=ETIQUETAS_PRODUCTO[propiedad];

        
    }
}
