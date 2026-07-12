let slides = document.querySelectorAll("#lista_carrusel .item_slide");
let btnAntes = document.getElementById("btn_prev");
let btnSig = document.getElementById("btn_next");
let divPuntos = document.getElementById("puntos_carr");

let fotoActual = 0;
let temporizador = null;

// slides 
if (slides.length > 0) {

    // Creo un puntito por cada slide
    for (let i = 0; i < slides.length; i++) {
        let punto = document.createElement("button");
        punto.className = "punto_carr";
        punto.setAttribute("data-num", i);

        // Al hacer clic en el punto voy a esa foto
        punto.addEventListener("click", function () {
            pararTimer();
            let num = parseInt(this.getAttribute("data-num"));
            verFoto(num);
            arrancarTimer();
        });

        divPuntos.appendChild(punto);
    }

    // Cojo los puntitos ya creados
    let puntos = document.querySelectorAll(".punto_carr");

    // Marco el primer punto como activo
    if (puntos.length > 0) {
        puntos[0].classList.add("activo");
    }

    // Funcion para mostrar la foto que le paso
    function verFoto(num) {
        // calculo de slidres
        if (num >= slides.length) {
            num = 0;
        }
        // Si me paso del principio vuelvo al final
        if (num < 0) {
            num = slides.length - 1;
        }

        fotoActual = num;

        // Quito el activo de todos los slides
        for (let i = 0; i < slides.length; i++) {
            slides[i].classList.remove("activo");
        }

        // Quito el activo de todos los puntos
        for (let i = 0; i < puntos.length; i++) {
            puntos[i].classList.remove("activo");
        }

        // Pongo activo solo el que toca
        slides[fotoActual].classList.add("activo");
        puntos[fotoActual].classList.add("activo");
    }

    // Funcion para arrancar el pase automatico
    function arrancarTimer() {
        temporizador = setInterval(function () {
            verFoto(fotoActual + 1);
        }, 4000);
    }

    // Funcion para parar el pase automatico
    function pararTimer() {
        clearInterval(temporizador);
    }

    // Boton de anterior
    btnAntes.addEventListener("click", function () {
        pararTimer();
        verFoto(fotoActual - 1);
        arrancarTimer();
    });

    // Boton de siguiente
    btnSig.addEventListener("click", function () {
        pararTimer();
        verFoto(fotoActual + 1);
        arrancarTimer();
    });

    // Arranco el carrusel automatico
    arrancarTimer();
}