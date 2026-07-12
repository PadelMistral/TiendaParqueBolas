let form = document.getElementById("form_presu");
let inpNom = document.getElementById("nombre");
let inpApe = document.getElementById("apellidos");
let inpTel = document.getElementById("telefono");
let inpMail = document.getElementById("email");
let inpDias = document.getElementById("plazo");
let txtTotal = document.getElementById("total");
let chkLegal = document.getElementById("condiciones");
let msgForm = document.getElementById("msg_form");

let radios = document.querySelectorAll('input[name="producto"]');
let checkboxes = document.querySelectorAll('input[name="extras"]');

// -- FUNCION PARA CALCULAR EL PRECIO --

function calcularPrecio() {
    // Busco el producto marcado y cojo su precio
    let precio = 0;
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            precio = parseFloat(radios[i].value);
            break;
        }
    }

    // extras marcados
    for (let i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].checked) {
            precio = precio + parseFloat(checkboxes[i].value);
        }
    }

    // días de antelación
    let dias = parseInt(inpDias.value);
    if (isNaN(dias) || dias < 1) {
        dias = 1;
    }

    // Aplico descuento según los dias
    let descuento = 0;
    if (dias >= 90) {
        descuento = 0.15; // 15%
    } else if (dias >= 60) {
        descuento = 0.10; // 10%
    } else if (dias >= 30) {
        descuento = 0.05; // 5%
    }

    // Calculo el total con descuento
    let total = precio - (precio * descuento);

    // Lo muestro en pantalla
    txtTotal.textContent = total.toFixed(2) + " €";
}

// -- MANEJO DE ERRORES --

function mostrarError(campo, idError, mensaje) {
    document.getElementById(idError).textContent = mensaje;
    campo.classList.add("inp_error");
    return false;
}

function limpiarError(campo, idError) {
    document.getElementById(idError).textContent = "";
    campo.classList.remove("inp_error");
    return true;
}

// -- FUNCIONES DE VALIDACION --

function validarNombre() {
    let valor = inpNom.value.trim();
    let letras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ ]+$/;

    if (valor === "") {
        return mostrarError(inpNom, "err_nom", "El nombre no puede estar vacío.");
    }
    if (!letras.test(valor)) {
        return mostrarError(inpNom, "err_nom", "Solo letras, sin números.");
    }
    if (valor.length > 15) {
        return mostrarError(inpNom, "err_nom", "Máximo 15 letras.");
    }
    return limpiarError(inpNom, "err_nom");
}

function validarApellidos() {
    let valor = inpApe.value.trim();
    let letras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ ]+$/;

    if (valor === "") {
        return mostrarError(inpApe, "err_ape", "Los apellidos no pueden estar vacíos.");
    }
    if (!letras.test(valor)) {
        return mostrarError(inpApe, "err_ape", "Solo letras, sin números.");
    }
    if (valor.length > 40) {
        return mostrarError(inpApe, "err_ape", "Máximo 40 letras.");
    }
    return limpiarError(inpApe, "err_ape");
}

function validarTelefono() {
    let valor = inpTel.value.trim();
    let numeros = /^[0-9]+$/;

    if (valor === "") {
        return mostrarError(inpTel, "err_tel", "El teléfono no puede estar vacío.");
    }
    if (!numeros.test(valor)) {
        return mostrarError(inpTel, "err_tel", "Solo números.");
    }
    if (valor.length !== 9) {
        return mostrarError(inpTel, "err_tel", "Tienen que ser 9 dígitos.");
    }
    return limpiarError(inpTel, "err_tel");
}

function validarEmail() {
    let valor = inpMail.value.trim();
    let tieneArroba = valor.includes("@");
    let tienePunto = valor.includes(".");

    if (valor === "") {
        return mostrarError(inpMail, "err_mail", "El correo no puede estar vacío.");
    }
    if (!tieneArroba || !tienePunto) {
        return mostrarError(inpMail, "err_mail", "Falta el @ o el punto.");
    }
    return limpiarError(inpMail, "err_mail");
}

// -- RECALCULO DE PRECIO --

for (let i = 0; i < radios.length; i++) {
    radios[i].addEventListener("change", calcularPrecio);
}

for (let i = 0; i < checkboxes.length; i++) {
    checkboxes[i].addEventListener("change", calcularPrecio);
}

inpDias.addEventListener("input", calcularPrecio);

// -- VALIDACION CUANDO EL USUARIO SALE DEL CAMPO --

inpNom.addEventListener("blur", validarNombre);
inpApe.addEventListener("blur", validarApellidos);
inpTel.addEventListener("blur", validarTelefono);
inpMail.addEventListener("blur", validarEmail);

// -- ENVIO DEL FORMULARIO --

form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Valido todos los campos
    let nomOk = validarNombre();
    let apeOk = validarApellidos();
    let telOk = validarTelefono();
    let mailOk = validarEmail();

    // Compruebo las condiciones
    if (!chkLegal.checked) {
        document.getElementById("err_legal").textContent = "Tienes que aceptar las condiciones.";
    } else {
        document.getElementById("err_legal").textContent = "";
    }

    // mensaje de éxito
    if (nomOk && apeOk && telOk && mailOk && chkLegal.checked) {
        msgForm.textContent = "¡Listo! Presupuesto enviado.";
        msgForm.className = "ok";
    } else {
        msgForm.textContent = "Revisa los campos con errores.";
        msgForm.className = "ko";
    }
});

// -- RESTABLECER --

form.addEventListener("reset", function () {
    setTimeout(function () {
        // Limpio todos los mensajes de error
        let errores = document.querySelectorAll(".msg_err");
        for (let i = 0; i < errores.length; i++) {
            errores[i].textContent = "";
        }

        // Quito los bordes rojos de los campos
        let camposMal = document.querySelectorAll(".inp_error");
        for (let i = 0; i < camposMal.length; i++) {
            camposMal[i].classList.remove("inp_error");
        }

        // Limpio el mensaje del formulario
        msgForm.textContent = "";
        msgForm.className = "";

        // Recalculo el precio
        calcularPrecio();
    }, 20);
});

// Calculo el precio al cargar la página
calcularPrecio();