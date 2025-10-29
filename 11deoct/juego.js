const sprite = document.querySelector('.player  ');

function precionar() {
  sprite.classList.add('saltar');

  // Elimina la clase después de que termine la animación para poder reutilizarla
  setTimeout(() => {
    sprite.classList.remove('saltar');
  }, 500); // mismo tiempo que dura la animación
}

sprite.addEventListener('click', precionar);