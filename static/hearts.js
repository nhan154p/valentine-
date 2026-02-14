const heartCanvas = document.getElementById('heartCanvas');
const heartCtx = heartCanvas.getContext('2d');

heartCanvas.width = window.innerWidth;
heartCanvas.height = window.innerHeight;

let particles = [];
let isAnimating = false;

class HeartParticle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 15 + 8;
        this.vx = (Math.random() - 0.5) * 6;
        this.vy = -(Math.random() * 5 + 4);
        this.gravity = 0.08;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
        this.life = 1;
        this.decay = Math.random() * 0.004 + 0.002;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += this.gravity;
        this.rotation += this.rotationSpeed;
        this.life -= this.decay;
    }
    
    draw() {
        heartCtx.save();
        heartCtx.globalAlpha = this.life;
        heartCtx.translate(this.x, this.y);
        heartCtx.rotate(this.rotation);
        
        const color = `hsl(${330 + Math.random() * 30}, 100%, ${50 + this.life * 20}%)`;
        heartCtx.fillStyle = color;
        
        drawHeart(heartCtx, 0, 0, this.size);
        heartCtx.restore();
    }
}

function drawHeart(ctx, x, y, size) {
    const h = size;
    const w = size * 0.9;
    
    ctx.beginPath();
    ctx.moveTo(x, y + h / 4);
    ctx.bezierCurveTo(
        x - w / 2, y - h / 4,
        x - w, y,
        x - w / 2, y + h / 2
    );
    ctx.bezierCurveTo(
        x - w, y + h,
        x, y + h * 1.3,
        x, y + h / 4
    );
    ctx.bezierCurveTo(
        x, y + h * 1.3,
        x + w, y + h,
        x + w / 2, y + h / 2
    );
    ctx.bezierCurveTo(
        x + w, y,
        x + w / 2, y - h / 4,
        x, y + h / 4
    );
    ctx.fill();
}

function burstHearts(x, y, count = 30) {
    for (let i = 0; i < count; i++) {
        particles.push(new HeartParticle(x, y));
    }
}

function animateHearts() {
    heartCtx.clearRect(0, 0, heartCanvas.width, heartCanvas.height);
    
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        
        if (particles[i].life <= 0) {
            particles.splice(i, 1);
        }
    }
    
    if (particles.length > 0 || isAnimating) {
        requestAnimationFrame(animateHearts);
    }
}

function startHeartAnimation() {
    isAnimating = true;
    const centerX = heartCanvas.width / 2;
    const centerY = heartCanvas.height / 2;
    
    // Wave of hearts bursting
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            burstHearts(centerX, centerY, 40);
        }, i * 150);
    }
    
    animateHearts();
}

window.addEventListener('resize', function() {
    heartCanvas.width = window.innerWidth;
    heartCanvas.height = window.innerHeight;
});
