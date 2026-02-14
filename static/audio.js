const audioContext = new (window.AudioContext || window.webkitAudioContext)();
let isMuted = true;

const musicBtn = document.getElementById('musicBtn');

function playBackgroundMusic() {
    if (isMuted) return;
    
    // Simple piano melody using Web Audio API
    const now = audioContext.currentTime;
    const notes = [262, 294, 330, 349, 392]; // C, D, E, F, G
    
    for (let i = 0; i < notes.length; i++) {
        playNote(notes[i], now + i * 0.5, 0.4);
    }
}

function playNote(frequency, time, duration) {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    osc.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.frequency.setValueAtTime(frequency, time);
    osc.type = 'sine';
    
    gain.gain.setValueAtTime(0.1, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + duration);
    
    osc.start(time);
    osc.stop(time + duration);
}

musicBtn.addEventListener('click', function() {
    isMuted = !isMuted;
    musicBtn.classList.toggle('muted');
    musicBtn.textContent = isMuted ? '🔇' : '🔊';
    
    if (!isMuted) {
        playBackgroundMusic();
    }
});

// Resume audio context on first user interaction
document.addEventListener('click', function() {
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
}, { once: true });
