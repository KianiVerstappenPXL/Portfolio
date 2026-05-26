const cursor = document.getElementById('cursor');
const footerText = document.getElementById('footer-text');

const pageLines = {
  index: [
    'SCANNING NETWORK...',
    'NO THREATS DETECTED.',
    'PORTFOLIO SYSTEMS NOMINAL.',
    'AWAITING INPUT_',
  ],
  about: [
    'STANDBY FOR RESPONSE...',
    'CONTACT PROTOCOL OPEN.',
    'MESSAGE QUEUE READY.',
    'NAVIGATE BACK TO INDEX.',
  ],
  contact: [
    'TRANSMISSION READY...',
    'CONTACT PROTOCOL OPEN.',
    'MESSAGE QUEUE ACTIVE.',
    'AWAITING YOUR BRIEF.',
  ],
};

const page = document.documentElement.dataset.page || 'index';
const lines = pageLines[page] || pageLines.index;
let li = 0;

function updateCursor(e) {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
}

function cycleFooter() {
  if (!footerText) return;
  li = (li + 1) % lines.length;
  footerText.textContent = lines[li];
}

function randomGlitch() {
  const glitch = document.querySelector('.glitch');
  if (!glitch) return;
  if (Math.random() < 0.15) {
    glitch.style.transform = `translateX(${(Math.random() - 0.5) * 6}px)`;
    setTimeout(() => {
      glitch.style.transform = '';
    }, 80);
  }
}

document.addEventListener('mousemove', updateCursor);
setInterval(cycleFooter, 3000);
setInterval(randomGlitch, 500);
