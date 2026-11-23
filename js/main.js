/* =====================================================================
   Логика главной страницы. Содержимое — в js/data.js, надписи — в js/i18n.js,
   курсор и цифры на фоне — в js/fx.js.
   ===================================================================== */
const D = window.PORTFOLIO;
/* навыки из js/skills.js: текущий процент и дата = последняя запись истории */
const DAY = 864e5, iso = d => d.toISOString().slice(0, 10);
D.skills = (window.SKILLS || []).filter(s => s.history?.length).map(s => {
  const h = [...s.history].sort((a, b) => a[0] < b[0] ? -1 : 1), [updated, pct] = h[h.length - 1];
  const from = iso(new Date(Date.now() - 30 * DAY));
  const base = [...h].reverse().find(x => x[0] <= from) || h[0];   // уровень 30 дней назад (или первый)
  return { ...s, history: h, pct, updated, gain: pct - base[1] };
});
const $ = s => document.querySelector(s);
/* «2027-01» → «Jan 2027» / «jan. 2027» */
const month = ym => new Date(ym + '-15').toLocaleDateString(window.UI?.[new URLSearchParams(location.search).get('lang') || 'en']?.locale || 'en-GB', { month: 'short', year: 'numeric' });
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- язык: ?lang=en / ?lang=no, иначе прошлый выбор, иначе — на страницу выбора ---------- */
const LANGS = ['en', 'no'];
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } },
                set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
let lang = new URLSearchParams(location.search).get('lang');
if (!LANGS.includes(lang)) {
  lang = store.get('lang');
  if (!LANGS.includes(lang)) { location.replace('index.html'); throw new Error('no language chosen'); }
}
store.set('lang', lang);
const U = window.UI[lang];
/* текст из data.js: строка — как есть, { en, no } — нужный язык */
const t = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] ?? v.en) : v;

const fmt = (iso, short) => new Date(iso + 'T12:00:00').toLocaleDateString(U.locale,
  short ? {day: 'numeric', month: 'short'} : {day: 'numeric', month: 'short', year: 'numeric'});
const level = p => U.levels[Math.min(4, Math.floor(p / 20))];   // 0–19, 20–39, 40–59, 60–79, 80–100

/* мини-график роста навыка (SVG) */
function spark(s) {
  const h = s.history;
  if (h.length < 2) return `<div class="spark empty">${esc(U.firstEntry)}</div>`;
  const W = 260, H = 44, t0 = +new Date(h[0][0]), span = (+new Date(h[h.length - 1][0]) - t0) || 1;
  const pts = h.map(([d, p]) => [((+new Date(d) - t0) / span) * (W - 8) + 4, H - 4 - (p / 100) * (H - 8)]);
  const line = pts.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ');
  const [lx, ly] = pts[pts.length - 1];
  const tip = h.map(([d, p]) => `${fmt(d, true)}: ${p}%`).join(' → ');
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(tip)}"><title>${esc(tip)}</title>
    <polygon points="4,${H} ${line} ${lx.toFixed(1)},${H}" class="sp-fill"/>
    <polyline points="${line}" class="sp-line" pathLength="1"/>
    <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3.5" class="sp-dot"/></svg>
    <div class="sp-cap"><span>${esc(fmt(h[0][0], true))} · ${h[0][1]}%</span><span>${esc(fmt(h[h.length - 1][0], true))} · ${h[h.length - 1][1]}%</span></div>`;
}

/* ---------- заполнение страницы ---------- */
function render() {
  // язык страницы и надписи интерфейса
  document.documentElement.lang = lang === 'no' ? 'nb' : 'en';
  document.title = U.title;
  document.querySelector('meta[name=description]').content = U.desc;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = U[el.dataset.i18n]; });
  $('.burger').setAttribute('aria-label', U.menu);
  $('.top').setAttribute('aria-label', U.top);
  $('#lang').setAttribute('aria-label', U.langLabel);
  document.querySelectorAll('#lang button').forEach(b => b.classList.toggle('on', b.dataset.l === lang));

  // главный экран
  $('#h-name').textContent = D.name;
  $('#tagline').textContent = t(D.tagline);
  const status = t(D.status);
  if (status) $('#status').textContent = status; else $('#status').remove();
  $('#st-skills').dataset.n = D.skills.filter(s => s.pct > 0).length;
  $('#st-proj').dataset.n = D.projects.length;
  $('#st-goal').textContent = t(D.goal.text);
  $('#st-goal-note').textContent = t(D.goal.note);

  // обо мне
  const ph = $('#photo');
  if (D.photo) ph.innerHTML = `<img src="${esc(D.photo)}" alt="${esc(D.name)}">`, ph.classList.add('has-img');
  else ph.textContent = D.name[0];
  $('#about-text').innerHTML = t(D.about).map(p => `<p>${esc(p)}</p>`).join('');
  $('#facts').innerHTML = t(D.facts).map(f => `<span>${esc(f)}</span>`).join('');

  // навыки
  const last = D.skills.map(s => s.updated).sort().pop();
  $('#updated').textContent = $('#f-upd').textContent = fmt(last);
  const total = D.skills.reduce((n, s) => n + Math.max(0, s.gain), 0);
  if (total > 0) $('#growth').innerHTML = `▲ <b>+${total}%</b> ${esc(U.growthTotal)}`; else $('#growth').remove();
  const ORDER = ['lang', 'fw', 'db', 'tools', 'devops'], gi = g => (ORDER.indexOf(g) + 1) || 99;
  const groups = [...new Set(D.skills.map(s => s.group))].sort((a, b) => gi(a) - gi(b));
  const gName = g => U.groups[g] || g;
  $('#filters').innerHTML = [`<button class="on" data-f="all">${esc(U.all)}</button>`,
    ...groups.map(g => `<button data-f="${esc(g)}">${esc(gName(g))}</button>`)].join('');
  $('#skillGrid').innerHTML = [...D.skills].sort((a, b) => b.now - a.now || b.pct - a.pct || String(a.starts).localeCompare(String(b.starts))).map(s => `
    <div class="card${s.pct ? '' : ' planned'}" data-g="${esc(s.group)}">
      <div class="sk-top"><h3>${esc(s.name)}</h3><span class="pct">${s.pct}%</span></div>
      <div class="lvl">${esc(level(s.pct))}${s.gain > 0 ? `<span class="gain" title="${esc(U.gainTip)}">▲ +${s.gain}% ${esc(U.gain30)}</span>` : ''}</div>
      <div class="bar" role="progressbar" aria-valuenow="${s.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(s.name)}"><i data-w="${s.pct}"></i></div>
      ${spark(s)}
      <p class="can">${esc(t(s.can))}</p>
      <div class="meta">${s.now ? `<span class="now">${esc(U.now)}</span>` : `<span>${esc(gName(s.group))}</span>`}<span>${!s.pct && s.starts ? `${esc(U.starts)} ${esc(month(s.starts))}` : esc(fmt(s.updated, true))}</span></div>
    </div>`).join('');

  // проекты
  $('#projGrid').innerHTML = D.projects.map(p => `
    <div class="card proj reveal">
      <div class="thumb">${esc(p.code)}</div>
      <h3>${esc(t(p.title))}</h3><p>${esc(t(p.desc))}</p>
      <div class="chips">${p.stack.map(x => `<span>${esc(x)}</span>`).join('')}</div>
      <div class="links">
        ${p.github ? `<a class="link" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub →</a>` : ''}
        ${p.demo ? `<a class="link" href="${esc(p.demo)}" target="_blank" rel="noopener">${esc(U.demo)}</a>` : ''}
        ${!p.github && !p.demo ? `<span class="soon">${esc(U.soon)}</span>` : ''}
      </div>
    </div>`).join('');

  // путь
  const R = window.ROADMAP, ws = R.stages.filter(s => s.weight);
  const planPct = Math.round(ws.reduce((a, s) => a + s.progress, 0) / ws.length);
  const goalDate = new Date(R.goal.date + 'T00:00:00').toLocaleDateString(lang === 'no' ? 'nb-NO' : 'en-GB', { month: 'long', year: 'numeric' });
  $('#planBox').innerHTML =
    `<div class="plan-top"><b>${esc(U.planH)}</b><span class="mono">${planPct}%</span></div>
     <div class="bar"><i data-w="${planPct}"></i></div>
     <p>${esc(U.planGoal)} <b>${esc(t(R.goal))}</b> · ${esc(goalDate)}</p>`;
  $('#timeline').innerHTML = R.stages.map(s => {
    const showBar = s.state === 'current' || s.state === 'paused';
    return `<div class="${s.state}">
      <span class="mono tl-when">${esc(t(s.when))}${s.state === 'current' ? ` · <em>${esc(U.stNow)}</em>` : ''}${s.state === 'done' ? ` · ${esc(U.stDone)}` : ''}${s.state === 'paused' ? ` · ${esc(U.stPaused)}` : ''}</span>
      <b>${esc(t(s.title))}</b>
      <div class="tl-tags">${s.topics.map(x => `<span>${esc(t(x))}</span>`).join('')}</div>
      ${showBar ? `<div class="tl-bar"><div class="bar"><i data-w="${s.progress}"></i></div><span class="mono">${s.progress}%</span></div>` : ''}
    </div>`;
  }).join('');
  $('#pathUpd').textContent = `${U.pathUpd} ${new Date(R.updated + 'T00:00:00').toLocaleDateString(lang === 'no' ? 'nb-NO' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`;

  // резюме
  $('#r-items').innerHTML = D.resume.items.map(r =>
    `<div class="r-item"><span class="mono">${esc(t(r.when))}</span><b>${esc(t(r.title))}</b><p>${esc(t(r.where))}</p></div>`).join('');
  $('#r-lang').innerHTML = t(D.resume.languages).map(l => `<li>${esc(l)}</li>`).join('');
  $('#r-stack').innerHTML = D.skills.map(s => `<span>${esc(s.name)}</span>`).join('');
  $('#cv').href = t(D.resume.pdf);

  // контакты
  const c = D.contacts, links = [];
  if (c.email) links.push(`<a href="mailto:${esc(c.email)}">${esc(U.mail)}</a>`);
  if (c.phone) links.push(`<a href="tel:${esc(c.phone.replace(/\s/g, ''))}">${esc(U.phone)} ${esc(c.phone)}</a>`);
  if (c.github) links.push(`<a href="${esc(c.github)}" target="_blank" rel="noopener">GitHub</a>`);
  if (c.linkedin) links.push(`<a href="${esc(c.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
  if (c.telegram) links.push(`<a href="${esc(c.telegram)}" target="_blank" rel="noopener">Telegram</a>`);
  $('#socials').innerHTML = links.join('');
  if (c.email) $('#mail').href = 'mailto:' + c.email; else { $('#mail').remove(); $('#copy').remove(); }

  // футер
  $('#year').textContent = new Date().getFullYear();
  $('#f-name').textContent = D.name;
}
render();

/* ---------- переключатель языка в меню ---------- */
$('#lang').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.dataset.l === lang) return;
  store.set('lang', b.dataset.l);
  document.body.classList.add('leaving');
  setTimeout(() => location.replace(`site.html?lang=${b.dataset.l}${location.hash}`), 250);
});

/* ---------- полоски навыков заполняются при прокрутке ---------- */
const barIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.style.width = e.target.dataset.w + '%'; e.target.closest('.card')?.classList.add('drawn'); barIO.unobserve(e.target); }
}), {threshold: .4});
document.querySelectorAll('.bar i').forEach(b => barIO.observe(b));

/* ---------- плавное появление блоков ---------- */
const revIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); revIO.unobserve(e.target); }
}), {threshold: .12});
document.querySelectorAll('.reveal').forEach(el => revIO.observe(el));

/* ---------- счётчики на главном экране ---------- */
document.querySelectorAll('.count').forEach(el => {
  const n = +el.dataset.n; let i = 0;
  if (reduceFX || !n) { el.textContent = n; return; }
  const tm = setInterval(() => { el.textContent = ++i; if (i >= n) clearInterval(tm); }, 120);
});

/* ---------- сменяющееся слово в заголовке ---------- */
(() => {
  const r = t(D.rotate), el = $('#rotate'), words = r?.length ? r : ['Backend Developer'];
  el.textContent = words[0];
  if (reduceFX || words.length < 2) return;
  let i = 0;
  setInterval(() => {
    el.classList.add('swap');
    setTimeout(() => { i = (i + 1) % words.length; el.textContent = words[i]; el.classList.remove('swap'); }, 350);
  }, 2600);
})();

/* ---------- фильтр навыков ---------- */
$('#filters').addEventListener('click', e => {
  const btn = e.target.closest('button'); if (!btn) return;
  document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('on', b === btn));
  document.querySelectorAll('#skillGrid .card').forEach(c => {
    const show = btn.dataset.f === 'all' || c.dataset.g === btn.dataset.f;
    c.classList.toggle('hide', !show);
    if (show) { const i = c.querySelector('.bar i'); i.style.width = i.dataset.w + '%'; c.classList.add('drawn'); }
  });
});

/* ---------- меню на телефоне + подсветка текущего раздела ---------- */
const nav = $('nav'), burger = $('.burger');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', nav.classList.toggle('open')));
nav.querySelectorAll('ul a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));
const navLinks = [...nav.querySelectorAll('ul a')];
const secIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), {rootMargin: '-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s => secIO.observe(s));

/* ---------- кнопка наверх ---------- */
const topBtn = $('.top');
addEventListener('scroll', () => topBtn.classList.toggle('show', scrollY > 600), {passive: true});
topBtn.addEventListener('click', () => scrollTo({top: 0, behavior: 'smooth'}));

/* ---------- скопировать почту ---------- */
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2200);
}
$('#copy')?.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(D.contacts.email); toast(U.copied + D.contacts.email); }
  catch { toast(D.contacts.email); }
});
