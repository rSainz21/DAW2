const url = "http://127.0.0.1:8000"
const token = ""
const datosUser = "admin123"

export async function llamadaApi(url, datos = null, metodo = "GET") {
    try {
        const opciones = {
            method: metodo,
            headers: {}
        };

        // Si hay datos, los enviamos en formato JSON
        if (datos !== null) {
            opciones.headers["Content-Type"] = "application/json";
            opciones.body = JSON.stringify(datos);
        }

        const respuesta = await fetch(url, opciones);

        if (respuesta.ok) {
            const data = await respuesta.json();
            console.log("Datos recibidos: ", data);
            return data;
        } else {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

    } catch (error) {
        throw error;
    }
}

/*export async function llamadaApi() {
    try {
        const endpoint = `${url}/productos`
        const respuesta = await fetch(endpoint)
        if (!respuesta.ok) {
            throw new Error("Error http: ", respuesta.status)
        }
        const data = await respuesta.json()
        console.log("Datos recibidos: ", data)
        return data
    } catch (error) {
        return null
    }
}

export async function getProductos(url) {
    try {
        const respuesta = await fetch(url)
        if (!respuesta.ok) {
            throw new Error("Error http: ", respuesta.status)
        }
        const data = await respuesta.json()
        console.log("Datos recibidos: ", data)
        return data
    } catch (error) {
        return null
    }
}
*/