const percentage = document.getElementById("percentage");
const statusText = document.getElementById("status");
const progressBar = document.getElementById("progress-bar");

const blast = document.getElementById("energy-blast");
const particles = document.getElementById("particles");
const progressContainer = document.querySelector(".progress-container");

const messages = {
    18: "Measuring your bestie energy...",
    33: "Detecting precious memories...",
    65: "Analyzing countless laughs...",
    87: "Checking friendship compatibility...",
    100: "Normal friendship level reached...",
    101: "Wait... something seems unusual...",
    112: "The detector is overflowing with love",
    145: "Detecting extra care and concern...",
    178: "Warning: bestie energy exceeds limits...",
    200: "Result ready ❤️"
};

let count = 0;
let secondPhaseStarted = false;
let particleInterval;

const interval = setInterval(() => {

    count++;

    percentage.innerText = count + "%";

    // status messages
    if (messages[count]) {
        statusText.innerText = messages[count];
    }

    // FIRST PHASE (0–100)
    if (count <= 100) {
        progressBar.style.width = count + "%";
    }

    // SECOND PHASE START (101)
    if (count === 101 && !secondPhaseStarted) {

        secondPhaseStarted = true;

        progressBar.style.width = "0%";

        document.body.classList.add("pink-mode");

        // blast effect
        blast.classList.add("active");

        // pink bar + vibration
        progressBar.classList.add("second-load");
        progressBar.classList.add("bar-shake");

        // start background particles
        particleInterval = setInterval(spawnParticle, 180);
    }

    // SECOND PHASE PROGRESS (101–200)
    if (count > 100) {

        progressBar.style.width = (count - 100) + "%";

        // hearts from bar
        if (Math.random() < 0.3) {
            spawnHeart();
        }
    }

    // END
    if (count >= 200) {

        clearInterval(interval);
        clearInterval(particleInterval);

        progressBar.classList.remove("bar-shake");

        setTimeout(() => {
            window.location.href = "page3.html";
        }, 2500);
    }

}, 80);


// ---------------- HEARTS FROM BAR ----------------
function spawnHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    const hearts = ["❤", "💕", "💖"];

    heart.innerHTML =
        hearts[Math.floor(Math.random() * hearts.length)];

    const barWidth = progressBar.offsetWidth;

    heart.style.left = barWidth + "px";
    heart.style.top = "-5px";

    heart.style.setProperty(
        "--x",
        Math.random() * 40 - 20
    );

    progressContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1200);
}


// ---------------- BACKGROUND PARTICLES ----------------
function spawnParticle() {

    const symbols = ["❤", "💕", "💖", "✨"];

    const particle = document.createElement("div");

    particle.className = "particle";

    particle.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = Math.random() * 100 + "vh";

    particle.style.fontSize = (10 + Math.random() * 18) + "px";

    particle.style.animationDuration = (3 + Math.random() * 4) + "s";

    particles.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 7000);
}