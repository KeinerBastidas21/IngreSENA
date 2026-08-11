const URL = "http://127.0.0.1:8000/api/equipos/";

export async function listarEquipos(filtros = {}) {

    const params = new URLSearchParams();

    Object.entries(filtros).forEach(([clave, valor]) => {
        if (valor) params.append(clave, valor);
    });

    const url = params.toString() ? `${URL}?${params}` : URL;

    const respuesta = await fetch(url);

    return await respuesta.json();
}

export async function registrarEquipo(datos) {

    const respuesta = await fetch(URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
        },

        body: JSON.stringify(datos),

    });

    return await respuesta.json();
}
