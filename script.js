// Particle effect for live wallpaper background
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
const particleCount = 100;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
        if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
    }

    draw() {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// Resize canvas on window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});

// Animation sequence: Open bag, then reveal login card
const bag = document.getElementById('bag');
const loginCard = document.getElementById('loginCard');

setTimeout(() => {
    bag.classList.add('open'); // Animate bag opening
    setTimeout(() => {
        loginCard.classList.add('revealed'); // Reveal login card
    }, 1000); // Delay for card reveal
}, 2000); // Initial delay before bag animation

// Form submission with SweetAlert2 for errors
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!username || !password) {
        // Show error with SweetAlert2
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Please fill in both username and password!',
            confirmButtonText: 'OK',
            background: 'rgba(0, 0, 0, 0.8)',
            color: '#fff',
            confirmButtonColor: '#667eea'
        });
    } else {
        // Show success (demo)
        Swal.fire({
            icon: 'success',
            title: 'Login Successful!',
            text: 'Welcome back! (This is a demo)',
            confirmButtonText: 'OK',
            background: 'rgba(0, 0, 0, 0.8)',
            color: '#fff',
            confirmButtonColor: '#667eea'
        });
    }
});