const starCanvas = document.getElementById('starfieldCanvas');
const starCtx = starCanvas.getContext('2d');

starCanvas.width = window.innerWidth;
starCanvas.height = window.innerHeight;

let stars = [];
let fireflies = [];

class Star {
    constructor() {
        this.x = Math.random() * starCanvas.width;
        this.y = Math.random() * starCanvas.height;
        this.size = Math.random() * 1.5;
        this.opacity = Math.random() * 0.5 + 0.3;
        this.twinkleSpeed = Math.random() * 0.01 + 0.005;
        this.twinkleDir = Math.random() > 0.5 ? 1 : -1;
    }
    
    update() {
        this.opacity += this.twinkleSpeed * this.twinkleDir;
        if (this.opacity >= 1) {
            this.opacity = 1;
            this.twinkleDir = -1;
        } else if (this.opacity <= 0.2) {
            this.opacity = 0.2;
            this.twinkleDir = 1;
        }
    }
    
    draw() {
        starCtx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        starCtx.beginPath();
        starCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        starCtx.fill();
    }
}

class Firefly {
    constructor() {
        this.x = Math.random() * starCanvas.width;
        this.y = Math.random() * starCanvas.height;
        this.vx = (Math.random() - 0.5) * 1;
        this.vy = (Math.random() - 0.5) * 1;
        this.brightness = Math.random();
        this.brightChangeSpeed = Math.random() * 0.02 + 0.01;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.x < 0 || this.x > starCanvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > starCanvas.height) this.vy *= -1;
        
        this.brightness += this.brightChangeSpeed * (Math.random() > 0.5 ? 1 : -1);
        this.brightness = Math.max(0.2, Math.min(1, this.brightness));
    }
    
    draw() {
        const size = 4;
        starCtx.fillStyle = `rgba(255, 200, 100, ${this.brightness * 0.6})`;
        starCtx.beginPath();
        starCtx.arc(this.x, this.y, size, 0, Math.PI * 2);
        starCtx.fill();
        
        starCtx.strokeStyle = `rgba(255, 200, 100, ${this.brightness * 0.3})`;
        starCtx.lineWidth = 1;
        starCtx.beginPath();
        starCtx.arc(this.x, this.y, size + 4, 0, Math.PI * 2);
        starCtx.stroke();
    }
}

function initStarfield() {
    for (let i = 0; i < 100; i++) {
        stars.push(new Star());
    }
    for (let i = 0; i < 20; i++) {
        fireflies.push(new Firefly());
    }
    animateStarfield();
}

function animateStarfield() {
    starCtx.fillStyle = 'rgba(26, 15, 43, 0.1)';
    starCtx.fillRect(0, 0, starCanvas.width, starCanvas.height);
    
    stars.forEach(star => {
        star.update();
        star.draw();
    });
    
    fireflies.forEach(fly => {
        fly.update();
        fly.draw();
    });
    
    requestAnimationFrame(animateStarfield);
}

window.addEventListener('resize', function() {
    starCanvas.width = window.innerWidth;
    starCanvas.height = window.innerHeight;
});

initStarfield();
