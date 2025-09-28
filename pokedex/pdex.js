function BuscarP(id, nombre, tipo, imagen) {
    this.id = id;
    this.nombre = nombre;
    this.tipo = tipo;
    this.imagen = imagen;
}
fetch("pokedex1.json")
    .then(response => response.json())
    .then(data => {
        let pokedexArray = [];

        for (let i = 0; i < 10; i++) {
            let id = data[i].id;
            let nombre = data[i].nombre;
            let tipo = data[i].tipo.join(", "); // unir tipos
            let imagen = data[i].imagen;
            pokedexArray.push(new BuscarP(id, nombre, tipo, imagen));
        }

        let result = document.getElementById("result");
        let pokedex = "";

        pokedexArray.forEach(p => {
            pokedex += `
                <div style="border:1px solid #ccc; padding:10px; margin:5px; display:inline-block; text-align:center;">
                    <p><b>#${p.id} - ${p.nombre}</b></p>
                    <p>Tipo: ${p.tipo}</p>
                    <img src="${p.imagen}" alt="${p.nombre}">
                </div>
            `;
        });

        result.innerHTML = pokedex;
    });