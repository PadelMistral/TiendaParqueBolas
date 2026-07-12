// Funcion para mostrar elementos cuando aparecen en pantalla al hacer scroll
function mostrarAlHacerScroll() {
    let elementos = document.querySelectorAll(".aparecer");

    for (let i = 0; i < elementos.length; i++) {
        // Miro si el elemento ya esta en pantalla
        let posicion = elementos[i].getBoundingClientRect().top;

        // Si la parte de arriba del elemento esta dentro de la pantalla
        if (posicion < window.innerHeight - 60) {
            // Le pongo la clase 'visto' para que se muestre
            elementos[i].classList.add("visto");
        }
    }
}

// Cuando el usuario hace scroll, ejecuto la funcion
window.addEventListener("scroll", mostrarAlHacerScroll);

mostrarAlHacerScroll();