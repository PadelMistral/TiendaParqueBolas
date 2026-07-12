// Galeria de fotos con filtros y modal para ver la foto grande
let fotos = [
  {
    tit: "Piscina de bolas",
    tipo: "juegos",
    url: "../assets/images/dino_4_800x450.jpeg",
  },
  {
    tit: "Toboganes",
    tipo: "juegos",
    url: "../assets/images/ilusion-paterna-1024x683.jpg",
  },
  {
    tit: "Cumple de Lucia",
    tipo: "cumples",
    url: "../assets/images/images (1).jpg",
  },
  {
    tit: "Globos y fiestas",
    tipo: "fiestas",
    url: "../assets/images/globoflexia-diverfacil.jpg",
  },
  {
    tit: "Zona de colchonetas",
    tipo: "juegos",
    url: "../assets/images/Ico-Equi-5.jpeg",
  },
  {
    tit: "Cumple de Pablo",
    tipo: "cumples",
    url: "../assets/images/mejores-parques-bolas-ninos-madrid.jpeg",
  },
  {
    tit: "Merienda",
    tipo: "fiestas",
    url: "../assets/images/parque-infantil-las-bolas-lo-mejor-de-getafe-12-600x375.webp",
  },
  { tit: "Tunel de juegos", tipo: "juegos", url: "../assets/images/2.jpg" },
  { tit: "Animador", tipo: "fiestas", url: "../assets/images/images.jpg" },
];

// Cojo los elementos del HTML que necesito
let contGal = document.getElementById("cont_gal");
let modal = document.getElementById("modal_img");
let imgModal = document.getElementById("img_modal");
let titModal = document.getElementById("tit_modal");
let btnCierra = document.getElementById("btn_cierra_modal");
let botonesFiltro = document.querySelectorAll(".btn_filt");

// Funcion para mostrar las fotos segun el filtro
function pintarFotos(filtro) {
  // Limpio la galeria
  contGal.innerHTML = "";

  let contador = 0;

  // Recorro todas las fotos
  for (let i = 0; i < fotos.length; i++) {
    // Si el filtro no es "todos" y la foto no es de ese tipo, me la salto
    if (filtro !== "todos" && fotos[i].tipo !== filtro) {
      continue;
    }

    // Creo el HTML de cada foto
    let htmlFoto =
      "<div class='item_gal item_gal_nuevo' style='animation-delay: " +
      contador * 0.07 +
      "s'>" +
      "<img src='" +
      fotos[i].url +
      "' alt='" +
      fotos[i].tit +
      "'>" +
      "<div class='capa_lupa'><i class='fa-solid fa-magnifying-glass-plus'></i></div>" +
      "<p class='tit_gal'>" +
      fotos[i].tit +
      "</p>" +
      "</div>";

    // Añado el HTML a la galeria
    contGal.innerHTML = contGal.innerHTML + htmlFoto;

    contador++;
  }

  // eventos de clic a cada foto
  let items = document.querySelectorAll(".item_gal_nuevo");
  let indiceFoto = 0;

  for (let i = 0; i < items.length; i++) {
    // Busco la foto que corresponde a este item
    let fotoActual = null;
    let fotosMostradas = 0;

    for (let j = 0; j < fotos.length; j++) {
      if (filtro === "todos" || fotos[j].tipo === filtro) {
        if (fotosMostradas === i) {
          fotoActual = fotos[j];
          break;
        }
        fotosMostradas++;
      }
    }

    // Creo una variable para guardar la foto
    let fotoParaClic = fotoActual;

    // Añado el evento de clic
    items[i].addEventListener("click", function () {
      abrirModal(fotoParaClic.url, fotoParaClic.tit);
    });
  }
}

// Funcion para abrir el modal con la imagen grande
function abrirModal(url, titulo) {
  imgModal.src = url;
  imgModal.alt = titulo;
  titModal.textContent = titulo;
  modal.classList.remove("no_se_ve");
}

// Funcion para cerrar el modal
function cerrarModal() {
  modal.classList.add("no_se_ve");
  imgModal.src = "";
}

// Cuando hago clic en el boton de cerrar
btnCierra.addEventListener("click", function () {
  cerrarModal();
});

// Cuando hago clic fuera de la imagen (en el fondo oscuro)
modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    cerrarModal();
  }
});

// Configuro los botones de filtro
for (let i = 0; i < botonesFiltro.length; i++) {
  botonesFiltro[i].addEventListener("click", function () {
    // Quito la clase activo de todos los botones
    for (let j = 0; j < botonesFiltro.length; j++) {
      botonesFiltro[j].classList.remove("activo");
    }

    // Pongo la clase activo en el boton pulsado
    botonesFiltro[i].classList.add("activo");

    let filtro = botonesFiltro[i].id;

    // Muestro las fotos con ese filtro
    pintarFotos(filtro);
  });
}

// muestro todas las fotos
pintarFotos("todos");
