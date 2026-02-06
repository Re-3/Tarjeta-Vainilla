const canvas = document.getElementById('smokeCanvas');
const ctx = canvas.getContext('2d');

canvas.width = innerWidth;
canvas.height = innerHeight;

let particles = [];
const colors = [
    'rgba(212,175,55,0.35)',
    'rgba(255,215,120,0.25)'
];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 140 + 60;
        this.speedX = Math.random() * 0.3 - 0.15;
        this.speedY = Math.random() * 0.3 - 0.15;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = 0.35;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, this.size
        );
        gradient.addColorStop(0, this.color);
        gradient.addColorStop(1, 'transparent');

        ctx.fillStyle = gradient;
        ctx.globalAlpha = this.alpha;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    particles = [];
    for (let i = 0; i < 18; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
});

document.getElementById('btn-brillo').addEventListener('click', () => {
    particles.forEach(p => {
        p.alpha = Math.random() * 0.4 + 0.2;
        p.size = Math.random() * 160 + 60;
    });
});

init();
animate();
let darkMode = true;

document.getElementById('btn-brillo').addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    darkMode = !darkMode;

    // Ajustar humo según modo
    particles.forEach(p => {
        p.alpha = darkMode ? 0.35 : 0.15;
        p.size = darkMode ? 160 : 120;
    });
});
const menu = document.querySelector('.menu-3d');
const menuBtn = document.querySelector('.menu-btn');

menuBtn.addEventListener('click', () => {
    menu.classList.toggle('open');
});

/* Cerrar menú al seleccionar opción */
document.querySelectorAll('.menu-list a').forEach(item => {
    item.addEventListener('click', () => {
        menu.classList.remove('open');
    });
});
