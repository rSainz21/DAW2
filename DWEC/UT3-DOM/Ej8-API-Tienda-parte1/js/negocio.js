'use strict';
const url_base = 'http://127.0.0.1:8000';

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
    }
}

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
}

obtenerProductos();


