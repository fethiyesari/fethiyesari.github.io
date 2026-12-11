// Sparkle trail that follows the mouse. Skipped on touch screens and when reduced motion is preferred.
(() => {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!finePointer.matches || reducedMotion.matches) return;

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const GOLD = '#e0ad4f';
  const MAX_PARTICLES = 120;
  let colors = [];
  let particles = [];
  let running = false;
  let lastX = null;
  let lastY = null;

  function readColors() {
    const style = getComputedStyle(document.documentElement);
    colors = [style.getPropertyValue('--accent').trim(), style.getPropertyValue('--heading').trim(), GOLD];
  }

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn(x, y) {
    if (particles.length >= MAX_PARTICLES) particles.shift();
    particles.push({
      x: x + (Math.random() - 0.5) * 8,
      y: y + (Math.random() - 0.5) * 8,
      vx: (Math.random() - 0.5) * 0.8,
      vy: Math.random() * 0.6 + 0.2,
      size: Math.random() * 3 + 2,
      spin: Math.random() * Math.PI,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1,
      decay: Math.random() * 0.02 + 0.018,
    });
  }

  function drawStar(p) {
    const s = p.size * p.life;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.spin);
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.lineTo(0, -s * 2);
      ctx.lineTo(s * 0.35, -s * 0.35);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function frame() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter((p) => (p.life -= p.decay) > 0);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.015;
      p.spin += 0.04;
      drawStar(p);
    }
    if (particles.length) {
      requestAnimationFrame(frame);
    } else {
      running = false;
    }
  }

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const distance = lastX === null ? 0 : Math.hypot(event.clientX - lastX, event.clientY - lastY);
    lastX = event.clientX;
    lastY = event.clientY;
    const count = Math.min(3, 1 + Math.floor(distance / 18));
    for (let i = 0; i < count; i++) spawn(event.clientX, event.clientY);
    if (!running) {
      running = true;
      requestAnimationFrame(frame);
    }
  }, { passive: true });

  document.documentElement.addEventListener('mouseleave', () => {
    lastX = null;
    lastY = null;
  });

  readColors();
  resize();
  window.addEventListener('resize', resize);
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', readColors);
})();
