const text = "My Achievements in 2026";
let i = 0;
const speed = 80;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typewriter").textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    }
}

window.addEventListener("load", typeWriter);

const celebrationBtn = document.getElementById("celebrateBtn");
celebrationBtn.addEventListener("click", () => {
    confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 }
    });
});

setTimeout(() => {
    confetti({
        particleCount: 100,
        angle: 60,
        spread: 60,
        origin: { x: 0 }
    });
    confetti({
        particleCount: 100,
        angle: 120,
        spread: 60,
        origin: { x: 1 }
    });
}, 300);
