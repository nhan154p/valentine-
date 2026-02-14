const giftId = new URLSearchParams(window.location.search).get('id') || window.location.pathname.split('/').pop();
const openBtn = document.getElementById('openBtn');
const giftStage = document.getElementById('giftStage');
const messageStage = document.getElementById('messageStage');
const giftLid = document.querySelector('.gift-lid');
let giftData = null;

// Fetch gift data
fetch(`/.netlify/functions/api?id=${giftId}`)
    .then(res => res.json())
    .then(data => {
        giftData = data;
    })
    .catch(err => console.error('Error:', err));

openBtn.addEventListener('click', openGift);

function openGift() {
    playOpenSound();
    
    // Shake effect
    giftStage.style.animation = 'shake 0.5s';
    
    setTimeout(() => {
        giftStage.style.animation = 'none';
        giftLid.classList.add('opened');
        
        // Light burst
        createLightBurst();
        startHeartAnimation();
        
        setTimeout(() => {
            openBtn.classList.add('opened');
            revealMessage();
        }, 3000);
    }, 500);
}

function createLightBurst() {
    const sparkles = document.querySelector('.sparkles');
    for (let i = 0; i < 30; i++) {
        const spark = document.createElement('div');
        spark.className = 'sparkle';
        spark.innerHTML = '✨';
        spark.style.left = '50%';
        spark.style.top = '30%';
        spark.style.fontSize = '20px';
        
        const angle = (i / 30) * Math.PI * 2;
        const distance = Math.random() * 300 + 100;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        spark.style.animation = `sparkle-burst 1s ease-out forwards`;
        spark.style.setProperty('--tx', tx + 'px');
        spark.style.setProperty('--ty', ty + 'px');
        
        sparkles.appendChild(spark);
        
        setTimeout(() => spark.remove(), 1000);
    }
}

function revealMessage() {
    messageStage.classList.remove('hidden');
    
    if (giftData) {
        const headerEl = document.getElementById('headerText');
        const messageEl = document.getElementById('messageText');
        
        headerEl.textContent = `${giftData.from} đã gửi đến ${giftData.to} một tin nhắn:`;
        messageEl.textContent = giftData.message;
        
        setTimeout(() => {
            document.querySelector('.message-content').classList.remove('hidden');
        }, 300);
    }
}

async function startHeartTextAnimation() {
    const heartCanvas = document.getElementById('heartCanvas');
    
    if (!heartCanvas || !giftData) return;
    
    try {
        // Generate target positions from message text
        const message = giftData.message || "I love you!";
        const targetHearts = await generateHeartText(message, heartCanvas.width, heartCanvas.height);
        
        // Create heart particles
        const particles = burstHeartsToText(heartCanvas, message, targetHearts);
        
        // Animate them
        animateHeartText(heartCanvas, particles);
    } catch (err) {
        console.error('Error in heart text animation:', err);
        // Fallback to regular heart animation
        startHeartAnimation();
    }
}

function playOpenSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const now = audioContext.currentTime;
    
    // "Ting" sound
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.1);
    osc.type = 'sine';
    
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
    
    osc.start(now);
    osc.stop(now + 0.1);
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    @keyframes sparkle-burst {
        0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(var(--tx), var(--ty)) scale(0);
        }
    }
`;
document.head.appendChild(style);
