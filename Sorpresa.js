// Carta
const regalo = document.querySelector(".regalo");
const regalos = document.querySelector(".regalos");
const modalCarta = document.getElementById("modalCarta");

regalo.addEventListener("click", () => {
  modalCarta.classList.add("activo");
});

regalos.addEventListener("click", () => {
  modalCarta.classList.add("activo");
});

modalCarta.addEventListener("click", () => {
    modalCarta.classList.remove("activo");
});

document.querySelector(".contenido-carta").addEventListener("click", (e) => {
    e.stopPropagation();
});

// Todo Oscuro + Soplido + Canción
// Todo Oscuro + Soplido + Canción + Sorpresa
const overlay = document.querySelector(".overlay");
const soplido = document.getElementById("soplido");
const cancion = document.getElementById("cancion");
const llama = document.querySelector(".llama");
const contenido = document.querySelector(".contenido-sorpresa");

llama.addEventListener("click", () => {

    soplido.currentTime = 0;
    soplido.play();

    llama.style.animation = "apagar 0.5s forwards";

    setTimeout(() => {

        cancion.currentTime = 0;
        cancion.play();

        overlay.classList.add("hidden");

        // Activar el diseño y comenzar sus animaciones
        contenido.classList.add("mostrar");

    }, 1000);
});

const recuerdos = document.querySelectorAll(".recuerdo");
const anteriorRecuerdo = document.getElementById("anteriorRecuerdo");
const siguienteRecuerdo = document.getElementById("siguienteRecuerdo");
const contadorRecuerdos = document.getElementById("contadorRecuerdos");

let recuerdoActual = 0;

function mostrarRecuerdo(indice) {
    recuerdos.forEach((recuerdo, i) => {
        recuerdo.classList.toggle("activo", i === indice);
    });

    contadorRecuerdos.textContent =
        `${indice + 1} / ${recuerdos.length}`;
}

anteriorRecuerdo.addEventListener("click", (e) => {
    e.stopPropagation();

    recuerdoActual--;

    if (recuerdoActual < 0) {
        recuerdoActual = recuerdos.length - 1;
    }

    mostrarRecuerdo(recuerdoActual);
});

siguienteRecuerdo.addEventListener("click", (e) => {
    e.stopPropagation();

    recuerdoActual++;

    if (recuerdoActual >= recuerdos.length) {
        recuerdoActual = 0;
    }

    mostrarRecuerdo(recuerdoActual);
});
