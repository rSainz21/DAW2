'use strict';
//-----CONFIGURACION-----
const URL_BASE = 'http://127.0.0.1:8000';
const principal = document.getElementById('principal');
//const ESPECIALIDADES=['carpinteria','mecanica','textil','electronica','plasticos'];

//-----INFORMACION-----
function mostrarInformacion(mensaje) {
    document.getElementById('informacion').textContent = mensaje;
}

function limpiarInformacion() {
    document.getElementById('informacion').textContent = '';
}

//-----PETICIONES API-----
async function peticion(metodo, ruta, datos) {
    let opciones = { method: metodo };
    if (datos) {
        opciones.headers = { 'Content-Type': 'application/json' };
        opciones.body = JSON.stringify(datos);
    }
    let respuesta = await fetch(`${URL_BASE}${ruta}`, opciones);
    if (respuesta.status == 204) {
        return null;
    }
    let cuerpo = await respuesta.json();
    if (!respuesta.ok) {
        throw new Error(JSON.stringify(cuerpo.detail));
    }
    return cuerpo;
}

/* --------------------------------------------ORDENES--------------------------------------------------------*/
async function mostrarOrdenes() {
    let ordenes;
    try {
        ordenes = await peticion('GET', '/ordenes');
    } catch (error) {
        mostrarInformacion(error.message);
        return;
    }
    let html = `
<div class="tabla" data-entidad="ordenes">
        <button type="button" data-accion="crear">Crear Orden</button>
        <div class="fila">
            <div>Juguete</div>
            <div>Elfo</div>
            <div>Cantidad</div>
            <div>F.entrega</div>
            <div>Prioridad</div>
            <div>Finalizada</div>
            <div>Opciones</div>
        </div>`;

    for (let i in ordenes) {
        let orden = ordenes[i];
        html += `
    <div class="fila" data-entidad-id="${orden.ordenId}">
        <div>${orden.nombreJuguete}</div>
        <div>${orden.nombreElfo}</div>
        <div>${orden.cantidad}</div>
        <div>${orden.fechaEntrega}</div>
        <div>${orden.prioridad}</div>
        <div>${orden.finalizada ? 'Si':'No'}</div>
        <div>
            <button type="button" data-accion="ver" data-id="${orden.ordenId}">Ver</button>
            <button type="button" data-accion="eliminar" data-id="${orden.ordenId}">Eliminar</button>
        </div>
    </div>`;
    }
    html+='</div>';
    principal.innerHTML=html;
    principal.querySelector('[data-accion="crear"]').addEventListener('click', ()=> mostrarFormOrden(0));
    let botonesVer=principal.querySelectorAll('[data-accion="ver"]');
    let botonesEliminar=principal.querySelectorAll('[data-accion="eliminar"]');
    for(let i=0 ; i<botonesVer.length ; i++){
        botonesVer[i].addEventListener('click', ()=> mostrarFormOrden(botonesVer[i].dataset.id));
    }
    for(let i=0 ; i<botonesEliminar.length ; i++){
        botonesEliminar[i].addEventListener('click', ()=> eliminarOrden(botonesEliminar[i].dataset.id));
    }
}

//-----ELIMINAR-----
async function eliminarOrden(id){
    try{
        await peticion('DELETE', `/ordenes/${id}`);
        mostrarInformacion('Se ha eliminado una orden');
        mostrarOrdenes();
    }catch(error){
        mostrarInformacion(error.message);
        return;
    }
}

//-----FORM ORDEN-----
async function mostrarFormOrden(id){
    let elfos;
    let juguetes;
    let orden;
    try{
        
        elfos=await peticion('GET', '/elfos/combo');
        juguetes=await peticion('GET', '/juguetes/combo');
        if(id!=0){
            orden=await peticion('GET', `/ordenes/${id}`);
        }
        
    }catch(error){
        mostrarInformacion(error.message);
        return;
    }
    let opcionesElfos='<option value="">Seleccione..</option>'
    for(let i in elfos){
        opcionesElfos+=`
        <option value="${elfos[i].elfoId}">${elfos[i].nombre}-(${elfos[i].especialidad})</option>`;
    }
    let opcionesJuguetes='<option value="">Seleccione..</option>'
    for(let i in juguetes){
        opcionesJuguetes+=`
        <option value="${juguetes[i].jugueteId}">${juguetes[i].nombre}-(${juguetes[i].especialidad})</option>`;
    }
    principal.innerHTML=`
    <form id='formulario'>
    <div>
        <label for="jugueteId">Juguete</label>
        <select id="jugueteId">
            ${opcionesJuguetes}
        </select>
    </div>
    <div>
        <label for="elfoId">Elfo</label>
        <select id="elfoId">
            ${opcionesElfos}
        </select>
    </div>
    <div>
        <label for="cantidad">Cantidad</label>
        <input type="number" id="cantidad">
    </div>
    <div>
        <label for="fechaEntrega">F.Entrega</label>
        <input type="date" id="fechaEntrega">
    </div>
    <div>
        <label for="prioridad">Prioridad</label>
        <select id="prioridad">
            <option value="">Selecione..</option>
            <option value="baja">baja</option>
            <option value="normal">normal</option>
            <option value="alta">alta</option>
        </select>
    </div>
    <div>
        <label for="finalizada">Finalizada</label>
        <input type="checkbox" id="finalizada">
    </div>
    <div>
        <input type="submit" value="${id==0 ? 'Crear':'Guardar'}">
        <button type="button" id="volver">Volver</button>
    </div> 
    </form>`;
    //rellenar el form que se esta editando con sus datos originales
    if(id!=0){
        document.getElementById('jugueteId').value=orden.jugueteId;
        document.getElementById('elfoId').value=orden.elfoId;
        document.getElementById('cantidad').value=orden.cantidad;
        document.getElementById('fechaEntrega').value=orden.fechaEntrega;
        document.getElementById('prioridad').value=orden.prioridad;
        document.getElementById('finalizada').checked=orden.finalizada;
    } 
    document.getElementById('volver').addEventListener('click', mostrarOrdenes);
    document.getElementById('formulario').addEventListener('submit', (evento) => {
        evento.preventDefault();
        guardarOrden(id);
    });
}

//-----GUARDAR ORDEN-----
async function guardarOrden(id){
    let datos={
        jugueteId: Number(document.getElementById('jugueteId').value),
        elfoId: Number(document.getElementById('elfoId').value),
        cantidad: Number(document.getElementById('cantidad').value),
        fechaEntrega: document.getElementById('fechaEntrega').value,
        prioridad: document.getElementById('prioridad').value,
        finalizada: document.getElementById('finalizada').checked
    };
    try{
        if(id==0){
            await peticion('POST','/ordenes', datos);
            mostrarInformacion('Se ha creado una nueva orden');
        }else{
            await peticion('PUT', `/ordenes/${id}`, datos);
            mostrarInformacion('Se ha actualiazado una orden');
        }
        mostrarOrdenes();
    }catch(error){
        mostrarInformacion(error.message);
    }
}

/* ---------------------------------------------------------------------------------------------------
----------------------------------------------------- ELFOS ------------------------------------------
------------------------------------------------------------------------------------------------------*/
async function mostrarElfos(){
    let elfos;
    try{
        elfos=await peticion('GET', '/elfos');
    }catch(error){
        mostrarInformacion(error.message);
        return;
    }
    let html = `
<div class="tabla" data-entidad="elfos">
        <div class="fila">
            <div>Nombre</div>
            <div>Especialidad</div>
            <div>F.Incorporacion</div>
            <div>Activo</div>
            <div>Opciones</div>
        </div>`;

    for (let i in elfos) {
        let elfo = elfos[i];
        html += `
    <div class="fila" data-entidad-id="${elfo.elfoId}">
        <div>${elfo.nombre}</div>
        <div>${elfo.especialidad}</div>
        <div>${elfo.fechaIncorporacion}</div>
        <div>${elfo.activo ? 'Si':'No'}</div>
        <div>
            <button type="button" data-accion="eliminar" data-id="${elfo.elfoId}">Eliminar</button>
        </div>
    </div>`;
    }
    html+='</div>';
    principal.innerHTML=html;
    let botonesEliminar=principal.querySelectorAll('[data-accion="eliminar"]');
    for(let i=0 ; i<botonesEliminar.length ; i++){
        botonesEliminar[i].addEventListener('click', ()=> eliminarElfo(botonesEliminar[i].dataset.id));
    }
}

//------ELIMINAR ELFOS-------
async function eliminarElfo(id){
    try{
        await peticion('DELETE', `/elfos/${id}`);
        mostrarInformacion('Se ha eliminado correctamente');
        mostrarElfos();
    }catch(error){
        mostrarInformacion(error.message);
    }
}

/* ------------------------------------------------------------------------------------------------------
----------------------------------------------------- JUGUETES ------------------------------------------
------------------------------------------------------------------------------------------------------*/
async function mostrarJuguetes(){
    let juguetes;
    try{
        juguetes=await peticion('GET', '/juguetes');
    }catch(error){
        mostrarInformacion(error.message);
        return;
    }
    let html = `
<div class="tabla" data-entidad="juguetes">
        <div class="fila">
            <div>Nombre</div>
            <div>Descripcion</div>
            <div>Edad min.</div>
            <div>Coste</div>
            <div>Tiempo fab.</div>
            <div>Especialidad</div>
            <div>Opciones</div>
        </div>`;

    for (let i in juguetes) {
        let juguete = juguetes[i];
        html += `
    <div class="fila" data-entidad-id="${juguete.jugueteId}">
        <div>${juguete.nombre}</div>
        <div>${juguete.descripcion}</div>
        <div>${juguete.edadMinima}</div>
        <div>${juguete.costeFabricacion}</div>
        <div>${juguete.tiempoFabricacion}</div>
        <div>${juguete.especialidad}</div>
        <div>
            <button type="button" data-accion="eliminar" data-id="${juguete.jugueteId}">Eliminar</button>
        </div>
    </div>`;
    }
    html+='</div>';
    principal.innerHTML=html;
    let botonesEliminar=principal.querySelectorAll('[data-accion="eliminar"]');
    for(let i=0 ; i<botonesEliminar.length ; i++){
        botonesEliminar[i].addEventListener('click', ()=> eliminarJuguete(botonesEliminar[i].dataset.id));
    }
}

//-----ELIMINAR-----
async function eliminarJuguete(id){
    try{
        await peticion('DELETE', `/juguetes/${id}`);
        mostrarInformacion('Se ha eliminado un juguete');
        mostrarJuguetes();
    }catch(error){
        mostrarInformacion(error.message);
    }
}


//-----Inicio de la app-----
document.getElementById('limpiar').addEventListener('click', limpiarInformacion);
document.querySelector('a[href="#inicio"]').addEventListener('click', mostrarOrdenes);
document.querySelector('a[href="#elfos"]').addEventListener('click', mostrarElfos);
document.querySelector('a[href="#juguetes"]').addEventListener('click', mostrarJuguetes);
mostrarOrdenes();