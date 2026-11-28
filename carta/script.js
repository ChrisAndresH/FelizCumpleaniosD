
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

//
// 1. Mover BTN No aleatoriamente
//
function moveNoButton(strength = 1) {
    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const x = Math.random() * Math.max(0, maxX);
    const y = Math.random() * Math.max(0, maxY);

    noBtn.style.position = "fixed";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    vibrateNoButton();
}

//
// 2. Escapar por click
//
noBtn.addEventListener("click", () => moveNoButton());

//
// 3. Modal
//
yesBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
});

closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.add("hidden");
    }
});

//
// 4. Lluvia de corazones
//
const heartStyles = ["❤️", "💓", "💖"];

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("floating-heart");

    heart.textContent =
        heartStyles[Math.floor(Math.random() * heartStyles.length)];

    heart.style.left = Math.random() * 100 + "vw";

    const size = Math.random() * 20 + 20;
    heart.style.fontSize = size + "px";

    const duration = Math.random() * 3 + 3;
    heart.style.animationDuration = duration + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), duration * 1000);
}

setInterval(createHeart, 150);

//
// 5. CONTADOR
//
const fechaInicio = new Date(2025, 03, 22);

function actualizarTimer() {
    const ahora = new Date();
    const diferencia = ahora - fechaInicio;

    const dias = Math.floor(diferencia / 86400000);
    const horas = Math.floor((diferencia / 3600000) % 24);
    const minutos = Math.floor((diferencia / 60000) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    document.getElementById("timer").textContent =
        `${dias} días, ${horas} horas, ${minutos} minutos y ${segundos} segundos`;
}

actualizarTimer();
setInterval(actualizarTimer, 1000);
