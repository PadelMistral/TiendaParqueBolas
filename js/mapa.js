let latParque = 39.492;
let lngParque = -0.3885;

// creo el mapa centrado en el parque con zoom 16
let mapa = L.map("mapa").setView([latParque, lngParque], 16);

// cargo los tiles de OpenStreetMap (las imagenes del mapa)
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(mapa);

// pongo el marcador del parque con un popup
L.marker([latParque, lngParque])
  .addTo(mapa)
  .bindPopup("<strong>BeniPark</strong><br>Calle Plátanos 34")
  .openPopup();

// guardo el marcador del usuario y la linea de ruta para poder borrarlos luego
let marcadorUsuario = null;
let lineaRuta = null;

// al pulsar el boton de calcular ruta
document.getElementById("btn_ruta").addEventListener("click", function () {
  let cajaTxt = document.getElementById("txt_ruta");
  cajaTxt.textContent = "Calculando ruta...";
  cajaTxt.classList.add("activo"); // esto hace que aparezca (en CSS esta display:none por defecto)

  // pido la ubicacion del usuario al navegador
  navigator.geolocation.getCurrentPosition(
    function (posicion) {
      // si el usuario acepta, cojo sus coordenadas
      let latUsuario = posicion.coords.latitude;
      let lngUsuario = posicion.coords.longitude;

      // si ya habia un marcador o ruta anterior los borro
      if (marcadorUsuario) mapa.removeLayer(marcadorUsuario);
      if (lineaRuta) mapa.removeLayer(lineaRuta);

      // pongo un marcador donde esta el usuario
      marcadorUsuario = L.marker([latUsuario, lngUsuario])
        .addTo(mapa)
        .bindPopup("Tu ubicación")
        .openPopup();

      // llamo a la API de OSRM para calcular la ruta en coche
      // le paso: lng,lat del usuario y lng,lat del parque
      let urlRuta =
        "https://router.project-osrm.org/route/v1/driving/" +
        lngUsuario +
        "," +
        latUsuario +
        ";" +
        lngParque +
        "," +
        latParque +
        "?overview=full&geometries=geojson";

      fetch(urlRuta)
        .then(function (respuesta) {
          return respuesta.json();
        })
        .then(function (datos) {
          // los puntos de la ruta vienen en formato [lng, lat]
          // leaflet los necesita en [lat, lng] asi que los doy la vuelta
          let puntos = datos.routes[0].geometry.coordinates;
          let puntosLeaflet = [];
          for (let i = 0; i < puntos.length; i++) {
            puntosLeaflet.push([puntos[i][1], puntos[i][0]]);
          }

          // dibujo la linea de la ruta en el mapa
          lineaRuta = L.polyline(puntosLeaflet, {
            color: "#1e90ff",
            weight: 5,
            opacity: 0.8,
          }).addTo(mapa);

          // encuadro el mapa para que se vea toda la ruta
          mapa.fitBounds(lineaRuta.getBounds(), { padding: [30, 30] });

          // muestro la distancia en kilometros
          let km = (datos.routes[0].distance / 1000).toFixed(1);
          cajaTxt.textContent = "Distancia aproximada: " + km + " km en coche";
        })
        .catch(function () {
          cajaTxt.textContent =
            "No se pudo calcular la ruta. Comprueba la conexion.";
        });
    },

    function () {
      // si el usuario no da permiso de ubicacion
      cajaTxt.textContent =
        "Activa la ubicación en el navegador para calcular la ruta.";
    },
  );
});
