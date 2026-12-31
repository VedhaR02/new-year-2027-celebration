
/* =================================
   1. LIVE COUNTDOWN
================================= */

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const countdownMessage = document.getElementById("countdownMessage");

const newYearDate = new Date(2027, 0, 1, 0, 0, 0).getTime();

function updateCountdown() {
    const now = Date.now();
    const difference = newYearDate - now;

    if (difference <= 0) {
        if (daysElement) daysElement.textContent = "00";
        if (hoursElement) hoursElement.textContent = "00";
        if (minutesElement) minutesElement.textContent = "00";
        if (secondsElement) secondsElement.textContent = "00";

        if (countdownMessage) {
            countdownMessage.textContent =
                "🎉 Happy New Year 2027! The celebration begins!";
        }
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    if (daysElement) daysElement.textContent = String(days).padStart(2, "0");
    if (hoursElement) hoursElement.textContent = String(hours).padStart(2, "0");
    if (minutesElement) minutesElement.textContent = String(minutes).padStart(2, "0");
    if (secondsElement) secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* =================================
   2. SECRET LETTER
================================= */

const envelope = document.getElementById("envelope");
const letterBtn = document.getElementById("letterBtn");

if (envelope && letterBtn) {
    letterBtn.addEventListener("click", function () {
        envelope.classList.toggle("open");

        letterBtn.textContent = envelope.classList.contains("open")
            ? "Close Your Letter 💌"
            : "Open Your Secret Letter 💌";
    });
}


/* =================================
   3. GREETING FORM VALIDATION
================================= */

const greetingForm = document.querySelector(".wish-form form");

if (greetingForm) {
    greetingForm.addEventListener("submit", function (event) {
        const sender = greetingForm.querySelector('[name="sender"]');
        const receiver = greetingForm.querySelector('[name="receiver"]');
        const message = greetingForm.querySelector('[name="message"]');

        if (
            !sender || !receiver || !message ||
            !sender.value.trim() ||
            !receiver.value.trim() ||
            !message.value.trim()
        ) {
            event.preventDefault();
            alert("Please fill in all the fields!");
        }
    });
}


/* =================================
   4. ANIMATED GOLDEN PARTICLES
================================= */

const particlesContainer = document.getElementById("particles");

if (particlesContainer) {
    for (let i = 0; i < 45; i++) {
        const particle = document.createElement("span");

        particle.classList.add("particle");
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration = (5 + Math.random() * 10) + "s";
        particle.style.animationDelay = (Math.random() * 10) + "s";
        particle.style.opacity = Math.random();

        const size = 2 + Math.random() * 4;
        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particlesContainer.appendChild(particle);
    }
}


/* =================================
   5. FIREWORKS ANIMATION
================================= */

const canvas = document.getElementById("fireworks");

let ctx = null;
let fireworks = [];

const fireworkColors = [
    "#ffd700",
    "#fff1a8",
    "#e5a823",
    "#ffffff",
    "#f4c95d"
];

if (canvas) {
    ctx = canvas.getContext("2d");

    function resizeCanvas() {
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = window.innerWidth * pixelRatio;
        canvas.height = window.innerHeight * pixelRatio;

        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";

        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class FireworkParticle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;

            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 4 + 1;

            this.velocityX = Math.cos(angle) * speed;
            this.velocityY = Math.sin(angle) * speed;

            this.alpha = 1;
            this.color = color;
            this.decay = Math.random() * 0.015 + 0.01;
        }

        update() {
            this.x += this.velocityX;
            this.y += this.velocityY;

            this.velocityX *= 0.98;
            this.velocityY *= 0.98;
            this.velocityY += 0.025;

            this.alpha -= this.decay;
        }

        draw() {
            ctx.save();

            ctx.globalAlpha = Math.max(this.alpha, 0);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 12;
            ctx.shadowColor = this.color;

            ctx.beginPath();
            ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }
    }

    function createFirework(x, y) {
        const color = fireworkColors[
            Math.floor(Math.random() * fireworkColors.length)
        ];

        for (let i = 0; i < 65; i++) {
            fireworks.push(new FireworkParticle(x, y, color));
        }
    }

    function animateFireworks() {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (let i = fireworks.length - 1; i >= 0; i--) {
            const particle = fireworks[i];

            particle.update();
            particle.draw();

            if (particle.alpha <= 0) {
                fireworks.splice(i, 1);
            }
        }

        requestAnimationFrame(animateFireworks);
    }

    animateFireworks();

    function automaticFirework() {
        if (document.hidden) return;

        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight * 0.65;

        createFirework(x, y);
    }

    setInterval(automaticFirework, 2200);
    window.createFirework = createFirework;
}


/* =================================
   6. CONFETTI ANIMATION
================================= */

const celebrationCanvas = document.getElementById("celebrationCanvas");

let celebrationCtx = null;
let celebrationWidth = 0;
let celebrationHeight = 0;
let confettiPieces = [];

const confettiColors = [
    "#FFD700",
    "#FF4D6D",
    "#00E5FF",
    "#FFFFFF",
    "#B388FF",
    "#7CFF6B"
];

if (celebrationCanvas) {
    celebrationCtx = celebrationCanvas.getContext("2d");

    function resizeCelebrationCanvas() {
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

        celebrationWidth = window.innerWidth;
        celebrationHeight = window.innerHeight;

        celebrationCanvas.width = celebrationWidth * pixelRatio;
        celebrationCanvas.height = celebrationHeight * pixelRatio;

        celebrationCanvas.style.width = celebrationWidth + "px";
        celebrationCanvas.style.height = celebrationHeight + "px";

        celebrationCtx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    }

    resizeCelebrationCanvas();
    window.addEventListener("resize", resizeCelebrationCanvas);

    class ConfettiPiece {
        constructor() {
            this.x = Math.random() * celebrationWidth;
            this.y = -20 - Math.random() * celebrationHeight;

            this.size = Math.random() * 7 + 4;
            this.speed = Math.random() * 3 + 1;
            this.swing = Math.random() * 2;
            this.angle = Math.random() * Math.PI * 2;

            this.color = confettiColors[
                Math.floor(Math.random() * confettiColors.length)
            ];
        }

        update() {
            this.y += this.speed;
            this.x += Math.sin(this.angle) * this.swing;
            this.angle += 0.02;

            if (this.y > celebrationHeight + 20) {
                this.y = -20;
                this.x = Math.random() * celebrationWidth;
            }
        }

        draw() {
            celebrationCtx.save();

            celebrationCtx.translate(this.x, this.y);
            celebrationCtx.rotate(this.angle);
            celebrationCtx.fillStyle = this.color;

            celebrationCtx.fillRect(
                -this.size / 2,
                -this.size / 2,
                this.size,
                this.size * 0.65
            );

            celebrationCtx.restore();
        }
    }

    for (let i = 0; i < 55; i++) {
        confettiPieces.push(new ConfettiPiece());
    }

    function animateConfetti() {
        celebrationCtx.clearRect(
            0,
            0,
            celebrationWidth,
            celebrationHeight
        );

        confettiPieces.forEach(piece => {
            piece.update();
            piece.draw();
        });

        requestAnimationFrame(animateConfetti);
    }

    animateConfetti();

    window.startConfettiCelebration = function () {
        for (let i = 0; i < 100; i++) {
            const piece = new ConfettiPiece();
            piece.y = -Math.random() * 300;
            confettiPieces.push(piece);
        }

        if (confettiPieces.length > 180) {
            confettiPieces = confettiPieces.slice(-180);
        }
    };
}


/* =================================
   7. MANUAL CELEBRATION BUTTON
================================= */

const celebrateBtn = document.getElementById("celebrateBtn");

if (celebrateBtn) {
    celebrateBtn.addEventListener("click", function () {
        for (let i = 0; i < 8; i++) {
            setTimeout(function () {
                if (window.createFirework) {
                    const x = 50 + Math.random() * (window.innerWidth - 100);
                    const y = 50 + Math.random() * (window.innerHeight * 0.65);

                    window.createFirework(x, y);
                }
            }, i * 250);
        }

        if (window.startConfettiCelebration) {
            window.startConfettiCelebration();
        }

        celebrateBtn.textContent = "✨ Happy New Year 2027!";
    });
}


/* =================================
   8. CLEAR GREETING MESSAGE
================================= */

const clearMessageButton = document.getElementById("clearMessage");
const greetingTextarea = document.getElementById("greetingMessage");

if (clearMessageButton && greetingTextarea) {
    clearMessageButton.addEventListener("click", function () {
        greetingTextarea.value = "";

        document.querySelectorAll(".suggestion-btn").forEach(button => {
            button.classList.remove("selected");
        });

        greetingTextarea.focus();
    });
}


/* =================================
   9. GREETING SUCCESS CELEBRATION
================================= */

function triggerGreetingCelebration() {
    if (window.startConfettiCelebration) {
        window.startConfettiCelebration();
    }

    if (window.createFirework) {
        for (let i = 0; i < 6; i++) {
            setTimeout(function () {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight * 0.6;

                window.createFirework(x, y);
            }, i * 300);
        }
    }
}


/* =================================
   10. FLOATING GOLDEN STARS
================================= */

function createFloatingStar() {
    if (document.hidden) return;

    const star = document.createElement("span");

    star.className = "floating-star";
    star.textContent = "✦";

    star.style.left = Math.random() * 100 + "vw";
    star.style.fontSize = (10 + Math.random() * 14) + "px";
    star.style.animationDuration = (7 + Math.random() * 5) + "s";

    document.body.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 12000);
}

setInterval(createFloatingStar, 900);


/* =================================
   11. GRAND FIREWORKS CELEBRATION
================================= */

function grandCelebration() {
    if (window.startConfettiCelebration) {
        window.startConfettiCelebration();
    }

    if (window.createFirework) {
        let count = 0;

        const burst = setInterval(() => {
            const x = 60 + Math.random() * (window.innerWidth - 120);
            const y = 60 + Math.random() * (window.innerHeight * 0.55);

            window.createFirework(x, y);

            count++;

            if (count >= 15) {
                clearInterval(burst);
            }
        }, 350);
    }

    const button = document.getElementById("grandCelebrationBtn");

    if (button) {
        button.textContent = "🎉 Happy New Year 2027!";
    }
}


/* =================================
   12. BACK TO TOP
================================= */

const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            backToTopButton.classList.add("show");
        } else {
            backToTopButton.classList.remove("show");
        }
    });

    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* =================================
   13. GRAND CELEBRATION BUTTON
================================= */

const grandCelebrationButton =
    document.getElementById("grandCelebrationBtn");

if (grandCelebrationButton) {
    grandCelebrationButton.addEventListener("click", grandCelebration);
}


/* =================================
   14. GREETING SUCCESS CELEBRATION
================================= */

document.addEventListener("DOMContentLoaded", function () {
    const successContainer =
        document.querySelector(".success-container");

    if (successContainer) {
        if (window.startConfettiCelebration) {
            window.startConfettiCelebration();
        }

        if (window.createFirework) {
            let count = 0;

            const successBurst = setInterval(function () {
                const x = 60 + Math.random() * (window.innerWidth - 120);
                const y = 60 + Math.random() * (window.innerHeight * 0.5);

                window.createFirework(x, y);

                count++;

                if (count >= 6) {
                    clearInterval(successBurst);
                }
            }, 450);
        }
    }
});


/* =================================
   15. NEW YEAR SPIN WHEEL
================================= */

(function () {
    const wheel = document.getElementById("spinWheel") ||
                  document.getElementById("wheel");

    const spinButton = document.getElementById("spinButton") ||
                       document.getElementById("spinBtn");

    const result = document.getElementById("spinResult") ||
                   document.getElementById("wheelResult");

    const spinAgainButton = document.getElementById("spinAgainBtn");

    if (!wheel || !spinButton || !result) return;

    const wishes = [
        "✨ A year full of happiness!",
        "💛 New opportunities are coming!",
        "🌟 May your dreams come true!",
        "🎉 A year filled with success!",
        "💖 More love and beautiful memories!",
        "🍀 Good luck in everything!",
        "🌈 Peace, hope and positivity!",
        "🥳 Amazing surprises await you!"
    ];

    let spinning = false;
    let rotation = 0;

    spinButton.addEventListener("click", function () {
        if (spinning) return;

        spinning = true;
        spinButton.disabled = true;
        result.textContent = "✨ Spinning...";

        const selectedIndex = Math.floor(Math.random() * wishes.length);
        const segmentAngle = 360 / wishes.length;

        const targetAngle =
            360 - (selectedIndex * segmentAngle + segmentAngle / 2);

        const currentAngle = ((rotation % 360) + 360) % 360;
        const adjustment = (targetAngle - currentAngle + 360) % 360;

        rotation += 360 * 5 + adjustment;

        wheel.style.transition =
            "transform 5s cubic-bezier(0.12, 0.75, 0.15, 1)";

        wheel.style.transform = "rotate(" + rotation + "deg)";

        window.setTimeout(function () {
            result.textContent = wishes[selectedIndex];

            spinning = false;
            spinButton.disabled = false;
            spinButton.textContent = "Spin Again 🎡";

            if (spinAgainButton) {
                spinAgainButton.hidden = false;
            }
        }, 5100);
    });

    if (spinAgainButton) {
        spinAgainButton.addEventListener("click", function () {
            result.textContent = "Ready for another wish? ✨";
            spinButton.click();
        });
    }
})();


/* =================================
   16. MAGICAL NEW YEAR MUSIC ✨
================================= */

(function () {
    const musicButton =
        document.getElementById("musicToggle") ||
        document.getElementById("musicButton");

    if (!musicButton) return;

    let audioContext = null;
    let masterGain = null;
    let playing = false;
    let timer = null;
    let noteIndex = 0;

    const melody = [
        523.25, 659.25, 783.99, 1046.50,
        783.99, 659.25, 587.33, 698.46,
        880.00, 1046.50, 880.00, 783.99,
        659.25, 783.99, 1046.50, 1318.51
    ];

    function playTone(frequency, type, volume, duration) {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = type;
        oscillator.frequency.value = frequency;

        const now = audioContext.currentTime;

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(volume, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        oscillator.connect(gain);
        gain.connect(masterGain);

        oscillator.start(now);
        oscillator.stop(now + duration + 0.05);
    }

    function playNote() {
        if (!playing) return;

        const frequency = melody[noteIndex % melody.length];

        playTone(frequency, "sine", 0.16, 0.8);
        playTone(frequency * 2, "sine", 0.045, 0.55);
        playTone(frequency / 2, "triangle", 0.035, 0.9);

        noteIndex++;
        timer = setTimeout(playNote, 480);
    }

    async function startMusic() {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass || playing) return;

        if (!audioContext) {
            audioContext = new AudioContextClass();
            masterGain = audioContext.createGain();
            masterGain.gain.value = 0.65;
            masterGain.connect(audioContext.destination);
        }

        if (audioContext.state === "suspended") {
            await audioContext.resume();
        }

        if (playing) return;

        playing = true;
        musicButton.textContent = "⏸ Pause Music";
        musicButton.setAttribute("aria-pressed", "true");

        playNote();
    }

    function stopMusic() {
        playing = false;
        clearTimeout(timer);

        musicButton.textContent = "▶ Play Music";
        musicButton.setAttribute("aria-pressed", "false");
    }

    // Music button
    musicButton.addEventListener("click", function () {
        if (playing) {
            stopMusic();
        } else {
            startMusic();
        }
    });

    // Start music on the visitor's first interaction
    document.addEventListener("click", function () {
        if (!playing) {
            startMusic();
        }
    }, { once: true });

})();
