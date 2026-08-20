const botonComenzar = document.getElementById("btnComenzar");
const juegos = document.getElementById("juegos");

botonComenzar.addEventListener("click", function() {

    juegos.style.display = "block";

    juegos.scrollIntoView({
        behavior: "smooth"
    });

});
function abrirJuego(juego) {

    if (juego === "tresEnRaya") {

        const juegoTres = document.getElementById("tresEnRaya");

        juegoTres.style.display = "block";

        juegoTres.scrollIntoView({
            behavior: "smooth"
        });
    }

   if (juego === "snake") {

    const juegoSnake = document.getElementById("snake");

    juegoSnake.style.display = "block";

    juegoSnake.scrollIntoView({
        behavior: "smooth"
    });

}

   if (juego === "ppt") {

    const juegoPPT = document.getElementById("ppt");

    juegoPPT.style.display = "block";

    juegoPPT.scrollIntoView({
        behavior: "smooth"
    });

}

}
// =========================
// TRES EN RAYA
// =========================

let tableroTres = ["", "", "", "", "", "", "", ""];
let jugadorActual = "❌";
let juegoTerminado = false;


function jugarCasilla(posicion) {

    if (tableroTres[posicion] !== "" || juegoTerminado) {
        return;
    }

    tableroTres[posicion] = jugadorActual;

    const casillas = document.querySelectorAll(".tablero button");

    casillas[posicion].textContent = jugadorActual;

    comprobarGanador();

    if (!juegoTerminado) {

        if (jugadorActual === "❌") {
            jugadorActual = "⭕";
        } else {
            jugadorActual = "❌";
        }

        document.getElementById("turno").textContent =
            "Turno: " + jugadorActual;
    }
}


function comprobarGanador() {

    const combinaciones = [

        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],

        [0, 4, 8],
        [2, 4, 6]

    ];


    for (let combinacion of combinaciones) {

        const [a, b, c] = combinacion;

        if (
            tableroTres[a] !== "" &&
            tableroTres[a] === tableroTres[b] &&
            tableroTres[a] === tableroTres[c]
        ) {

            document.getElementById("resultado").textContent =
                "🎉 ¡Ganó " + jugadorActual + "!";

            juegoTerminado = true;

            return;
        }
    }


    if (!tableroTres.includes("")) {

        document.getElementById("resultado").textContent =
            "🤝 ¡Empate!";

        juegoTerminado = true;
    }
}


function reiniciarTresEnRaya() {

    tableroTres = ["", "", "", "", "", "", "", ""];

    jugadorActual = "❌";

    juegoTerminado = false;

    const casillas = document.querySelectorAll(".tablero button");

    casillas.forEach(function(casilla) {
        casilla.textContent = "";
    });

    document.getElementById("turno").textContent =
        "Turno: ❌";

    document.getElementById("resultado").textContent = "";
}
// =========================
// 🐍 SNAKE
// =========================

const canvasSnake = document.getElementById("canvasSnake");
const ctxSnake = canvasSnake.getContext("2d");

let snake = [];
let comidaSnake = {};

let direccionSnake = "RIGHT";

let puntuacionSnake = 0;

let juegoSnakeActivo = false;

let intervaloSnake;


// INICIAR SNAKE
function iniciarSnake() {

    snake = [
        { x: 200, y: 200 },
        { x: 180, y: 200 },
        { x: 160, y: 200 }
    ];

    direccionSnake = "RIGHT";

    puntuacionSnake = 0;

    juegoSnakeActivo = true;

    document.getElementById("puntuacionSnake").textContent = "0";

    document.getElementById("resultadoSnake").textContent = "";

    crearComidaSnake();

    clearInterval(intervaloSnake);

    intervaloSnake = setInterval(moverSnake, 120);

    dibujarSnake();
}


// CREAR COMIDA
function crearComidaSnake() {

    comidaSnake = {

        x: Math.floor(Math.random() * 20) * 20,

        y: Math.floor(Math.random() * 20) * 20

    };
}


// MOVER SNAKE
function moverSnake() {

    if (!juegoSnakeActivo) {
        return;
    }

    let cabeza = {
        x: snake[0].x,
        y: snake[0].y
    };


    if (direccionSnake === "RIGHT") {
        cabeza.x += 20;
    }

    if (direccionSnake === "LEFT") {
        cabeza.x -= 20;
    }

    if (direccionSnake === "UP") {
        cabeza.y -= 20;
    }

    if (direccionSnake === "DOWN") {
        cabeza.y += 20;
    }


    // CHOCAR CON LAS PAREDES

    if (
        cabeza.x < 0 ||
        cabeza.x >= canvasSnake.width ||
        cabeza.y < 0 ||
        cabeza.y >= canvasSnake.height
    ) {

        terminarSnake();

        return;
    }


    // CHOCAR CON EL CUERPO

    for (let parte of snake) {

        if (
            cabeza.x === parte.x &&
            cabeza.y === parte.y
        ) {

            terminarSnake();

            return;
        }
    }


    snake.unshift(cabeza);


    // COMER LA COMIDA

    if (
        cabeza.x === comidaSnake.x &&
        cabeza.y === comidaSnake.y
    ) {

        puntuacionSnake++;

        document.getElementById("puntuacionSnake").textContent =
            puntuacionSnake;

        crearComidaSnake();

    } else {

        snake.pop();

    }


    dibujarSnake();
}


// DIBUJAR SNAKE
function dibujarSnake() {

    ctxSnake.clearRect(
        0,
        0,
        canvasSnake.width,
        canvasSnake.height
    );


    // COMIDA

    ctxSnake.fillStyle = "red";

    ctxSnake.fillRect(
        comidaSnake.x,
        comidaSnake.y,
        20,
        20
    );


    // SERPIENTE

    ctxSnake.fillStyle = "lime";

    for (let parte of snake) {

        ctxSnake.fillRect(
            parte.x,
            parte.y,
            20,
            20
        );

    }
}


// GAME OVER
function terminarSnake() {

    juegoSnakeActivo = false;

    clearInterval(intervaloSnake);

    document.getElementById("resultadoSnake").textContent =
        "💀 GAME OVER — Puntuación: " + puntuacionSnake;
}


// CONTROLES DEL TECLADO

document.addEventListener("keydown", function(event) {

    if (
        event.key === "ArrowUp" &&
        direccionSnake !== "DOWN"
    ) {

        direccionSnake = "UP";

    }


    if (
        event.key === "ArrowDown" &&
        direccionSnake !== "UP"
    ) {

        direccionSnake = "DOWN";

    }


    if (
        event.key === "ArrowLeft" &&
        direccionSnake !== "RIGHT"
    ) {

        direccionSnake = "LEFT";

    }


    if (
        event.key === "ArrowRight" &&
        direccionSnake !== "LEFT"
    ) {

        direccionSnake = "RIGHT";

    }

});
// =========================
// ✊ PIEDRA, PAPEL O TIJERA
// =========================

let puntosJugador = 0;
let puntosComputadora = 0;


function jugarPPT(eleccionJugador) {

    const opciones = [
        "piedra",
        "papel",
        "tijera"
    ];

    const eleccionComputadora =
        opciones[Math.floor(Math.random() * opciones.length)];


    document.getElementById("eleccionJugador").textContent =
        "🧑 Tú elegiste: " + eleccionJugador;

    document.getElementById("eleccionComputadora").textContent =
        "🤖 La computadora eligió: " + eleccionComputadora;


    let resultado = "";


    // EMPATE

    if (eleccionJugador === eleccionComputadora) {

        resultado = "🤝 ¡Empate!";

    }


    // GANA JUGADOR

    else if (

        (eleccionJugador === "piedra" &&
            eleccionComputadora === "tijera") ||

        (eleccionJugador === "papel" &&
            eleccionComputadora === "piedra") ||

        (eleccionJugador === "tijera" &&
            eleccionComputadora === "papel")

    ) {

        resultado = "🎉 ¡Ganaste!";

        puntosJugador++;

    }


    // GANA COMPUTADORA

    else {

        resultado = "💀 ¡Ganó la computadora!";

        puntosComputadora++;

    }


    document.getElementById("resultadoPPT").textContent =
        resultado;


    document.getElementById("puntosJugador").textContent =
        puntosJugador;


    document.getElementById("puntosComputadora").textContent =
        puntosComputadora;

}


// REINICIAR

function reiniciarPPT() {

    puntosJugador = 0;

    puntosComputadora = 0;

    document.getElementById("puntosJugador").textContent = "0";

    document.getElementById("puntosComputadora").textContent = "0";

    document.getElementById("eleccionJugador").textContent = "";

    document.getElementById("eleccionComputadora").textContent = "";

    document.getElementById("resultadoPPT").textContent = "";

}
// =========================
// 🔙 VOLVER A LOS JUEGOS
// =========================

function volverAJuegos() {

    document.getElementById("tresEnRaya").style.display = "none";

    document.getElementById("snake").style.display = "none";

    document.getElementById("ppt").style.display = "none";

    document.getElementById("juegos").scrollIntoView({
        behavior: "smooth"
    });
}