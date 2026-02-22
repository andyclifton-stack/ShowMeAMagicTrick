import './style.css';

// Starry background using Canvas
function initCanvas() {
    const canvas = document.getElementById('starsCanvas');
    const ctx = canvas.getContext('2d');

    let width, height, stars;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    function createStars() {
        stars = [];
        const count = window.innerWidth < 768 ? 50 : 150;
        for (let i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 1.5 + 0.5,
                vx: Math.random() * 0.2 - 0.1,
                vy: Math.random() * -0.5 - 0.1, // Float upwards
                glow: Math.random(),
                glowSpeed: Math.random() * 0.02 + 0.005
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);

        stars.forEach(star => {
            // Glow logic
            star.glow += star.glowSpeed;
            if (star.glow > 1 || star.glow < 0) star.glowSpeed *= -1;

            const opacity = 0.2 + (star.glow * 0.5);

            // Move logic
            star.x += star.vx;
            star.y += star.vy;

            if (star.x < 0) star.x = width;
            else if (star.x > width) star.x = 0;

            if (star.y < 0) star.y = height;
            else if (star.y > height) star.y = 0;

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(176, 85, 255, ${opacity})`;
            ctx.fill();
        });

        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', () => {
        resize();
        createStars();
    });

    resize();
    createStars();
    draw();
}

// Trick Logic
const ALL_PHASES = ['phase-intro', 'phase-selection', 'phase-scanning', 'phase-reveal'];

const CARDS_SET_1 = [
    { val: 'K', suit: '♥', color: 'red', name: 'King' },
    { val: 'Q', suit: '♦', color: 'red', name: 'Queen' },
    { val: 'J', suit: '♣', color: 'black', name: 'Jack' },
    { val: 'K', suit: '♠', color: 'black', name: 'King' },
    { val: 'Q', suit: '♥', color: 'red', name: 'Queen' },
    { val: 'J', suit: '♠', color: 'black', name: 'Jack' }
];

// The secret to the trick: None of the original cards are actually in SET_2.
// It creates the illusion that "their card" was specifically removed.
const CARDS_SET_2 = [
    { val: 'K', suit: '♣', color: 'black', name: 'King' },
    { val: 'Q', suit: '♠', color: 'black', name: 'Queen' },
    { val: 'J', suit: '♥', color: 'red', name: 'Jack' },
    { val: 'K', suit: '♦', color: 'red', name: 'King' },
    { val: 'J', suit: '♦', color: 'red', name: 'Jack' }
];

function setPhase(phaseId) {
    ALL_PHASES.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        if (id === phaseId) {
            el.classList.add('active');
        } else {
            el.classList.remove('active');
        }
    });
}

function generateCardHTML(card, index) {
    return `
    <div class="playing-card ${card.color} card-stagger-in" style="animation-delay: ${index * 0.1}s">
      <div class="card-top">
        ${card.val}<br><span class="card-suit">${card.suit}</span>
      </div>
      <div class="card-center">
        ${card.val}
      </div>
      <div class="card-bottom">
        ${card.val}<br><span class="card-suit">${card.suit}</span>
      </div>
    </div>
  `;
}

function renderCards(gridId, cards) {
    const grid = document.getElementById(gridId);
    grid.innerHTML = cards.map((c, i) => generateCardHTML(c, i)).join('');
}

// Event Listeners
document.getElementById('btn-start').addEventListener('click', () => {
    setPhase('phase-selection');
    renderCards('card-grid-1', CARDS_SET_1);
});

document.getElementById('btn-locked').addEventListener('click', () => {
    setPhase('phase-scanning');

    // Fake scanning sequence
    const subtexts = [
        "Isolating visual cortex patterns...",
        "Decoding memory retention layers...",
        "Filtering ambient noise...",
        "Card identified."
    ];

    let i = 0;
    const subtextEl = document.getElementById('scan-subtext');

    const interval = setInterval(() => {
        i++;
        if (i < subtexts.length) {
            subtextEl.innerText = subtexts[i];
        } else {
            clearInterval(interval);
            setTimeout(() => {
                setPhase('phase-reveal');
                renderCards('card-grid-2', CARDS_SET_2);
            }, 800);
        }
    }, 1200);
});

document.getElementById('btn-restart').addEventListener('click', () => {
    setPhase('phase-intro');
});

// Initialize
initCanvas();
