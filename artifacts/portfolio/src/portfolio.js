/* ══════════════════════════════════════════
   PORTFOLIO MAIN JS
══════════════════════════════════════════ */

/* ── Background Canvas ─────────────────── */
export function initBgCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLS = 30, ROWS = 20;
  const dots = [];
  for (let i = 0; i < COLS; i++) {
    for (let j = 0; j < ROWS; j++) {
      dots.push({
        x: (i / COLS) * window.innerWidth + Math.random() * 30,
        y: (j / ROWS) * window.innerHeight + Math.random() * 30,
        r: Math.random() * 1.2 + 0.3,
        a: Math.random(),
        speed: Math.random() * 0.004 + 0.001,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dots.forEach(d => {
      const alpha = 0.04 + 0.06 * Math.sin(t * d.speed + d.phase);
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(96,165,250,${alpha})`;
      ctx.fill();
    });

    // grid lines
    ctx.strokeStyle = 'rgba(37,99,235,0.03)';
    ctx.lineWidth = 1;
    const gx = canvas.width / 16;
    const gy = canvas.height / 10;
    for (let i = 0; i <= 16; i++) {
      ctx.beginPath();
      ctx.moveTo(i * gx, 0);
      ctx.lineTo(i * gx, canvas.height);
      ctx.stroke();
    }
    for (let j = 0; j <= 10; j++) {
      ctx.beginPath();
      ctx.moveTo(0, j * gy);
      ctx.lineTo(canvas.width, j * gy);
      ctx.stroke();
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* ── Header Slim on Scroll ─────────────── */
export function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('slim', window.scrollY > 60);
  });
}

/* ── Hamburger Menu ────────────────────── */
export function initHamburger() {
  const btn = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    nav.classList.toggle('open');
  });
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('active');
      nav.classList.remove('open');
    });
  });
}

/* ── Active Nav on Scroll ──────────────── */
export function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`);
        });
      }
    });
  }, { rootMargin: '-50% 0px -50% 0px' });
  sections.forEach(s => observer.observe(s));
}

/* ── Typewriter Effect ─────────────────── */
export function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const roles = [
    'Software Engineering Student',
    'Flutter Developer',
    'Web Developer',
    'UI/UX Enthusiast',
  ];
  let ri = 0, ci = 0, deleting = false;

  function tick() {
    const word = roles[ri];
    el.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
    let delay = deleting ? 50 : 100;
    if (!deleting && ci > word.length) { delay = 1800; deleting = true; }
    else if (deleting && ci < 0) { deleting = false; ci = 0; ri = (ri + 1) % roles.length; delay = 400; }
    setTimeout(tick, delay);
  }
  setTimeout(tick, 600);
}

/* ── Scroll Animations ─────────────────── */
export function initScrollAnimations() {
  const items = document.querySelectorAll('[data-anim]');
  items.forEach(el => {
    const delay = parseInt(el.dataset.delay || '0');
    el.style.transitionDelay = `${delay}ms`;
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => observer.observe(el));
}

/* ── Tool Tabs Filter ──────────────────── */
export function initToolTabs() {
  const tabs = document.querySelectorAll('.tool-tab');
  const groups = document.querySelectorAll('.tool-group');
  const pills = document.querySelectorAll('.tool-pill');
  const labels = document.querySelectorAll('.tool-cat-label');

  function showAll() {
    groups.forEach(g => g.style.display = 'block');
    animatePills();
  }

  function filterCat(cat) {
    groups.forEach(g => {
      g.style.display = g.dataset.group === cat ? 'block' : 'none';
    });
    animatePills();
  }

  function animatePills() {
    pills.forEach(p => p.classList.remove('show'));
    labels.forEach(l => l.classList.remove('show'));
    setTimeout(() => {
      document.querySelectorAll('.tool-group:not([style*="none"]) .tool-cat-label').forEach(l => l.classList.add('show'));
      document.querySelectorAll('.tool-group:not([style*="none"]) .tool-pill').forEach((p, i) => {
        setTimeout(() => p.classList.add('show'), i * 80);
      });
    }, 50);
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.cat;
      cat === 'all' ? showAll() : filterCat(cat);
    });
  });

  // initial show
  const toolStage = document.getElementById('tool-stage');
  if (toolStage) {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        animatePills();
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(toolStage);
  }
}

/* ── Bootstrap All ─────────────────────── */
export function initPortfolio() {
  initBgCanvas();
  initHeader();
  initHamburger();
  initActiveNav();
  initTypewriter();
  initScrollAnimations();
  initToolTabs();
}
