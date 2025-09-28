function BuscarP(id, nombre, tipo, imagen, forma = null) {
    this.id = id;
    this.nombre = nombre;
    this.tipo = tipo;
    this.imagen = imagen;
    this.forma = forma; // null si es el Pokémon base, o "Alola", "Galar", etc.
}

let pokedexArray = [];

// Función para normalizar texto (quita acentos y convierte a minúsculas)
function normalizarTexto(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

fetch("pokedexgen1y3.json")
    .then(response => response.json())
    .then(data => {
        // Cargar Pokémon base y sus formas
        data.forEach(p => {
            pokedexArray.push(new BuscarP(p.id, p.nombre, p.tipo, p.imagen));

            if (p.formas) {
                p.formas.forEach(f => {
                    pokedexArray.push(
                        new BuscarP(p.id, p.nombre, f.tipo, f.imagen, f.forma)
                    );
                });
            }
        });

        // Botón de búsqueda única
        document.getElementById("searchButton").addEventListener("click", () => {
            let query = normalizarTexto(document.getElementById("searchInput").value.trim());
            let resultados = [];

            if (!query) {
                mostrarResultados([]);
                return;
            }

            // Si es un número → buscar por ID
            if (!isNaN(query)) {
                let id = parseInt(query);
                resultados = pokedexArray.filter(p => p.id === id);
            } else {
                // Buscar por nombre parcial
                resultados = pokedexArray.filter(p => 
                    normalizarTexto(p.nombre).includes(query)
                );

                // Si no encuentra por nombre, buscar por tipo (parcial)
                if (resultados.length === 0) {
                    resultados = pokedexArray.filter(p => 
                        p.tipo.some(t => normalizarTexto(t).includes(query))
                    );
                }
            }

            mostrarResultados(resultados);
        });

        // 🖼 Mostrar resultados
        function mostrarResultados(encontrados) {
            let result = document.getElementById("result");
            result.innerHTML = "";

            if (encontrados.length > 0) {
                encontrados.forEach(p => {
                    result.innerHTML += `
                        <div style="border:1px solid #ccc; padding:10px; margin:5px; display:inline-block; text-align:center;">
                            <p><b>#${p.id} - ${p.nombre}${p.forma ? " (" + p.forma + ")" : ""}</b></p>
                            <p>Tipo: ${p.tipo.join(", ")}</p>
                            <img src="${p.imagen}" alt="${p.nombre}">
                        </div>
                    `;
                });
            } else {
                result.innerHTML = "<p>No se encontró ningún Pokémon.</p>";
            }
        }
    });
