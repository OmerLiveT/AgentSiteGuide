const slides = [...document.querySelectorAll('.slide')];
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const count = document.getElementById('count');
let current = 0;

function show(i) {
  current = Math.max(0, Math.min(slides.length - 1, i));
  slides.forEach((s, n) => s.classList.toggle('on', n === current));
  slides[current].scrollTop = 0;
  prev.disabled = current === 0;
  next.disabled = current === slides.length - 1;
  count.textContent = `${current + 1} / ${slides.length}`;
  history.replaceState(null, '', `#${current + 1}`);
}
const fromHash = () => show((parseInt(location.hash.slice(1), 10) || 1) - 1);

prev.addEventListener('click', () => show(current - 1));
next.addEventListener('click', () => show(current + 1));
window.addEventListener('hashchange', fromHash);

// Hebrew reads right to left, so the left arrow moves forward.
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key === ' ' && e.target.closest('button, a')) return;
  const go = {
    ArrowLeft: current + 1, PageDown: current + 1, ' ': current + 1,
    ArrowRight: current - 1, PageUp: current - 1,
    Home: 0, End: slides.length - 1,
  }[e.key];
  if (go === undefined) return;
  e.preventDefault();
  show(go);
});

// Swipe right moves forward, like turning a page in a Hebrew book.
let start = null;
document.addEventListener('touchstart', (e) => {
  start = e.touches.length === 1 ? e.touches[0] : null;
}, { passive: true });
document.addEventListener('touchend', (e) => {
  if (!start) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  start = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) show(current + Math.sign(dx));
}, { passive: true });

fromHash();
