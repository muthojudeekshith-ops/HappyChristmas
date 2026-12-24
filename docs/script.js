function nextScreen(number) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById("screen" + number)
        .classList.add("active");
}

function openGift() {
    const gift = document.getElementById("gift");
    const music = document.getElementById("music");

    gift.classList.add("opened");

    music.volume = 0.4;
    music.play().catch(() => {});

    setTimeout(() => {
        nextScreen(3);
    }, 900);
}

// CREATE SNOW
const snow = document.getElementById("snow");

for (let i = 0; i < 60; i++) {
    const flake = document.createElement("span");

    flake.classList.add("flake");
    flake.innerHTML = "❄";

    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = Math.random() * 12 + 8 + "px";
    flake.style.animationDuration = Math.random() * 7 + 5 + "s";
    flake.style.animationDelay = -Math.random() * 10 + "s";
    flake.style.opacity = Math.random();

    snow.appendChild(flake);
}
