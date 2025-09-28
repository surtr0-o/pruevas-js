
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
            let nombre = p.nombre;
            let tipo = p.tipo.join(", ");
            let imagen = p.imagen;
            pokedexArray.push(new BuscarP(id, nombre, tipo, imagen));
        });
    });


// Evento del botón
document.getElementById("searchButton").addEventListener("click", () => {
    let idBuscado = parseInt(document.getElementById("idInput").value);
    let result = document.getElementById("result");

    // Validación
    if (isNaN(idBuscado) || idBuscado < 1 || idBuscado > 151) {
        result.innerHTML = `<p style="color:red;">⚠️ Ingresa un número válido entre 1 y 151.</p>`;
        return;
    }

    // Buscar Pokémon por id
    let pokemon = pokedexArray.find(p => p.id === idBuscado);

    if (pokemon) {
        result.innerHTML = `
            <div style="border:1px solid #ccc; padding:10px; margin:10px; display:inline-block; text-align:center;">
                <p><b>#${pokemon.id} - ${pokemon.nombre}</b></p>
                <p>Tipo: ${pokemon.tipo}</p>
                <img src="${pokemon.imagen}" alt="${pokemon.nombre}">
            </div>
        `;
    } else {
        result.innerHTML = `<p style="color:red;">❌ No se encontró el Pokémon con ID ${idBuscado}.</p>`;
    }
});
