document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width, height;
    let particles = [];
    const mouse = { x: -1000, y: -1000, radius: 150 };

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    // Track mouse over the whole document, not just canvas since canvas has pointer-events: none
    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    document.addEventListener('mouseleave', () => {
        mouse.x = -1000;
        mouse.y = -1000;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            // Emojis size variation
            this.size = Math.random() * 15 + 10; 
            
            // Random floating velocity
            this.vx = (Math.random() - 0.5) * 1.5;
            this.vy = (Math.random() - 0.5) * 1.5;

            this.emoji = '🦝';
            this.opacity = Math.random() * 0.5 + 0.1;
        }

        draw() {
            ctx.globalAlpha = this.opacity;
            ctx.font = `${this.size}px Arial`;
            ctx.fillText(this.emoji, this.x, this.y);
            ctx.globalAlpha = 1.0;
        }

        update() {
            // Slight random wandering
            this.vx += (Math.random() - 0.5) * 0.1;
            this.vy += (Math.random() - 0.5) * 0.1;

            // Speed limit so they don't fly off too fast
            const maxSpeed = 1.2;
            const currentSpeed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
            if (currentSpeed > maxSpeed) {
                this.vx = (this.vx / currentSpeed) * maxSpeed;
                this.vy = (this.vy / currentSpeed) * maxSpeed;
            }

            // Mouse repulsion
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouse.radius) {
                let force = (mouse.radius - distance) / mouse.radius;
                // push away
                this.vx -= (dx / distance) * force * 0.8;
                this.vy -= (dy / distance) * force * 0.8;
            }

            // Apply friction gently
            this.vx *= 0.99;
            this.vy *= 0.99;

            // Apply velocity to position
            this.x += this.vx;
            this.y += this.vy;

            // Screen wrap around (smooth edges)
            if (this.x > width + 50) this.x = -50;
            if (this.x < -50) this.x = width + 50;
            if (this.y > height + 50) this.y = -50;
            if (this.y < -50) this.y = height + 50;
        }
    }

    function init() {
        particles = [];
        // Determine number of particles based on screen size so it isn't overcrowded
        const numParticles = Math.floor((width * height) / 12000);
        for (let i = 0; i < numParticles; i++) {
            particles.push(new Particle());
        }
    }
    init();

    // Re-init particles slightly on big resizes to distribute them properly
    window.addEventListener('resize', () => {
        // Debounce init
        clearTimeout(window.resizeTimer);
        window.resizeTimer = setTimeout(() => {
            init();
        }, 200);
    });

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
});
