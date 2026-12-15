// =====================================================================
// negocio.js  ·  Habla con la API. NO toca el DOM.
// =====================================================================

// ---------- 1. CONFIGURACIÓN Y ESTADO (privado) ----------
const URL_BASE = 'http://localhost:8000';
let token = null;     // el JWT que nos da el login
let usuario = null;   // { usuarioId, username, tipo, nombre }


// ---------- 2. SESIÓN EN sessionStorage (privado) ----------
function guardarSesion() {
    // sessionStorage solo guarda texto: convertimos el objeto con JSON.stringify
    sessionStorage.setItem('sesion', JSON.stringify({ token: token, usuario: usuario }));
}

function borrarSesion() {
    token = null;
    usuario = null;
    sessionStorage.removeItem('sesion');
}


// ---------- 3. LA FUNCIÓN CENTRAL DE PETICIONES (privado) ----------
// metodo: 'GET', 'POST', 'PUT', 'DELETE'
// ruta:   '/admin/productos/3'
// cuerpo: objeto JS a enviar (opcional)
async function peticionAsync(metodo, ruta, cuerpo) {
    // 3.1 Preparamos las opciones de fetch
    let opciones = { method: metodo, headers: {} };

    if (cuerpo !== undefined) {
        opciones.headers['Content-Type'] = 'application/json';
        opciones.body = JSON.stringify(cuerpo);
    }
    if (token !== null) {
        opciones.headers['Authorization'] = `Bearer ${token}`;
    }

    // 3.2 Hacemos la petición. Si el servidor está apagado, fetch lanza error
    let respuesta;
    try {
        respuesta = await fetch(URL_BASE + ruta, opciones);
    } catch (error) {
        throw new Error('No se puede conectar con el servidor');
    }

    // 3.3 Respuesta correcta (200-299)
    if (respuesta.ok) {
        if (respuesta.status === 204) {
            return null;                    // 204 No Content: no hay cuerpo, NO llamar a json()
        }
        return await respuesta.json();
    }

    // 3.4 Respuesta con error: intentamos leer el cuerpo con la explicación
    let datos = null;
    try {
        datos = await respuesta.json();
    } catch (error) {
        datos = null;                       // a veces el error no viene en JSON
    }

    // 3.5 401 con sesión abierta = token caducado o falso → cerramos la sesión
    if (respuesta.status === 401 && token !== null) {
        borrarSesion();
    }

    throw new Error(interpretarError(respuesta.status, datos));
}


// ---------- 4. INTERPRETAR ERRORES (privado) ----------
function interpretarError(codigo, datos) {
    let detalle = obtenerMensaje(datos);
    let mensaje;
    switch (codigo) {
        case 400: mensaje = `Petición incorrecta (400): ${detalle}`; break;
        case 401: mensaje = `No autorizado (401): ${detalle}`; break;
        case 403: mensaje = `Sin permisos (403): ${detalle}`; break;
        case 404: mensaje = `No encontrado (404): ${detalle}`; break;
        case 422: mensaje = `Datos no válidos (422): ${detalle}`; break;
        default:  mensaje = `Error del servidor (${codigo}): ${detalle}`;
    }
    return mensaje;
}

// El 422 trae "detail" de DOS formas:
//   texto  → { detail: "El username ya existe" }
//   array  → { detail: [ { loc: ["body","precio"], msg: "..." }, ... ] }
function obtenerMensaje(datos) {
    if (datos === null || datos.detail === undefined) {
        return 'sin más información';
    }
    if (typeof datos.detail === 'string') {
        return datos.detail;
    }
    let texto = '';
    for (let i in datos.detail) {
        let error = datos.detail[i];
        let campo = error.loc[error.loc.length - 1];   // último elemento de loc = el campo
        texto += `${campo}: ${error.msg}. `;
    }
    return texto;
}


// =====================================================================
// FUNCIONES PÚBLICAS (export) · una por operación de la API
// =====================================================================

// ---------- Sesión ----------
export function haySesion() {
    return token !== null;
}

export function obtenerUsuario() {
    return usuario;
}

export async function iniciarSesionAsync(username, password) {
    let datos = await peticionAsync('POST', '/auth/login', { username: username, password: password });
    token = datos.access_token;                       // ¡con guion bajo!
    usuario = {
        usuarioId: datos.usuarioId,
        username: datos.username,
        tipo: datos.tipo,
        nombre: datos.nombre
    };
    guardarSesion();
    return usuario;
}

export async function cerrarSesionAsync() {
    try {
        await peticionAsync('POST', '/auth/logout');
    } catch (error) {
        // da igual si falla: la sesión se borra en el cliente igualmente
    }
    borrarSesion();
}

// Al arrancar: si hay sesión guardada la recuperamos y comprobamos que el token sigue valiendo
export async function recuperarSesionAsync() {
    let texto = sessionStorage.getItem('sesion');
    if (texto === null) {
        return;                                       // no había sesión
    }
    let sesion = JSON.parse(texto);
    token = sesion.token;
    usuario = sesion.usuario;
    await peticionAsync('GET', '/usuarios/me');       // si el token no vale → 401 → borrarSesion()
}

// ---------- Catálogo (público) ----------
export async function obtenerProductosAsync(categoria) {
    let ruta = '/productos';
    if (categoria !== '') {
        ruta += `?categoria=${categoria}`;            // parámetro de consulta
    }
    return await peticionAsync('GET', ruta);
}

// ---------- Administrar productos ----------
export async function obtenerProductosAdminAsync() {
    return await peticionAsync('GET', '/admin/productos');
}

export async function crearProductoAsync(producto) {
    return await peticionAsync('POST', '/admin/productos', producto);
}

export async function modificarProductoAsync(productoId, producto) {
    return await peticionAsync('PUT', `/admin/productos/${productoId}`, producto);
}

export async function eliminarProductoAsync(productoId) {
    return await peticionAsync('DELETE', `/admin/productos/${productoId}`);
}

// ---------- Administrar usuarios ----------
export async function obtenerUsuariosAsync() {
    return await peticionAsync('GET', '/admin/usuarios');
}

export async function cambiarEstadoUsuarioAsync(usuarioId, activo) {
    return await peticionAsync('PUT', `/admin/usuarios/${usuarioId}/estado`, { activo: activo });
}

export async function eliminarUsuarioAsync(usuarioId) {
    return await peticionAsync('DELETE', `/admin/usuarios/${usuarioId}`);
}
