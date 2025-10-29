function precionar() {
  function saltar() {
    const player = document.querySelector('.player');
    player.classList.add('saltar');

    setTimeout(() => {
      player.classList.remove('saltar');
    }, 500); // duración de la animación
  }

  saltar(); // ejecuta la acción interna
}

// el evento se asocia a la misma función que lo contiene
document.querySelector('.player').addEventListener('click', precionar);