'use strict';
//-----CONFIGURACION-----
const URL_BASE = 'http://localhost:8000';
//zona principal de la vista
const principal = document.getElementById('principal');
// Especialidades que admite la API (sin tildes)
const ESPECIALIDADES = ['carpinteria', 'electronica',
    'textil', 'plasticos', 'mecanica'];


//-----ZONA DE INFORMACION------
function mostrarInformacion(mensaje) {
    document.getElementById('informacion').textContent = mensaje;
}

function limpiarInformacion() {
    document.getElementById('informacion').textContent = '';
}

//-----PETICIONES API-----
async function peticionAsync(metodo, ruta, datos) {
    let opciones = { method: metodo };
    if (datos) {
        opciones.headers = { 'Content-Type': 'application/json' };
        opciones.body = JSON.stringify(datos);
    }
    let respuesta = await fetch(`${URL_BASE}${ruta}`, opciones);
    if (respuesta.status === 204) {
        return null;
    }
    //return await respuesta.json();
    let cuerpo = await respuesta.json();
    if (!respuesta.ok) {
        throw new Error(JSON.stringify(cuerpo.detail));
    }
    return cuerpo;
}

//-----SECCION ORDENES-----
async function mostrarOrdenes() {
    let ordenes;
    try {
        ordenes = await peticionAsync('GET', '/ordenes');
    } catch (error) {
        mostrarInformacion(error.message);
        return;
    }

    let html = `
    <div class="tabla" data-entidad="ordenes">
    <button data-accion="crear">Crear orden</button>
    <div class="fila">
        <div>Juguete</div>
        <div>Elfo</div>
        <div>Cantidad</div>
        <div>Fecha entrega</div>
        <div>Prioridad</div>
        <div>Finalizado</div>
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
            <div>${orden.finalizada ? 'Si' : 'No'}</div>
            <div>
                <button data-accion="ver" data-id="${orden.ordenId}">Ver</button>
                <button data-accion="eliminar" data-id="${orden.ordenId}">Eliminar</button>
            </div>
        </div>`;
    }
    html += '</div>';
    principal.innerHTML = html;

    principal.querySelector('[data-accion="crear"]').addEventListener('click', () => mostrarFormOrden(0));

    //eventos de los botones
    let botonesEliminar = principal.querySelectorAll('[data-accion="eliminar"]');
    let botonesVer = principal.querySelectorAll('[data-accion="ver"]');
    for (let i = 0; i < botonesEliminar.length; i++) {
        botonesEliminar[i].addEventListener('click', () => eliminarOrden(botonesEliminar[i].dataset.id));
        botonesVer[i].addEventListener('click', () => mostrarFormOrden(botonesVer[i].dataset.id));
    }
}

async function eliminarOrden(id) {
    try {
        await peticionAsync('DELETE', `/ordenes/${id}`);
        mostrarInformacion('Se a borrado una orden bien orrectamente');
        mostrarOrdenes();
    } catch (error) {
        mostrarInformacion(error.message);
    }
}

async function mostrarFormOrden(id) {
    let elfos;
    let juguetes;
    let orden;
    try {
        elfos = await peticionAsync('GET', '/elfos/combo');
        juguetes = await peticionAsync('GET', '/juguetes/combo');

        if (id != 0) {
            orden = await peticionAsync('GET', `/ordenes/${id}`);
        }

    } catch (error) {
        mostrarInformacion(error.message);
        return;
    }
    let opcionesElfos = '<option value="">Seleccione...</option>';
    for (let i in elfos) {
        opcionesElfos += `
        <option value="${elfos[i].elfoId}">${elfos[i].nombre} (${elfos[i].especialidad})</option>`;
    }
    let opcionesJuguetes = '<option value="">Seleccione...</option>';
    for (let i in juguetes) {
        opcionesJuguetes += `
        <option value="${juguetes[i].jugueteId}">${juguetes[i].nombre} (${juguetes[i].especialidad})</option>`;
    }

    principal.innerHTML = `
    <form id="formulario">
    <div>
        <label for="elfoId">Elfo</label>
        <select id="elfoId">${opcionesElfos}</select>
    </div>
    <div>
        <label for="jugueteId">Juguete</label>
        <select id="jugueteId">${opcionesJuguetes}</select>
    </div>
    <div>
        <label for="cantidad">Cantidad</label>
        <input type="number" id="cantidad">
    </div>
    <div>
        <label for="fechaEntrega">Fecha fechaEntrega</label>
        <input type="date" id="fechaEntrega">
    </div>
    <div>
        <label for="prioridad">Prioridad</label>
        <select id="prioridad">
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
        <input type="submit" value="Guardar">
        <button type="button" id="volver">Volver</button>
    </div>
    </form>`;

    //Si es editar se rellenan los campos
    if (id != 0) {
        document.getElementById('elfoId').value =
            orden.elfoId;
        document.getElementById('jugueteId').value =
            orden.jugueteId;
        document.getElementById('cantidad').value =
            orden.cantidad;
        document.getElementById('fechaEntrega').value =
            orden.fechaEntrega;
        document.getElementById('prioridad').value =
            orden.prioridad;
        document.getElementById('finalizada').checked =
            orden.finalizada;
    }

    //eventos de los botones
    document.getElementById('volver').addEventListener('click', mostrarOrdenes);
    document.getElementById('formulario').addEventListener('submit', (evento) => {
        evento.preventDefault();
        guardarOrden(id);
    });
}

async function guardarOrden(id) {
    let datos = {
        jugueteId: Number(document.getElementById('jugueteId').value),
        elfoId: Number(document.getElementById('elfoId').value),
        cantidad: Number(document.getElementById('cantidad').value),
        fechaEntrega: document.getElementById('fechaEntrega').value,
        prioridad: document.getElementById('prioridad').value,
        finalizada: document.getElementById('finalizada').checked
    };
    try {

        if (id == 0) {
            await peticionAsync('POST', '/ordenes', datos);
            mostrarInformacion('Se a creado la orden corretqamente');
        } else {
            await peticionAsync('PUT', `/ordenes/${id}`, datos);
            mostrarInformacion('Se ha actualizao correctamente');
        }
        mostrarOrdenes();
    } catch (error) {
        mostrarInformacion(error.message);
    }
}

//-----SECCION ELFOS-----
async function mostrarElfos() {
    let elfos;
    try {
        elfos = await peticionAsync('GET', '/elfos');
    } catch (error) {
        mostrarInformacion(error.message);
        return;
    }

    let html = `
    <div class="tabla" data-entidad="elfos">
    <button data-accion="crear">Crear elfo</button>
    <div class="fila">
        <div>Nombere</div>
        <div>Especialidad</div>
        <div>F. Incorporación</div>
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
            <div>${elfo.activo ? 'Si' : 'No'}</div>
            <div>
                <button data-accion="ver" data-id="${elfo.elfoId}">Ver</button>
                <button data-accion="eliminar" data-id="${elfo.elfoId}">Eliminar</button>
            </div>
        </div>`;
    }
    html += '</div>';
    principal.innerHTML = html;

    //eventos de los botones
    principal.querySelector('[data-accion="crear"]').addEventListener('click', ()=> mostrarFormElfos(0));
    let botonesEliminar = principal.querySelectorAll('[data-accion="eliminar"]');
    let botonesVer = principal.querySelectorAll('[data-accion="ver"]');
    for (let i = 0; i < botonesEliminar.length; i++) {
        botonesEliminar[i].addEventListener('click', () => eliminarElfo(botonesEliminar[i].dataset.id));
        botonesVer[i].addEventListener('click', ()=> mostrarFormElfos(botonesVer[i].dataset.id));

    }
}

async function eliminarElfo(id) {
    try {
        await peticionAsync('DELETE', `/elfos/${id}`);
        mostrarInformacion('El elfo a sido borrao');
        mostrarElfos();
    } catch (error) {
        mostrarInformacion(error.message);
    }
}

async function mostrarFormElfos(id) {
    let elfo;
    if (id != 0) {
        try {
            elfo = await peticionAsync('GET', `/elfos/${id}`);
        } catch (error) {
            mostrarInformacion(error.message);
            return;
        }
    }
    let opcionesEspecialidad = '<option value="">Seleccione...</option>';
    for (let i in ESPECIALIDADES) {
        opcionesEspecialidad += `
        <option value="${ESPECIALIDADES[i]}">${ESPECIALIDADES[i]}</option>`;
    }

    principal.innerHTML = `
    <form id="formulario">
    <div>
    <label for="nombre">Nombre</label>
    <input type="text" id="nombre">
    </div>
    <div>
    <label for="especialidad">Especialidad</label>
    <select
    id="especialidad">${opcionesEspecialidad}</select>
    </div>
    <div>
    <label for="fechaIncorporacion">F.
    Incorporación</label>
    <input type="date" id="fechaIncorporacion">
    </div>
    <div>
    <label for="activo">Activo</label>
    <input type="checkbox" id="activo">
    </div>
    <div>
    <input type="submit" value="${id == 0 ?
            'Crear' : 'Guardar'}">
    <button type="button"
    id="volver">Volver</button>
    </div>
    </form>`;

    if (id != 0) {
        document.getElementById('nombre').value = elfo.nombre;
        document.getElementById('especialidad').value =
            elfo.especialidad;
        document.getElementById('fechaIncorporacion').value =
            elfo.fechaIncorporacion;
        document.getElementById('activo').checked =
            elfo.activo;
    }

    document.getElementById('volver').addEventListener('click', mostrarElfos);
    document.getElementById('formulario').addEventListener('submit', (evento) => {
        evento.preventDefault();
        guardarElfo(id);
    });
}

async function guardarElfo(id) {
    let datos = {
        nombre: document.getElementById('nombre').value,
        especialidad:
            document.getElementById('especialidad').value,
        fechaIncorporacion:
            document.getElementById('fechaIncorporacion').value,
        activo: document.getElementById('activo').checked
    };
    try{
        if(id==0){
            await peticionAsync('POST', '/elfos', datos);
            mostrarInformacion('Se a creado un ekfo nuevo');
        }else{
            await peticionAsync('PUT', `/elfos/${id}`, datos);
            mostrarInformacion('Se a actualizado');
        }
        mostrarElfos();
    }catch(error){
        mostrarInformacion(error.message);
    }
}

//-----SECCION JUGUETES------
async function mostrarJuguetes(){
    let juguetes;
    try{
        juguetes=await peticionAsync('GET', '/juguetes');
    }catch(error){
        mostrarInformacion(error.message);
        return;
    }
    let html = `
<div class="tabla" data-entidad="juguetes">
<button data-accion="crear">Crear Juguete</button>
<div class="fila">
<div>Nombre</div><div>Descripción</div>
<div>Edad Min.</div><div>Coste</div>
<div>Tiempo Fab.</div><div>Especialidad</div>
<div>Opciones</div>
</div>`;
    for (let i in juguetes) {
    let juguete = juguetes[i];
    html += `
    <div class="fila" data-entidadid="${juguete.jugueteId}">
    <div>${juguete.nombre}</div>
    <div>${juguete.descripcion}</div>
    <div>${juguete.edadMinima}</div>
    <div>${juguete.costeFabricacion}</div>
    <div>${juguete.tiempoFabricacion}</div>
    <div>${juguete.especialidad}</div>
    <div>
    <button data-accion="ver" data-id="${juguete.jugueteId}">Ver</button>
    <button data-accion="eliminar" data-id="${juguete.jugueteId}">Eliminar</button>
    </div>
    </div>`;
    }
    html += '</div>';
    principal.innerHTML = html;

    //eventos de los botones
    principal.querySelector('[data-accion="crear"]').addEventListener('click', ()=> mostrarFormJuguetes(0));
    let botonesVer=principal.querySelectorAll('[data-accion="ver"]');
    let botonesEliminar=principal.querySelectorAll('[data-accion="eliminar"]');
    for(let i=0; i<botonesEliminar.length;i++){
        botonesEliminar[i].addEventListener('click',()=>eliminarJuguete(botonesEliminar[i].dataset.id));
        botonesVer[i].addEventListener('click',()=>mostrarFormJuguetes(botonesVer[i].dataset.id));
    }
}

async function eliminarJuguete(id){
    try{
        await peticionAsync('DELETE', `/juguetes/${id}`);
        mostrarInformacion('juguete borrao');
        mostrarElfos();
    }catch(error){
        mostrarInformacion(error.message);
    }
}

async function mostrarFormJuguetes(id){
    let juguete;
    if(id!=0){
        try{
            juguete=await peticionAsync('GET', `/juguetes/${id}`);
        }catch(error){
            mostrarInformacion(error.message);
            return;
        }
    }
    let opcionesEspecialidad = '<option value="">Seleccione...</option>';
for (let i in ESPECIALIDADES) {
opcionesEspecialidad += `<option
value="${ESPECIALIDADES[i]}">${ESPECIALIDADES[i]}</option>`;
}
principal.innerHTML = `
<form id="formulario">
<div>
<label for="nombre">Nombre</label>
<input type="text" id="nombre">
</div>
<div>
<label for="descripcion">Descripción</label>
<textarea id="descripcion"></textarea>
</div>
<div>
<label for="edadMinima">Edad mínima</label>
<input type="number" id="edadMinima">
</div>
<div>
<label for="costeFabricacion">Coste de
fabricación</label>
<input type="number" id="costeFabricacion"
step="0.01">
</div>
<div>
<label for="tiempoFabricacion">Tiempo de
fabricación (días)</label>
<input type="number" id="tiempoFabricacion">
39 / 58
</div>
<div>
<label for="especialidad">Especialidad</label>
<select
id="especialidad">${opcionesEspecialidad}</select>
</div>
<div>
<input type="submit" value="${id == 0 ?
'Crear' : 'Guardar'}">
<button type="button"
id="volver">Volver</button>
</div>
</form>`;

document.getElementById('volver').addEventListener('click', mostrarJuguetes);
document.getElementById('formulario').addEventListener('submit', (evento)=>{
    evento.preventDefault();
    guardarJuguete(id);
});
}

async function guardarJuguete(id){
    let datos = {
    nombre: document.getElementById('nombre').value,
    descripcion: document.getElementById('descripcion').value,
    edadMinima: Number(document.getElementById('edadMinima').value),
    costeFabricacion: Number(document.getElementById('costeFabricacion').value),
    tiempoFabricacion:
    Number(document.getElementById('tiempoFabricacion').value),
    especialidad:
    document.getElementById('especialidad').value
    };

    try{
        if(id==0){
            await peticionAsync('POST', '/juguetes',datos);
            mostrarInformacion('creado');
        }else{
            await peticionAsync('PUT', `/juguetes/${id}`,datos);
            mostrarInformacion('modificado');
        }
        mostrarJuguetes();

    }catch(error){
        mostrarInformacion(error.message);
        return;
    }
}


//-----ARRANQUE-----
document.getElementById('limpiar').addEventListener('click', limpiarInformacion);

document.querySelector('a[href="#inicio"]').addEventListener('click', mostrarOrdenes);
document.querySelector('a[href="#elfos"]').addEventListener('click', mostrarElfos);
document.querySelector('a[href="#juguetes"]').addEventListener('click', mostrarJuguetes);

mostrarOrdenes();