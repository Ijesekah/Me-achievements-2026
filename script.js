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

constcelebratiomBtn = document.getElementById("celebrateBtn");
celebrationBtn.addEventListener("click", () => {
    confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 }
    });
});

setTimeout(() => {
    confetti
}
)
