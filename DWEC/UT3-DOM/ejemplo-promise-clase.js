'use strict';
const promesa=new Promise((resolve,reject) => { //el primero suele ser exito segundo no
    const exito=true;
    if(exito){
        resolve('Operacion exitosa');//estos se entienden como returns
    }else{
        reject('Hubo un error');//estos se entienden como returns
    }
});