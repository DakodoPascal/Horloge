/* ===== Réglages ===== */
// Mettre true pour utiliser votre photo (images/clock.png) comme cadran.
// Utilisez de préférence une image SANS aiguilles, sinon elles se superposent aux aiguilles animées.
const USE_PHOTO = false;

/* ===== Construction du cadran ===== */
const face = document.getElementById('face');
const ticks = document.getElementById('ticks');
const numbers = document.getElementById('numbers');

if (USE_PHOTO) {
  face.style.backgroundImage = "url('images/clock.png')";
  ticks.style.display = 'none';
  numbers.style.display = 'none';
} else {
  for (let i = 0; i < 60; i++) {
    const t = document.createElement('div');
    t.className = 'tick' + (i % 5 === 0 ? ' big' : '');
    t.style.transform = `rotate(${i * 6}deg)`;
    ticks.appendChild(t);
  }
  for (let n = 1; n <= 12; n++) {
    const el = document.createElement('div');
    el.className = 'num';
    el.textContent = n;
    const a = (n * 30 - 90) * Math.PI / 180;
    const r = 36; // % de la taille du cadran
    el.style.left = (50 + r * Math.cos(a)) + '%';
    el.style.top = (50 + r * Math.sin(a)) + '%';
    numbers.appendChild(el);
  }
}

/* ===== Animation ===== */
const hourEl = document.getElementById('hour');
const minuteEl = document.getElementById('minute');
const secondEl = document.getElementById('second');
const dateEl = document.getElementById('date');

function tick() {
  const now = new Date();
  const ms = now.getMilliseconds();
  const s = now.getSeconds() + ms / 1000;
  const m = now.getMinutes() + s / 60;
  const h = (now.getHours() % 12) + m / 60;

  hourEl.style.transform = `rotate(${h * 30}deg)`;
  minuteEl.style.transform = `rotate(${m * 6}deg)`;
  secondEl.style.transform = `rotate(${s * 6}deg)`;

  requestAnimationFrame(tick);
}
tick();

function updateDate() {
  dateEl.textContent = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
}
updateDate();
setInterval(updateDate, 60000);

/* ===== Service worker (PWA) ===== */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js').catch(console.error);
  });
}
