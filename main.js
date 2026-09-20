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
            this.baseX = this.x;
            this.baseY = this.y;
            this.density = (Math.random() * 30) + 1;
            this.emoji = '🦝';
            
            // Random slow drift
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            
            // For emoji rendering
            this.opacity = Math.random() * 0.5 + 0.1;
        }

        draw() {
            ctx.globalAlpha = this.opacity;
            ctx.font = `${this.size}px Arial`;
            ctx.fillText(this.emoji, this.x, this.y);
            ctx.globalAlpha = 1.0;
        }

        update() {
            // Constant drifting
            this.baseX += this.speedX;
            this.baseY += this.speedY;

            // Screen wrap
            if (this.baseX > width + 50) this.baseX = -50;
            if (this.baseX < -50) this.baseX = width + 50;
            if (this.baseY > height + 50) this.baseY = -50;
            if (this.baseY < -50) this.baseY = height + 50;

            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            
            // Mouse repulsion
            if (distance < mouse.radius) {
                let forceDirectionX = dx / distance;
                let forceDirectionY = dy / distance;
                let force = (mouse.radius - distance) / mouse.radius;
                
                // Pushing away
                let directionX = forceDirectionX * force * this.density;
                let directionY = forceDirectionY * force * this.density;
                
                this.x -= directionX;
                this.y -= directionY;
            } else {
                // Return to base position
                if (this.x !== this.baseX) {
                    let dx = this.x - this.baseX;
                    this.x -= dx / 15;
                }
                if (this.y !== this.baseY) {
                    let dy = this.y - this.baseY;
                    this.y -= dy / 15;
                }
            }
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

