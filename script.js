const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ⭐ Activar música al primer click ⭐
const bgMusic = document.getElementById("bg-music");

function enableMusic() {
    bgMusic.play();
    window.removeEventListener("click", enableMusic);
}
window.addEventListener("click", enableMusic);

// ---------------------------------------------------
// ⭐⭐ ESTRELLAS DE FONDO ⭐⭐
let stars = [];

class Star {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.alpha = Math.random();
        this.fade = Math.random() * 0.02 + 0.005;
    }

    update() {
        this.alpha += this.fade;
        if (this.alpha >= 1 || this.alpha.alpha <= 0) this.fade *= -1;
    }

    draw() {
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = "white";
        ctx.fillRect(this.x, this.y, this.size, this.size);
        ctx.globalAlpha = 1;
    }
}

function initStars() {
    for (let i = 0; i < 200; i++) stars.push(new Star());
}
initStars();


// ---------------------------------------------------
// 🌠 ESTRELLAS FUGACES
let shootingStars = [];

class ShootingStar {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * (canvas.width * 0.5);
        this.y = Math.random() * (canvas.height * 0.3);
        this.length = Math.random() * 80 + 80;
        this.speed = Math.random() * 10 + 15;
        this.angle = Math.PI / 4;
        this.alpha = 1;
    }

    update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.alpha -= 0.015;

        if (this.alpha <= 0) this.reset();
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.strokeStyle = "white";
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(
            this.x - Math.cos(this.angle) * this.length,
            this.y - Math.sin(this.angle) * this.length
        );
        ctx.stroke();

        ctx.restore();
    }
}

function initShootingStars() {
    for (let i = 0; i < 5; i++) shootingStars.push(new ShootingStar());
}
initShootingStars();

// ---------------------------------------------------
// 🌫 NEBLINA SUAVE
let fogLayers = [];

class Fog {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.speed = Math.random() * 0.2 + 0.1;
        this.size = Math.random() * 400 + 300;
        this.alpha = Math.random() * 0.08 + 0.02;
    }

    update() {
        this.x += this.speed;
        if (this.x > canvas.width + this.size) {
            this.x = -this.size;
            this.y = Math.random() * canvas.height;
        }
    }

    draw() {
        ctx.globalAlpha = this.alpha;

        let g = ctx.createRadialGradient(
            this.x, this.y, this.size * 0.2,
            this.x, this.y, this.size
        );
        g.addColorStop(0, "rgba(255, 200, 255, 0.5)");
        g.addColorStop(1, "rgba(255, 150, 255, 0)");

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 1;
    }
}

function initFog() {
    for (let i = 0; i < 6; i++) fogLayers.push(new Fog());
}
initFog();

// ---------------------------------------------------
// 💖 FRASES + EXPLOSIÓN BRILLANTE
const phrase = "TE AMO MI PIU";
let particles = [];
let explosionParticles = [];
let mouse = { x: null, y: null, down: false };

class Particle {
    constructor() { this.reset(); }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = -Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = Math.random() * 1 + 1;

        this.tx = this.x;
        this.ty = this.y;

        this.exploding = false;
    }

    update() {
        if (mouse.down) {
            this.x += (mouse.x - this.x) * 0.1;
            this.y += (mouse.y - this.y) * 0.1;

        } else if (this.exploding) {
            this.x += this.vx * 20;
            this.y += this.vy * 20;

            if (this.y < -200 ||
                this.y > canvas.height + 200 ||
                this.x < -300 ||
                this.x > canvas.width + 300
            ) this.reset();

        } else {
            this.x += this.vx;
            this.y += this.vy;

            if (this.y > canvas.height + 30) this.reset();
        }
    }

    draw() {
        ctx.font = "bold 32px Arial";
        ctx.textAlign = "center";

        ctx.shadowColor = "rgba(255, 50, 200, 1)";
        ctx.shadowBlur = 25;
        ctx.fillStyle = "#ff64dd";

        ctx.fillText(phrase, this.x, this.y);

        ctx.shadowBlur = 0;
    }
}

class ExplosionBit {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 10;
        this.vy = (Math.random() - 0.5) * 10;
        this.alpha = 1;
        this.size = Math.random() * 6 + 4;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= 0.02;
    }

    draw() {
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = "#ffb3f5";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < 60; i++) particles.push(new Particle());
}
initParticles();

// ---------------------------------------------------

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    fogLayers.forEach(f => { f.update(); f.draw(); });
    stars.forEach(s => { s.update(); s.draw(); });
    shootingStars.forEach(s => { s.update(); s.draw(); });
    particles.forEach(p => { p.update(); p.draw(); });

    explosionParticles.forEach((e, i) => {
        e.update();
        e.draw();
        if (e.alpha <= 0) explosionParticles.splice(i, 1);
    });

    requestAnimationFrame(animate);
}
animate();

// ---------------------------------------------------

canvas.addEventListener("mousedown", e => {
    mouse.down = true;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

canvas.addEventListener("mousemove", e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

canvas.addEventListener("mouseup", () => {
    mouse.down = false;

    particles.forEach(p => (p.exploding = true));

    for (let i = 0; i < 80; i++) {
        explosionParticles.push(new ExplosionBit(mouse.x, mouse.y));
    }

    setTimeout(() => {
        particles.forEach(p => {
            p.exploding = false;
            p.reset();
        });
    }, 2000);
});

// ---------------------------------------------------
// ❤️ BOTÓN MENSAJE ❤️
document.getElementById("boton-mensaje").addEventListener("click", () => {
    alert("Eres la mejor novia y enamorada que pude haber conocido, te amo mucho mi amorcita con todo de ti sin cambiar nada tuyo mi amorr <3");
});
