/* ── CURSOR ─────────────────────────────────────────────── */
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px';
  dot.style.top  = my + 'px';
});
(function moveRing() {
  rx += (mx - rx) * 0.13;
  ry += (my - ry) * 0.13;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(moveRing);
})();
document.querySelectorAll('a,button,.work-card,.type-card,.process-step').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-expand'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-expand'));
});

/* ── THEME TOGGLE ───────────────────────────────────────── */
const html      = document.documentElement;
const themeBtn  = document.getElementById('themeToggle');
const saved     = localStorage.getItem('forma-theme') || 'light';
html.setAttribute('data-theme', saved);

themeBtn.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('forma-theme', next);
});

/* ── NAV SCROLL ─────────────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

/* ── SCROLL REVEAL ──────────────────────────────────────── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ── COUNTER ANIMATION ──────────────────────────────────── */
function animNum(el) {
  const target = parseInt(el.dataset.target, 10);
  let cur = 0;
  const step = target / 55;
  const t = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = Math.floor(cur);
    if (cur >= target) clearInterval(t);
  }, 18);
}
const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { animNum(e.target); cntObs.unobserve(e.target); }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.hstat-num[data-target]').forEach(el => cntObs.observe(el));

/* ── PROCESS LINE ANIMATION ─────────────────────────────── */
const lineFill = document.getElementById('processLineFill');
if (lineFill) {
  const lineObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        lineFill.style.width = '100%';
        lineObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  lineObs.observe(document.getElementById('process'));
}

/* ── CARD TILT ──────────────────────────────────────────── */
document.querySelectorAll('.work-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    card.style.transform = `perspective(700px) rotateY(${x*7}deg) rotateX(${-y*5}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ── SMOOTH SCROLL FOR ANCHOR LINKS ─────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ── MODAL DATA ─────────────────────────────────────────── */
const works = [
  {
    cat: 'eSports Платформа',
    title: 'Division eSports',
    desc: 'Платформа для проведения онлайн-турниров по киберспорту. Система динамических призовых фондов — чем больше команд, тем выше награда. Регистрация команд, расписание матчей, результаты и интеграция с Discord и Twitch.',
    meta: [{ k:'Тип',v:'Платформа + Лендинг'}],
    imgs: [
      'design/Division%20eSports/Screenshot 2026-03-30 at 21.52.59.png',
      'design/Division%20eSports/Frame%20172.jpg'
    ]
  },
  {
    cat: 'Корпоративный сайт',
    title: 'СГН БГТУ',
    desc: 'Редизайн сайта для МГТУ им. Н.Э. Баумана. Обновлённая навигация, современный светлый UI, удобный раздел для абитуриентов с информацией о поступлении, специальностях и студенческой жизни.',
    meta: [{ k:'Тип',v:'Корпоративный'}],
    imgs: [
      'design/SGN-Redesign.png',
    ]
  },
  {
    cat: 'SaaS Лендинг',
    title: 'SellShine',
    desc: 'Лендинг для платформы, которая соединяет селлеров Wildberries с блогерами. Тёмная тема с убедительной подачей ключевых метрик: 80% продавцов отмечают рост продаж, 60% экономят время на поиске блогеров. Включает блок тарифов и форму заявки.',
    meta: [{ k:'Тип',v:'SaaS Лендинг'}],
    imgs: []
  },
  {
    cat: 'Лендинг',
    title: 'WhyCode',
    desc: 'Сайт для разработчиков по подготовке к собеседованиям. Яркая тёмная тема с оранжевыми акцентами, чёткая структура: преимущества, как это работает, тарифы и FAQ.',
    meta: [{ k:'Тип',v:'Лендинг'}],
    imgs: [
      'design/WhyCode.png',
    ]
  },
  {
    cat: 'Веб-приложение',
    title: 'Tantalum',
    desc: 'Дашборд для управления серверами: мониторинг статуса Docker-контейнеров, push-уведомления о сбоях, быстрый доступ к Repository, Grafana и Sentry. Тёмный интерфейс с минималистичным UX — всё самое важное на одном экране.',
    meta: [{ k:'Тип',v:'Веб-приложение'}],
    imgs: [
      'design/Tantalum/Screenshot%202026-03-30%20at%2021.49.51.png',
      'design/Tantalum/Screenshot%202026-03-30%20at%2021.50.09.png'
    ]
  }
];

/* ── MODAL LOGIC ────────────────────────────────────────── */
const backdrop = document.getElementById('modalBackdrop');
const panel    = document.getElementById('modalPanel');

function openModal(idx) {
  const w = works[idx];
  document.getElementById('mCat').textContent   = w.cat;
  document.getElementById('mTitle').textContent = w.title;
  document.getElementById('mDesc').textContent  = w.desc;
  document.getElementById('mMeta').innerHTML = w.meta.map(m =>
    `<div><div class="modal-meta-key">${m.k}</div><div class="modal-meta-val">${m.v}</div></div>`
  ).join('');
  document.getElementById('mGallery').innerHTML = w.imgs.map(src =>
    `<img src="${src}" alt="${w.title}" loading="lazy">`
  ).join('');
  backdrop.classList.add('open');
  panel.classList.add('open');
  document.body.style.overflow = 'hidden';
  panel.scrollTop = 0;
}

function closeModal() {
  backdrop.classList.remove('open');
  panel.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.work-card').forEach(card => {
  card.addEventListener('click', () => openModal(parseInt(card.dataset.idx, 10)));
});
backdrop.addEventListener('click', closeModal);
document.getElementById('modalClose').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
