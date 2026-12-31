
// ==================================
// SURPRISE BUTTON
// ==================================

const surpriseBtn =
    document.getElementById("surpriseBtn");

const surpriseBox =
    document.getElementById("surpriseBox");

surpriseBtn.addEventListener("click", () => {

    surpriseBox.classList.toggle("hidden");

    surpriseBtn.textContent =
        surpriseBox.classList.contains("hidden")
            ? "Open Your Surprise 🎁"
            : "Close Surprise ✨";

});


// ==================================
// COUNTDOWN
// ==================================

function updateCountdown() {

    const target =
        new Date("January 1, 2027 00:00:00").getTime();

    const now = Date.now();

    const difference = target - now;

    if (difference <= 0) {

        document.querySelector(".countdown").innerHTML =
            "<h2>🎉 HAPPY NEW YEAR 2027! 🎉</h2>";

        return;

    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent = hours;

    document.getElementById("minutes").textContent = minutes;

    document.getElementById("seconds").textContent = seconds;

}

updateCountdown();

setInterval(updateCountdown, 1000);


// ==================================
// FIREWORKS ENGINE
// ==================================

const canvas = document.getElementById("fireworks");

const ctx = canvas.getContext("2d");

let particles = [];

let rockets = [];

let animationStarted = false;

function resizeCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;

    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";

    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// FIREWORK COLOURS

const colours = [
    "#ffd166",
    "#ff4d6d",
    "#ffffff",
    "#70e1ff",
    "#c77dff",
    "#ff9f1c",
    "#a8ff78",
    "#f8f7ff"
];


// CREATE ROCKET

function launchRocket() {

    rockets.push({

        x: Math.random() * window.innerWidth,

        y: window.innerHeight + 10,

        targetY:
            Math.random() * window.innerHeight * 0.55 + 50,

        speed: 7 + Math.random() * 4,

        colour:
            colours[Math.floor(Math.random() * colours.length)]

    });

}


// EXPLODE FIREWORK

function explode(x, y, colour) {

    const number = 90 + Math.floor(Math.random() * 50);

    for (let i = 0; i < number; i++) {

        const angle =
            Math.random() * Math.PI * 2;

        const speed =
            Math.random() * 5 + 1;

        particles.push({

            x: x,

            y: y,

            vx: Math.cos(angle) * speed,

            vy: Math.sin(angle) * speed,

            gravity: 0.045,

            friction: 0.985,

            alpha: 1,

            decay: Math.random() * 0.012 + 0.008,

            radius: Math.random() * 2.5 + 1,

            colour: Math.random() > 0.3
                ? colour
                : colours[
                Math.floor(Math.random() * colours.length)
                ]

        });

    }

}


// CREATE SPARKLE

function sparkle(x, y) {

    for (let i = 0; i < 20; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() * 3;

        particles.push({

            x,
            y,

            vx: Math.cos(angle) * speed,

            vy: Math.sin(angle) * speed,

            gravity: 0.03,

            friction: 0.97,

            alpha: 1,

            decay: 0.025,

            radius: 1.5,

            colour: "#ffd166"

        });

    }

}


// ANIMATION LOOP

function animateFireworks() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );


    // ROCKETS

    rockets.forEach((rocket, index) => {

        rocket.y -= rocket.speed;

        ctx.beginPath();

        ctx.arc(
            rocket.x,
            rocket.y,
            3,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = rocket.colour;

        ctx.fill();

        sparkle(
            rocket.x,
            rocket.y + 8
        );

        if (rocket.y <= rocket.targetY) {

            explode(
                rocket.x,
                rocket.y,
                rocket.colour
            );

            rockets.splice(index, 1);

        }

    });


    // PARTICLES

    particles.forEach((particle, index) => {

        particle.x += particle.vx;

        particle.y += particle.vy;

        particle.vx *= particle.friction;

        particle.vy *= particle.friction;

        particle.vy += particle.gravity;

        particle.alpha -= particle.decay;

        ctx.globalAlpha = Math.max(0, particle.alpha);

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = particle.colour;

        ctx.fill();

        if (particle.alpha <= 0) {

            particles.splice(index, 1);

        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);

}


// START ANIMATION

if (!animationStarted) {

    animationStarted = true;

    animateFireworks();

}


// ==================================
// LAUNCH MULTIPLE FIREWORKS
// ==================================

function fireworksShow() {

    for (let i = 0; i < 8; i++) {

        setTimeout(() => {

            launchRocket();

        }, i * 250);

    }

}


// BUTTON

document.getElementById("fireworksBtn")
    .addEventListener("click", () => {

        fireworksShow();

        setTimeout(fireworksShow, 1800);

        setTimeout(fireworksShow, 3600);

    });


// ==================================
// FINAL SURPRISE
// ==================================

document.getElementById("finalBtn")
    .addEventListener("click", () => {

        const message =
            document.getElementById("finalMessage");

        message.classList.toggle("hidden");

        if (!message.classList.contains("hidden")) {

            fireworksShow();

            document.getElementById("finalBtn")
                .textContent = "Happy New Year Anjanaa! 🎉";

        } else {

            document.getElementById("finalBtn")
                .textContent = "Reveal Final Wish 💌";

        }

    });


// ==================================
// AUTOMATIC FIREWORKS ON OPENING
// ==================================

window.addEventListener("load", () => {

    setTimeout(fireworksShow, 700);

    setTimeout(fireworksShow, 2500);

});
