function BuscarP(id, nombre, tipo, imagen) {
    this.id = id;
    this.nombre = nombre;
    this.tipo = tipo;
    this.imagen = imagen;
}

let pokedexArray = [];

// Cargar JSON de Pokémon al iniciar
fetch("pokedexprimeragenneracion.json")
    .then(response => response.json())
    .then(data => {
        // Guardar todos los Pokémon en el array
        data.forEach(p => {
            let id = p.id;
            let nombre = p.nombre.toLowerCase(); // minúsculas para búsqueda
            let tipo = p.tipo.map(t => t.toLowerCase()); // tipos en minúsculas
            let imagen = p.imagen;
            pokedexArray.push(new BuscarP(id, nombre, tipo, imagen));
        });
    });

// 🔹 Función para mostrar resultados
function mostrarResultados(resultados, contenedor) {
    contenedor.innerHTML = ""; // limpiar antes

    if (resultados.length > 0) {
        resultados.forEach(pokemon => {
            contenedor.innerHTML += `
                <div style="border:1px solid #ccc; padding:10px; margin:10px; display:inline-block; text-align:center; width:150px;">
                    <p><b>#${pokemon.id} - ${pokemon.nombre.charAt(0).toUpperCase() + pokemon.nombre.slice(1)}</b></p>
                    <p>Tipo: ${pokemon.tipo.join(", ")}</p>
                    <img src="${pokemon.imagen}" alt="${pokemon.nombre}">
                </div>
            `;
        });
    } else {
        contenedor.innerHTML = `<p style="color:red;">❌ No se encontraron resultados.</p>`;
    }
}

// 🔹 Evento del botón de búsqueda por ID o Nombre
document.getElementById("searchButton").addEventListener("click", () => {
    let input = document.getElementById("idInput").value.trim().toLowerCase();
    let result = document.getElementById("result");
    let resultados = [];

    if (!input) {
        result.innerHTML = `<p style="color:red;">⚠️ Ingresa un número o nombre válido.</p>`;
        return;
    }

    // Buscar por ID
    if (!isNaN(input)) {
        let idBuscado = parseInt(input);
        resultados = pokedexArray.filter(p => p.id === idBuscado);
    }
    // Buscar por nombre
    else {
        resultados = pokedexArray.filter(p => p.nombre === input);
    }

    mostrarResultados(resultados, result);
});

// 🔹 Evento del botón de búsqueda por tipo
document.getElementById("searchTypeButton").addEventListener("click", () => {
    let tipoSeleccionado = document.getElementById("typeSelect").value;
    let result = document.getElementById("result");

    if (!tipoSeleccionado) {
        result.innerHTML = `<p style="color:red;">⚠️ Selecciona un tipo de Pokémon.</p>`;
        return;
    }

    let resultados = pokedexArray.filter(p => p.tipo.includes(tipoSeleccionado.toLowerCase()));
    mostrarResultados(resultados, result);
});