// Change this date according to your love story
const startDate = new Date("2026-06-17T00:00:00").getTime();

function updateTimer() {
    const now = new Date().getTime();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

setInterval(updateTimer, 1000);
updateTimer();

const messages = [
    "Tu miss kartes tevha ek gosht lakshat thev — mi nehmich tuzach aahe ❤️",
    "Tujhi smile mazya divasala perfect banavte 🌸",
    "Tu life madhye aalis ani sagla beautiful zala 💫",
    "Mazya pratyek prayer madhye tu ahes 🤍"
];

function showMessage() {
    const randomIndex = Math.floor(Math.random() * messages.length);
    document.getElementById("surpriseMsg").innerText = messages[randomIndex];
}

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        musicBtn.innerText = "⏸ Pause Music";
    } else {
        music.pause();
        musicBtn.innerText = "🎵 Play Music";
    }
});

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const answer = document.getElementById("answer");

yesBtn.addEventListener("click", () => {
    answer.innerText = "Yesss! You made my whole life beautiful ❤️💍";
    createConfetti();
});

noBtn.addEventListener("mouseover", () => {
    const x = Math.floor(Math.random() * 250) - 100;
    const y = Math.floor(Math.random() * 250) - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

function createHeart() {
    const heart = document.createElement("span");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 3 + "s";
    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 350);

function createConfetti() {
    for (let i = 0; i < 40; i++) {
        setTimeout(createHeart, i * 40);
    }
}
