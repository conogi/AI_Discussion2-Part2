// --- 1. Typewriter Effect for the Terminal ---
const text = "Hi, I'm Alex.";
const description = "Computer Technology Student // Systems Specialist";
let i = 0;
let j = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typewriter").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    } else {
        // Start description after title is done
        typeDescription();
    }
}

function typeDescription() {
    if (j < description.length) {
        document.getElementById("description").innerHTML += description.charAt(j);
        j++;
        setTimeout(typeDescription, 50);
    }
}

// --- 2. Live System Clock ---
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour12: false });
    document.getElementById('clock').textContent = timeString;
}

// --- 3. Battery Status API (Very 'Tech' Feature) ---
function getBattery() {
    if ('getBattery' in navigator) {
        navigator.getBattery().then(function(battery) {
            const level = Math.floor(battery.level * 100) + "%";
            document.getElementById('battery').textContent = level;
        });
    } else {
        document.getElementById('battery').textContent = "N/A";
    }
}

// --- 4. Project Card Hover Sparkle ---
// Adds a subtle glow effect that follows the mouse inside cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Initialize
window.onload = () => {
    typeWriter();
    setInterval(updateClock, 1000);
    getBattery();
};