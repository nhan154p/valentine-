function createFloatingHearts() {
    const container = document.querySelector('.floating-hearts-bg');
    if (!container) return;
    
    const heartEmojis = ['❤️', '💖', '💗', '💝', '💕'];
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        container.appendChild(heart);
    }
}

createFloatingHearts();
