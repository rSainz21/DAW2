/* Esto es una app que gestiona la fabrica de papa NodeList. Hay 3 cosas que gestionar:
->Elfos: los trabajadores, cada uno tiene una especialidad(carpinteria, textil...) y puede estar activo o Node
->Juguetes: lo que se fabrica, cada uno necesita una especialidad para fabricarse y tarda unos dias cada unidad
->Ordenes: el elfo x fabrica x unidades del juguete x para la fecha 1-1-1. Une un elfo a un juguete esta entidad
Hay que hacer crud completo para las 3 */
'use strict';

//-----CONFIGURACION-----
//direccion del servidor
const URL_BASE = 'http://localhost:8000';
//zona donde se pinta cada vista
const principal = document.getElementById('principal');
//especialidades de la api
const ESPECIALIDADES = ['carpinteria', 'electronica', 'textil', 'plasticos', 'mecanica'];

//-----ZONA DE INFORMACION-----
//muestra el mensaje de info:
function mostrarInformacion(mensaje) {
    document.getElementById('informacion').textContent = mensaje;
}

//borra el mensaje de la barra de info:
function limpiarInformacion() {
    document.getElementById('informacion').textContent = '';
}

//-----PETICIONES A LA API-----
//Hace una peticion a la api y devuelve los datos de la respuesta
async function peticionAsync(metodo, ruta, datos) {
    let opciones = { method: metodo };
    if (datos) {
        opciones.headers = { 'Content-Type': 'application/json' };
        opciones.body = JSON.stringify(datos);
    }
    let respuesta = await fetch(`${URL_BASE}${ruta}`, opciones);
    //204: la operacion ha ido bien pero no hay datos(DELETE)
    if (respuesta.status === 204) {
        return null;
    }
    return await respuesta.json();
}

//-----SECCION DE ORDENES-----
//---GET MOSTRAR ORDENES---
async function mostrarOrdenes() {
    let ordenes;
    try {
        ordenes = await peticionAsync('GET', '/ordenes');
    } catch (error) {
        mostrarInformacion(error.message);
        return;
    }
    //Tabla que muestra las ordenes, con boton crear, fila de cabecera y una fila por orden
    let html = `
    <div class="tabla" data-entidad="ordenes">
        <button data-accion="crear">Crear Orden</button>
        <div class="fila">
            <div>Juguete</div>
            <div>Elfo</div>
            <div>Cantidad</div>
            <div>Fecha entrega</div>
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
            <div>${orden.finalizada ? 'Si' : 'No'}</div>
            <div>
                <button data-accion="ver" data-id="${orden.ordenId}">Ver</button>
                <button data-accion="eliminar" data-id="${orden.ordenId}">Eliminar</button>
            </div>
        </div>`;
    }
    html += `</div>`;
    principal.innerHTML = html;
    //funcion del boton crear
    principal.querySelector('[data-accion="crear"]').addEventListener('click', () =>
        mostrarFormOrden(0));

    //eventos de los botones
    let botonesVer = principal.querySelectorAll('[data-accion="ver"]');
    for (let i = 0; i < botonesVer.length; i++) {
        botonesVer[i].addEventListener('click', () => mostrarFormOrden(botonesVer[i].dataset.id));
    }

    let botonesEliminar = principal.querySelectorAll('[data-accion="eliminar"]');
    for (let i = 0; i < botonesEliminar.length; i++) {
        botonesEliminar[i].addEventListener('click', () => eliminarOrden(botonesEliminar[i].dataset.id));
    }

}

//---DELETE ELIMINAR UNA ORDEN---
async function eliminarOrden(id) {
    try {
        await peticionAsync('DELETE', `/ordenes/${id}`);
        mostrarInformacion('Orden eliminada correctamente');//se muestra en la barra de info que se borro algo
        mostrarOrdenes();//se vuelve a cargar la lista sin lo que se a borrado pa no darle a actualizar
    } catch (error) {
        mostrarInformacion(error.message);
    }
}

//formulario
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
        <label for="fechaEntrega">Fecha de Entrega</label>
        <input type="date" id="fechaEntrega">
    </div>
    <div>
        <label for="prioridad">Prioridad</label>
        <select id="prioridad">
            <option value="">Seleccione</option>
            <option value="baja">Baja</option>
            <option value="normal">Normal</option>
            <option value="alta">Alta</option>
        </select>
    </div>
    <div>
        <label for="finalizada">Finalizada</label>
        <input type="checkbox" id="finalizada">
    </div>
    <div>
        <input type="submit" value="${id == 0 ? 'Crear' : 'Guardar'}">
        <button type="button" id="volver">Volver</button>
    </div>
    </form>`;

    //si es editar hay que rellenar los campos con los datos de la orden
    if (id != 0) {
        document.getElementById('elfoId').value = orden.elfoId;
        document.getElementById('jugueteId').value = orden.jugueteId;
        document.getElementById('cantidad').value = orden.cantidad;
        document.getElementById('fechaEntrega').value = orden.fechaEntrega;
        document.getElementById('prioridad').value = orden.prioridad;
        document.getElementById('finalizada').checked = orden.finalizada;

    }

    //eventos del formulario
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
            mostrarInformacion('Orden creada correctamente');
        } else {
            await peticionAsync('PUT', `/ordenes/${id}`, datos);
            mostrarInformacion('Orden modificada correctamente');
        }
        mostrarOrdenes();
    } catch (error) {
        mostrarInformacion(error.message);
    }
}

//-----SECCION DE ELFOS-----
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
        <button data-accion="crear">Crear Elfo</button>
        <div class="fila">
            <div>Nombre</div>
            <div>Especialidad</div>
            <div>Fecha incorporacion</div>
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
        </div>`
    }
    html += '</div>';
    principal.innerHTML = html;

    //eventos de los botones
    principal.querySelector('[data-accion="crear"]').addEventListener('click', () => mostrarFormElfo(0));

    let botonesVer = principal.querySelectorAll('[data-accion="ver"]');
    for (let i = 0; i < botonesVer.length; i++) {
        botonesVer[i].addEventListener('click', () => mostrarFormElfo(botonesVer[i].dataset.id));
    }

    let botonesEliminar = principal.querySelectorAll('[data-accion="eliminar"]');
    for (let i = 0; i < botonesEliminar.length; i++) {
        botonesEliminar[i].addEventListener('click', () => eliminarElfo(botonesEliminar[i].dataset.id));
    }
}

async function eliminarElfo(id) {
    try {
        await peticionAsync('DELETE', `/elfos/${id}`);
        mostrarInformacion('Elfo eliminao correctamente');
        mostrarElfos();
    } catch (error) {
        mostrarInformacion(error.message);
    }
}

async function mostrarFormElfo(id) {
    let elfo;
    if (id != 0) {
        try {
            elfo = await peticionAsync('GET', `/elfos/${id}`);
        } catch (error) {
            mostrarInformacion(error.message);
            return;
        }
    }
    let opcionesEspecialidad = '<option value="">Seleccion...</option>';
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
        <select id="especialidad">${opcionesEspecialidad}</select>
    </div>
    <div>
        <label for="fechaIncorporacion">Fecha Incorporacion</label>
        <input type="date" id="fechaIncorporacion">
    </div>
    <div>
        <label for="activo">Activo</label>
        <input type="checkbox" id="activo">
    </div>
    <div>
        <input type="submit" value="Guardar">
        <button type="button" id="volver">Volver</button>
    </div>
    </form>`;

    if (id != 0) {
        document.getElementById('nombre').value = elfo.nombre;
        document.getElementById('especialidad').value = elfo.especialidad;
        document.getElementById('fechaIncorporacion').value = elfo.fechaIncorporacion;
        document.getElementById('activo').checked = elfo.activo;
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
        especialidad: document.getElementById('especialidad').value,
        fechaIncorporacion: document.getElementById('fechaIncorporacion').value,
        activo: document.getElementById('activo').checked,
    };
    try {
        if (id == 0) {
            await peticionAsync('POST', '/elfos', datos);
            mostrarInformacion('Elfo creao correctamente');
        } else {
            await peticionAsync('PUT', `/elfos/${id}`, datos);
            mostrarInformacion('Elfo actualizao correectamente');
        }
        mostrarElfos();
    } catch (error) {
        mostrarInformacion(error.message);
    }
}

//-----SECCION JUGUETES-----
async function mostrarJuguetes() {
    let juguetes;
    try {
        juguetes = await peticionAsync('GET', '/juguetes');
    } catch (error) {
        mostrarInformacion(error.message);
        return;
    }

    let html = `
    <div class="tabla" data-entidad="juguetes">
    <button data-accion="crear">Crear Juguete</button>
    <div class="fila">
        <div>Nombre</div>
        <div>Descripcion</div>
        <div>Edad minima</div>
        <div>Coste</div>
        <div>Tiempo fabricacion</div>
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
                <button data-accion="ver" data-id="${juguete.jugueteId}">Ver</button>
                <button data-accion="eliminar" data-id="${juguete.jugueteId}">Eliminar</button>
            </div>
        </div>`;
    }
    html += '</div>';
    principal.innerHTML = html;

    //eventos de los botones
    principal.querySelector('[data-accion="crear"]').addEventListener('click', () =>
        mostrarFormJuguete(0));
    let botonesVer = principal.querySelectorAll('[data-accion="ver"]');
    let botonesEliminar = principal.querySelectorAll('[data-accion="eliminar"]');
    for (let i = 0; i < botonesEliminar.length; i++) {
        botonesVer[i].addEventListener('click', () => mostrarFormJuguete(botonesVer[i].dataset.id));
        botonesEliminar[i].addEventListener('click', () => eliminarJuguete(botonesEliminar[i].dataset.id));
    }
}

async function eliminarJuguete(id) {
    try {
        await peticionAsync('DELETE', `/juguetes/${id}`);
        mostrarInformacion('Juguete eliminado');
        mostrarJuguetes();
    } catch (error) {
        mostrarInformacion(error.message);
    }
}

async function mostrarFormJuguete(id) {
    let juguete;
    if (id != 0) {
        try {
            juguete = await peticionAsync('GET', `/juguetes/${id}`);
        } catch (error) {
            mostrarInformacion(error.message);
            return;
        }
    }
    principal.innerHTML = `
    <form id="formulario">
    <div>
        <label for="nombre">Nombre</label>
        <input type="text" id="nombre">
    </div>
    <div>
        <label for="descripcion">Descripcion</label>
        <textarea id="descripcion"></textarea>
    </div>
    <div>
        <label for="edadMinima">Edad minima</label>
        <input type="number" id="edadMinima">
    </div>
    <div>
        <label for="costeFabricacion">Coste Fabricacion</label>
        <input type="number" id="costeFabricacion" step="0.01">
    </div>
    <div>
        <label for="tiempoFabricacion">Tiempo fabricacion</label>
        <input type="number" id="tiempoFabricacion">
    </div>
    <div>
        <label for="especialidad">Especialidad</label>
        <select id="especialidad">
            <option value="carpinteria">carpinteria</option>
            <option value="electronica">electronica</option>
            <option value="textil">textil</option>
            <option value="plasticos">plasticos</option>
            <option value="mecanica">mecanica</option>
        </select>
    </div>
    <div>
        <input type="submit" value="Guardar">
        <button type="button" id="volver">Volver</button>
    </div>
    </form>`;

    if(id!=0){
        document.getElementById('nombre').value=juguete.nombre;
        document.getElementById('descripcion').value=juguete.descripcion;
        document.getElementById('edadMinima').value=juguete.edadMinima;
        document.getElementById('costeFabricacion').value=juguete.costeFabricacion;
        document.getElementById('tiempoFabricacion').value=juguete.tiempoFabricacion;
        document.getElementById('especialidad').value=juguete.especialidad;
    }
    document.getElementById('volver').addEventListener('click', mostrarJuguetes);
    document.getElementById('formulario').addEventListener('submit', (evento)=>{
        evento.preventDefault();
        guardarJuguete(id);
    });
}

async function guardarJuguete(id){
    let datos={
        nombre: document.getElementById('nombre').value,
        descripcion: document.getElementById('descripcion').value,
        edadMinima: Number(document.getElementById('edadMinima').value),
        costeFabricacion: Number(document.getElementById('costeFabricacion').value),
        tiempoFabricacion: Number(document.getElementById('tiempoFabricacion').value),
        especialidad: document.getElementById('especialidad').value
    };
    try{
        if(id==0){
            await peticionAsync('POST', '/juguetes', datos);
            mostrarInformacion('Juguete creado corretacmente');
        }else{
            await peticionAsync('PUT', `/juguetes/${id}`, datos);
            mostrarInformacion('juguete actualizao');
        }
        mostrarJuguetes();
    }catch(error){
        mostrarInformacion(error.message);
    }
}





//-----Arranque de la app-----
document.getElementById('limpiar').addEventListener('click', limpiarInformacion);
//enlaceds de la cabecera
document.querySelector('a[href="#inicio"]').addEventListener('click', mostrarOrdenes);
document.querySelector('a[href="#elfos"]').addEventListener('click', mostrarElfos);
document.querySelector('a[href="#juguetes"]').addEventListener('click', mostrarJuguetes);

//vista inicial
mostrarOrdenes();

//ESTO ES PARA PROBAR QUE FUNCIONA LA PETICION console.log(await peticionAsync('GET','/ordenes'));
