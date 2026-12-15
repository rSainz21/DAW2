'use strict';

let contenido=document.getElementById('contenido');
let primerBoton=document.querySelector('#cabecera button');
let botones=document.querySelectorAll('.fila button');

let lista=document.getElementById('lista');
lista.children;
lista.children.length;
lista.children[1].textContent;
lista.firstElementChild.textContent;
lista.lastElementChild.textContent;

let dos=lista.children[1];
dos.parentNode;
dos.nextElementSibling.textContent;
dos.closest('#lista');

let titulo=document.createElement('h1');
titulo.textContent='Hola';
titulo.id='titulo-principal';
titulo.classList.add('destacado');
contenido.appendChild(titulo);

//vaciar
contenido.innerHTML='';

/*ATRIBUTOS UTILES
input.value = 'Juan'; // lo escrito en un input 
input.readOnly = true; // no se puede modificar 
input.required = true; // obligatorio en un formulario 
checkbox.checked = true; // casilla marcada 
boton.disabled = true; // botón desactivado 
zona.hidden = true; // ocultar (el CSS del profe tiene [hidden] { 
display:none }) 
fila.dataset.id = 7; // guarda un dato propio: data-id="7" */

//repaso Eventos:
