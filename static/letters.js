// Heart particles that form text
class TextFormingHeart {
    constructor(x, y, targetX, targetY, delay = 0) {
        this.x = x;
        this.y = y;
        this.targetX = targetX;
        this.targetY = targetY;
        this.size = Math.random() * 12 + 6;
        this.vx = (Math.random() - 0.5) * 8;
        this.vy = (Math.random() - 0.5) * 8 - 3;
        this.gravity = 0.15;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.2;
        this.life = 1;
        this.decay = 0.003;
        this.delay = delay;
        this.formingStartTime = 0;
        this.isForming = false;
        this.formDuration = 1200; // ms to form text
        this.color = `hsl(${330 + Math.random() * 30}, 100%, ${50 + Math.random() * 20}%)`;
    }
    
    update(currentTime) {
        if (currentTime < this.delay) return;
        
        if (!this.isForming && currentTime >= this.delay) {
            this.isForming = true;
            this.formingStartTime = currentTime;
            this.formingLaunchVelocity = { vx: this.vx, vy: this.vy };
        }
        
        if (this.isForming) {
            const elapsed = currentTime - this.formingStartTime;
            const progress = Math.min(elapsed / this.formDuration, 1);
            
            // Easing function for smooth formation
            const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            
            // Interpolate position to target
            this.x += (this.targetX - this.x) * 0.08;
            this.y += (this.targetY - this.y) * 0.08;
            
            // Reduce velocity as it forms
            this.vx *= 0.93;
            this.vy *= 0.93;
            
            if (progress >= 1) {
                this.x = this.targetX;
                this.y = this.targetY;
                this.vx = 0;
                this.vy = 0;
            }
        } else {
            // Initial burst movement
            this.x += this.vx;
            this.y += this.vy;
            this.vy += this.gravity;
        }
        
        this.rotation += this.rotationSpeed;
        this.life -= this.decay;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = this.color;
        
        drawHeart(ctx, 0, 0, this.size);
        ctx.restore();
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

async function generateHeartText(message, containerWidth, containerHeight) {
    const canvas = document.createElement('canvas');
    canvas.width = containerWidth;
    canvas.height = containerHeight;
    const ctx = canvas.getContext('2d');
    
    // Set up font for text measurement
    ctx.font = 'bold 48px "Playfair Display", serif';
    ctx.fillStyle = 'black';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Get text metrics
    const metrics = ctx.measureText(message);
    const textWidth = metrics.width;
    const textHeight = 48;
    
    // Draw text to get pixels
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillText(message, containerWidth / 2, containerHeight / 2);
    
    // Get image data
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    // Find heart positions from text pixels
    const hearts = [];
    const pixelSize = 20; // Sample every Nth pixel
    
    for (let i = 0; i < data.length; i += pixelSize * 4) {
        const alpha = data[i + 3];
        if (alpha > 128) {
            const pixelIndex = i / 4;
            const pixelX = pixelIndex % canvas.width;
            const pixelY = Math.floor(pixelIndex / canvas.width);
            hearts.push({ x: pixelX, y: pixelY });
        }
    }
    
    return hearts;
}

function burstHeartsToText(canvas, message, targetHearts = null) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const particles = [];
    
    const heartCount = 80;
    let delayOffset = 0;
    
    for (let i = 0; i < heartCount; i++) {
        // Starting from random position around center
        const startAngle = (i / heartCount) * Math.PI * 2;
        const startDistance = Math.random() * 100 + 50;
        const startX = centerX + Math.cos(startAngle) * startDistance;
        const startY = centerY + Math.sin(startAngle) * startDistance;
        
        // Target position (if using text formation)
        let targetX, targetY;
        if (targetHearts && targetHearts.length > 0) {
            const target = targetHearts[i % targetHearts.length];
            targetX = target.x;
            targetY = target.y;
        } else {
            // Fallback: form simple pattern
            targetX = centerX + (Math.random() - 0.5) * 200;
            targetY = centerY + (Math.random() - 0.5) * 200;
        }
        
        const heart = new TextFormingHeart(startX, startY, targetX, targetY, delayOffset);
        particles.push(heart);
        delayOffset += 30; // Stagger the formation
    }
    
    return particles;
}

// Slow animation for text formation
function animateHeartText(canvas, particles) {
    const ctx = canvas.getContext('2d');
    let animationId;
    const startTime = performance.now();
    
    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw particles
        let activeParticles = 0;
        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].update(elapsed);
            particles[i].draw(ctx);
            
            if (particles[i].life > 0) {
                activeParticles++;
            } else {
                particles.splice(i, 1);
            }
        }
        
        if (activeParticles > 0) {
            animationId = requestAnimationFrame(animate);
        }
    }
    
    animationId = requestAnimationFrame(animate);
}

// Export for use in reveal.js
window.TextFormingHeart = TextFormingHeart;
window.generateHeartText = generateHeartText;
window.burstHeartsToText = burstHeartsToText;
window.animateHeartText = animateHeartText;
