'use strict';

const productos = [ 
    { id: 1, nombre: "Teclado", precio: 25, stock: 10 }, 
    { id: 2, nombre: "Ratón", precio: 15, stock: 5 }, 
    { id: 3, nombre: "Monitor", precio: 150, stock: 0 }, 
    { id: 4, nombre: "Webcam", precio: 40, stock: 8 }, 
    { id: 5, nombre: "Impresora", precio: 120, stock: 3 } 
]; 

async function buscarProducto(id, callback){
    setTimeout(() => {
        let encontrado;
        for(let i in productos){
            if(id===productos[i].id){
                encontrado=productos[i];
            }
        }

        if(encontrado!==undefined){
            callback(encontrado, null);
        }else{
            callback(null, new Error('No vale ese id tiene que ser entre el 1 y el 5'));
        }
    },2000);
}

buscarProducto(1, (resolve,reject) => {
    if(resolve){
        console.log('Resultado: ', resolve);
  } else {
    console.log('Error: ', reject.message);
  }
});

async function comprobarStock(producto, cantidad) {
  if (typeof cantidad !== 'number' || cantidad <= 0) {
    throw new Error('La cantidad debe ser un número entero positivo');
  }
  if (cantidad > producto.stock) {
    throw new Error(`No hay stock suficiente de ${producto.nombre}`);
  }
  return producto.precio * cantidad;
}

async function registrarCompra(producto, cantidad){
    setTimeout(() => {
        producto.stock-=cantidad;

        let importeTotal=producto.precio*cantidad;
        

    },2000);
}