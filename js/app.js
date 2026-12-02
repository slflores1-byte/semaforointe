
const rojo = document.getElementById("rojo");
const amarillo = document.getElementById("amarillo");
const verde = document.getElementById("verde");

const botonI = document.getElementById("btnIniciar");
const botonD = document.getElementById("btnDetener");
const velocidad = document.getElementById("velocidad");

const contador = document.getElementById("contador");
const estado = document.getElementById("estadoActual");

let tiempo;
let activo = false;

function cambiarLuz() {

    if (!activo) return;

    let luzActual;
    let nombreLuz;
    let duracion;

    if (rojo.classList.contains("encendido")) {

        rojo.classList.remove("encendido");
        verde.classList.add("encendido");

        luzActual = verde;
        nombreLuz = "Verde";
        duracion = 8;

    } else if (verde.classList.contains("encendido")) {

        verde.classList.remove("encendido");
        amarillo.classList.add("encendido");

        luzActual = amarillo;
        nombreLuz = "Amarillo";
        duracion = 2;

    } else {

        amarillo.classList.remove("encendido");
        rojo.classList.add("encendido");

        luzActual = rojo;
        nombreLuz = "Rojo";
        duracion = 10;
    }

    estado.textContent = nombreLuz;

    cuentaRegresiva(duracion);
}

function cuentaRegresiva(duracion) {

    if (!activo) return;

    let segundos = duracion;

    function cuenta() {

        if (!activo) return;

        contador.textContent = segundos;

        segundos--;

        if (segundos >= 0) {

            tiempo = setTimeout(cuenta, obtenerVelocidad());

        } else {

            cambiarLuz();
        }
    }

    cuenta();
}

function obtenerVelocidad() {

    if (velocidad.value === "rapida") {
        return 500;
    } else {
        return 1000;
    }
}

botonI.addEventListener("click", () => {

    if (activo) return;

    activo = true;

    rojo.classList.remove("encendido");
    amarillo.classList.remove("encendido");
    verde.classList.remove("encendido");

    rojo.classList.add("encendido");

    estado.textContent = "Rojo";

    botonI.disabled = true;
    botonD.disabled = false;

    cuentaRegresiva(10);
});

botonD.addEventListener("click", () => {

    activo = false;

    clearTimeout(tiempo);

    rojo.classList.remove("encendido");
    amarillo.classList.remove("encendido");
    verde.classList.remove("encendido");

    contador.textContent = "--";
    estado.textContent = "Detenido";

    botonI.disabled = false;
    botonD.disabled = true;
});

botonD.disabled = true;
