var contenedor = document.getElementById("cont_noticias");

// si existe el contenedor en la pagina, cargo las noticias
if (contenedor) {

    // creo el objeto para hacer la peticion
    var peticion = new XMLHttpRequest();

    // digo que quiero leer el archivo json
    peticion.open("GET", "./data/noticias.json");

    // cuando termina de cargar miro si fue bien o mal
    peticion.onload = function () {
        if (peticion.status === 200) {
            // fue bien, convierto el texto json en un objeto de javascript
            var datos = JSON.parse(peticion.responseText);

            // borro el mensaje de "cargando..."
            contenedor.innerHTML = "";

            // para cada noticia creo un articulo y lo meto en el contenedor
            for (var i = 0; i < datos.noticias.length; i++) {
                var n = datos.noticias[i];

                // cambio el formato de la fecha de AAAA-MM-DD a DD/MM/AAAA
                var partes = n.fecha.split("-");
                var fechaBonita = partes[2] + "/" + partes[1] + "/" + partes[0];

                // creo el elemento HTML de la noticia
                var articulo = document.createElement("article");
                articulo.className = "noticia";
                articulo.innerHTML =
                    "<h3><i class='fa-solid fa-bullhorn'></i> " + n.titulo + "</h3>" +
                    "<p class='fecha_noti'><i class='fa-regular fa-calendar'></i> " + fechaBonita + "</p>" +
                    "<p>" + n.resumen + "</p>";

                // lo añado al contenedor
                contenedor.appendChild(articulo);
            }

        } else {
            // algo fallo con el servidor
            contenedor.innerHTML = "<p class='txt_ajax_err'>No se pudieron cargar las noticias.</p>";
        }
    };

    // si hay error de red (por ejemplo si abres el html directamente sin servidor)
    peticion.onerror = function () {
        contenedor.innerHTML =
            "<p class='txt_ajax_err'>" +
            "Las noticias no cargan porque hace falta un servidor. " +
            "Prueba a abrir el proyecto con Live Server." +
            "</p>";
    };

    // mando la peticion
    peticion.send();
}
