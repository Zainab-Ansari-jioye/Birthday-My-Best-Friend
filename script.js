/* ===========================
   CONFETTI ANIMATION FUNCTION
   =========================== */

function createConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#ff6b9d', '#667eea', '#764ba2', '#ffe66d', '#ff9a56'];
    
    // Create 50 confetti pieces
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        
        container.appendChild(confetti);
        
        // Remove confetti after animation completes
        setTimeout(() => {
            confetti.remove();
        }, 5500);
    }
}

/* ===========================
   SURPRISE BUTTON FUNCTIONALITY
   =========================== */

document.getElementById('surpriseBtn').addEventListener('click', function() {
    // Create confetti
    createConfetti();
    
    // Add animation to button
    this.style.animation = 'none';
    setTimeout(() => {
        this.style.animation = 'pulse 0.5s ease-out';
    }, 10);
    
    // Show alert message
    showSurpriseMessage();
});

function showSurpriseMessage() {
    const messages = [
        '🎉 You deserve all the happiness in the world!',
        '🌟 Thank you for being an amazing friend!',
        '❤️ Here\'s to another year of great memories!',
        '🎊 May your day be filled with joy and laughter!',
        '✨ You make the world a better place!'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);
}

/* ===========================
   BALLOON INTERACTION
   =========================== */

const balloons = document.querySelectorAll('.balloon');

balloons.forEach(balloon => {
    balloon.addEventListener('click', function() {
        // Create small confetti on balloon click
        createSmallConfetti(event.clientX, event.clientY);
        
        // Add pop animation
        this.style.transform = 'scale(0.5) translateY(50px)';
        this.style.opacity = '0';
        
        setTimeout(() => {
            this.style.transform = 'scale(1) translateY(0)';
            this.style.opacity = '1';
        }, 500);
    });
});

function createSmallConfetti(x, y) {
    const colors = ['#ff6b9d', '#667eea', '#764ba2', '#ffe66d'];
    
    for (let i = 0; i < 10; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = x + 'px';
        confetti.style.top = y + 'px';
        confetti.style.width = '5px';
        confetti.style.height = '5px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        
        document.body.appendChild(confetti);
        
        // Animate confetti away
        const angle = (Math.PI * 2 * i) / 10;
        const velocity = 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let posX = x;
        let posY = y;
        let opacity = 1;
        
        function animate() {
            posX += vx;
            posY += vy;
            opacity -= 0.02;
            
            confetti.style.left = posX + 'px';
            confetti.style.top = posY + 'px';
            confetti.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                confetti.remove();
            }
        }
        
        animate();
    }
}

/* ===========================
   CURRENT YEAR IN FOOTER
   =========================== */

document.addEventListener('DOMContentLoaded', function() {
    const yearDisplay = document.getElementById('yearDisplay');
    const currentYear = new Date().getFullYear();
    yearDisplay.textContent = `🎂 Born to shine - Happy Birthday ${currentYear}!`;
});

/* ===========================
   ADD PULSE ANIMATION TO CSS
   =========================== */

// Inject pulse animation if not already in CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.1);
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

/* ===========================
   SMOOTH SCROLL & PAGE INTERACTIONS
   =========================== */

// Add scroll event listener for lazy animations
let hasAnimated = false;

window.addEventListener('scroll', function() {
    if (!hasAnimated && window.scrollY > 300) {
        createConfetti();
        hasAnimated = true;
    }
});

/* ===========================
   KEYBOARD SHORTCUTS
   =========================== */

document.addEventListener('keydown', function(event) {
    // Press 'C' for confetti
    if (event.key === 'c' || event.key === 'C') {
        createConfetti();
    }
    
    // Press 'S' for surprise
    if (event.key === 's' || event.key === 'S') {
        document.getElementById('surpriseBtn').click();
    }
});

/* ===========================
   MOBILE TOUCH INTERACTIONS
   =========================== */

// Double-tap anywhere on the page to create confetti
let lastTouchEnd = 0;

document.addEventListener('touchend', function(event) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        createConfetti();
    }
    lastTouchEnd = now;
}, false);

/* ===========================
   CONSOLE MESSAGE FOR DEVELOPERS
   =========================== */

console.log('%c🎉 Happy Birthday! 🎉', 'font-size: 20px; color: #ff6b9d; font-weight: bold;');
console.log('%cTry these keyboard shortcuts:', 'font-size: 14px; color: #667eea; font-weight: bold;');
console.log('%cPress "C" for Confetti', 'font-size: 12px; color: #333;');
console.log('%cPress "S" for Surprise', 'font-size: 12px; color: #333;');
console.log('%cDouble-tap the screen for more confetti!', 'font-size: 12px; color: #333;');
