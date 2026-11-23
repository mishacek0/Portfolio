/* =====================================================================
   Эффекты, общие для всех страниц: неоновый курсор и цифры на фоне.
   Настройки можно задать до подключения файла: window.FX_OPTS = { maxA: .2 }
   ===================================================================== */
const FXO = Object.assign({ step: 34, maxA: .16, radius: 160 }, window.FX_OPTS || {});
const reduceFX = matchMedia('(prefers-reduced-motion: reduce)').matches;
let mx = -100, my = -100;

/* ---------- неоновый курсор ---------- */
if (matchMedia('(pointer: fine)').matches) {
  const root = document.documentElement, dot = document.querySelector('.c-dot'), ring = document.querySelector('.c-ring');
  root.classList.add('has-cursor');
  let rx = mx, ry = my;
  addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; root.classList.remove('out'); });
  document.addEventListener('mouseleave', () => root.classList.add('out'));
  addEventListener('mousedown', () => ring.classList.add('down'));
  addEventListener('mouseup', () => ring.classList.remove('down'));
  document.addEventListener('mouseover', e => ring.classList.toggle('hover', !!e.target.closest('a,button')));
  (function loop() {
    rx += (mx - rx) * .18; ry += (my - ry) * .18;            // кольцо догоняет сферу с задержкой
    dot.style.transform = `translate(${mx}px,${my}px)`;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop);
  })();
}

/* ---------- фон: медленно переливающиеся цифры ---------- */
(() => {
  const cv = document.getElementById('digits'); if (!cv) return;
  const ctx = cv.getContext('2d');
  const STEP = FXO.step, MAX_A = FXO.maxA, R = FXO.radius;  // шаг сетки, макс. яркость, радиус подсветки у курсора
  let cells = [], W, H;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    cells = [];
    for (let y = STEP / 2; y < H + STEP; y += STEP)
      for (let x = STEP / 2; x < W + STEP; x += STEP)
        cells.push({x, y, d: Math.random() < .5 ? '0' : '1', ph: Math.random() * 6.28, sp: .15 + Math.random() * .35, last: 0});
  }
  resize(); addEventListener('resize', resize);
  let prev = 0;
  function draw(t) {
    if (!reduceFX) requestAnimationFrame(draw);
    if (!reduceFX && t - prev < 50) return; prev = t;        // ~20 кадров/с — хватает для медленного переливания
    if (document.hidden) return;
    const s = t / 1000;
    ctx.clearRect(0, 0, W, H);
    ctx.font = '600 14px "JetBrains Mono", monospace';
    for (const c of cells) {
      let v = .5 + .5 * Math.sin(s * c.sp + c.ph);
      v = v * v * v;                                         // большую часть времени цифра почти не видна
      if (v < .01 && s - c.last > 2) { c.d = '0123456789'[Math.random() * 10 | 0]; c.last = s; }
      const dist = Math.hypot(c.x - mx, c.y - my);
      const near = dist < R ? 1 - dist / R : 0;              // возле курсора цифры светятся ярче
      const a = MAX_A * v + near * .35;
      if (a < .01) continue;
      ctx.fillStyle = near > .05 ? `rgba(0,132,168,${a})` : `rgba(10,92,255,${a})`;
      ctx.fillText(c.d, c.x, c.y);
    }
  }
  if (reduceFX) draw(9000); else requestAnimationFrame(draw);  // reduce: один статичный кадр
})();
