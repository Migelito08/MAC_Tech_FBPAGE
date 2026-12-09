/* =========================================================
   MAC Tech — Calm, Refined Interactive Effects & App Logic
   Compatible with Phone, iPad/Tablet, Laptop & Desktop PC
   ========================================================= */

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Helper: Floating Toast Notification */
const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3600);
}

/* 1. Calm, Readable Typing Effect */
const phrases = [
  "Custom System Development",
  "POS, Inventory & Booking Systems",
  "Web Apps & Capstone Projects",
  "Computer Repair & Networking",
  "Presyong Kaibigan, Serbisyong Dekalidad"
];
const typedEl = document.getElementById('typed');
let pi = 0, ci = 0, del = false;
(function type() {
  const word = phrases[pi];
  typedEl.textContent = word.slice(0, ci);
  if (!del && ci < word.length) {
    ci++;
    setTimeout(type, 88);
  } else if (!del) {
    del = true;
    setTimeout(type, 2400);
  } else if (ci > 0) {
    ci--;
    setTimeout(type, 44);
  } else {
    del = false;
    pi = (pi + 1) % phrases.length;
    setTimeout(type, 480);
  }
})();

/* 2. Calm Interactive Cyber Particle Network + Occasional Gentle Data Pulse */
const cv = document.getElementById('particles');
const ctx = cv.getContext('2d');
let W, H, pts = [], pulses = [];
const mouse = { x: -999, y: -999 };

function resizeCanvas() {
  W = cv.width = innerWidth;
  H = cv.height = innerHeight;
  const mobile = W < 640;
  const tablet = W >= 640 && W < 1024;
  const cap = mobile ? 32 : (tablet ? 54 : 82);
  const density = mobile ? 26000 : (tablet ? 21000 : 18000);
  const count = reducedMotion ? 16 : Math.min(cap, Math.floor((W * H) / density));

  pts = Array.from({ length: count }, (_, idx) => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.16,
    vy: (Math.random() - 0.5) * 0.16,
    r: Math.random() * 1.7 + 0.7,
    phase: Math.random() * Math.PI * 2,
    hue: idx % 3 === 0 ? '52,211,153' : '56,189,248'
  }));
}
resizeCanvas();
addEventListener('resize', resizeCanvas);

if (canHover) {
  addEventListener('pointermove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  addEventListener('pointerleave', () => {
    mouse.x = -999;
    mouse.y = -999;
  });
}

let lastT = performance.now();
let pulseCooldown = 0;

(function loop(now) {
  now = now || performance.now();
  const dt = Math.min((now - lastT) / 16.667, 2.5);
  lastT = now;
  ctx.clearRect(0, 0, W, H);

  for (const p of pts) {
    if (!reducedMotion) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.phase += 0.012 * dt;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    }
    const alpha = 0.38 + Math.sin(p.phase) * 0.18;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.hue}, ${alpha.toFixed(2)})`;
    ctx.fill();
  }

  // Calm node connections
  const maxDistSq = W < 640 ? 10500 : 14500;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const a = pts[i], b = pts[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      const d = dx * dx + dy * dy;
      if (d < maxDistSq) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(56,189,248,${(0.11 * (1 - d / maxDistSq)).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();

        // Spawn a slow traveling data pulse occasionally
        if (!reducedMotion && pulses.length < 3 && pulseCooldown <= 0 && Math.random() < 0.002) {
          pulses.push({ a, b, t: 0, speed: 0.0065 });
          pulseCooldown = 140;
        }
      }
    }
  }
  if (pulseCooldown > 0) pulseCooldown -= dt;

  // Render slow traveling data pulses along edges
  for (let i = pulses.length - 1; i >= 0; i--) {
    const pl = pulses[i];
    pl.t += pl.speed * dt;
    if (pl.t >= 1) {
      pulses.splice(i, 1);
      continue;
    }
    const px = pl.a.x + (pl.b.x - pl.a.x) * pl.t;
    const py = pl.a.y + (pl.b.y - pl.a.y) * pl.t;
    const glow = Math.sin(pl.t * Math.PI);
    ctx.beginPath();
    ctx.arc(px, py, 2.3, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(52, 211, 153, ${(0.85 * glow).toFixed(2)})`;
    ctx.fill();
  }

  // Gentle cursor link (desktop only)
  if (canHover && mouse.x > -100) {
    for (const p of pts) {
      const dx = p.x - mouse.x, dy = p.y - mouse.y;
      const d = dx * dx + dy * dy;
      if (d < 21000) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(52,211,153,${(0.2 * (1 - d / 21000)).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(loop);
})();

/* 3. Smooth Ambient Cursor Aura (Desktop Hover Devices Only) */
const cursorAura = document.getElementById('cursorAura');
if (canHover && !reducedMotion && cursorAura) {
  let ax = innerWidth / 2, ay = innerHeight / 2;
  let tx = ax, ty = ay;

  addEventListener('pointermove', e => {
    document.body.classList.add('pointer-active');
    tx = e.clientX;
    ty = e.clientY;
  });
  addEventListener('pointerleave', () => {
    document.body.classList.remove('pointer-active');
  });

  (function moveAura() {
    ax += (tx - ax) * 0.075;
    ay += (ty - ay) * 0.075;
    cursorAura.style.transform = `translate3d(${ax - 260}px, ${ay - 260}px, 0)`;
    requestAnimationFrame(moveAura);
  })();
}

/* 4. Scroll Progress, Navbar Glass & Back-to-Top */
const nav = document.getElementById('nav');
const prog = document.getElementById('progress');
const toTop = document.getElementById('toTop');

addEventListener('scroll', () => {
  const t = document.documentElement.scrollTop;
  const h = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  prog.style.width = (t / h) * 100 + '%';
  nav.classList.toggle('scrolled', t > 40);
  toTop.classList.toggle('show', t > 480);
}, { passive: true });
toTop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

/* 5. Mobile & iPad Drawer Navigation */
const burger = document.getElementById('burger');
const links = document.getElementById('navLinks');

function closeMenu() {
  burger.classList.remove('open');
  links.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
burger.setAttribute('aria-expanded', 'false');
burger.onclick = () => {
  const open = burger.classList.toggle('open');
  links.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
};
links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
addEventListener('keydown', e => {
  if (e.key === 'Escape' && links.classList.contains('open')) closeMenu();
});
addEventListener('resize', () => {
  if (innerWidth > 960 && links.classList.contains('open')) closeMenu();
});

/* 6. Staggered Scroll Reveal Observer */
document.querySelectorAll('.svc-grid, .why-grid, .process-grid, .faq-list').forEach(grid => {
  grid.querySelectorAll('.reveal').forEach((item, idx) => {
    item.style.setProperty('--delay', `${Math.min(idx, 5) * 85}ms`);
  });
});

function revealInView() {
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.98 && r.bottom > 0) {
      el.classList.add('visible');
    }
  });
}

const revealIO = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.02, rootMargin: '0px 0px -24px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealIO.observe(el));

addEventListener('load', revealInView);
addEventListener('hashchange', () => setTimeout(revealInView, 80));
addEventListener('scroll', revealInView, { passive: true });
revealInView();

/* 7. Active Navigation Link on Scroll */
const sections = document.querySelectorAll('section[id]');
const navIO = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -48% 0px' });
sections.forEach(s => navIO.observe(s));

/* 8. Smooth Animated Counters */
const counterIO = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const end = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const t0 = performance.now();
    const dur = 1800;
    (function tick(t) {
      const p = Math.min((t - t0) / dur, 1);
      const v = end * (1 - Math.pow(1 - p, 3));
      el.textContent = Math.round(v) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = end + suffix;
    })(t0);
    counterIO.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

/* 9. Interactive Click Ripple on Buttons & Pills */
document.addEventListener('click', e => {
  const target = e.target.closest('.btn, .sys-tab, .filter-btn, .opt-pill');
  if (!target || reducedMotion) return;
  const r = target.getBoundingClientRect();
  const size = Math.max(r.width, r.height);
  const ring = document.createElement('span');
  ring.className = 'ripple-ring';
  ring.style.width = ring.style.height = size + 'px';
  ring.style.left = (e.clientX - r.left - size / 2) + 'px';
  ring.style.top = (e.clientY - r.top - size / 2) + 'px';
  target.appendChild(ring);
  setTimeout(() => ring.remove(), 780);
});

/* 10. Subtle Magnetic Pull on Primary Buttons & FABs (Desktop Only) */
if (canHover && !reducedMotion) {
  document.querySelectorAll('.btn.primary, .fab').forEach(btn => {
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 7;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * 5;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px, 0)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

/* 11. Flagship Custom System Development Interactive Showcase */
const systemCatalog = {
  pos: {
    quoteVal: "Custom System Development",
    quoteNote: "Interesado po ako sa POS & Inventory Management System.",
    title: "POS & Inventory Management System",
    lead: "Real-time sales tracking, automatic stock deduction, low-stock alerts, and instant daily/monthly profit reports — designed for speed at the counter.",
    features: [
      "Fast Cashier & Barcode POS",
      "Real-Time Stock & Low-Stock Alerts",
      "Printable Receipts & Sales Reports",
      "Role-Based Admin & Staff Login"
    ],
    ideal: "<strong>Ideal for:</strong> Retail shops, mini-marts, pharmacies, hardware stores, milk tea / cafes, and wholesalers.",
    url: "mactech-pos.local/dashboard",
    metrics: [
      { label: "Today's Sales", value: "₱24,850", sub: "▲ +18.4%" },
      { label: "Items Sold", value: "142", sub: "Active POS" },
      { label: "Low Stock", value: "3 Alerts", sub: "Auto-Tracked" }
    ],
    chartTitle: "Weekly Revenue Analytics",
    bars: [48, 64, 56, 82, 74, 95, 88],
    rows: [
      { left: "INV-2048 · Receipt Printed", tag: "₱1,450 · PAID" },
      { left: "Stock Updated · Auto-Deducted", tag: "DATABASE OK" }
    ]
  },
  booking: {
    quoteVal: "Custom System Development",
    quoteNote: "Interesado po ako sa Booking & Business Management System.",
    title: "Booking, Billing & Business Management",
    lead: "Eliminate manual logbooks with online/walk-in appointment scheduling, automated billing, customer records, and SMS/email reminders.",
    features: [
      "Smart Calendar & Slot Scheduling",
      "Customer CRM & Service History",
      "Automated Billing & Payment Status",
      "Exportable Monthly Income Reports"
    ],
    ideal: "<strong>Ideal for:</strong> Dental/medical clinics, salons, resorts, water refilling stations, repair shops, and gyms.",
    url: "app.yourbusiness.ph/bookings",
    metrics: [
      { label: "Bookings Today", value: "28", sub: "94% Filled" },
      { label: "Active Clients", value: "640+", sub: "CRM Synced" },
      { label: "Pending Bills", value: "₱3,200", sub: "2 Invoices" }
    ],
    chartTitle: "Monthly Appointment Volume",
    bars: [55, 62, 78, 70, 88, 92, 96],
    rows: [
      { left: "Booking #819 · Confirmed Slot", tag: "2:00 PM · OK" },
      { left: "Invoice #412 · GCash Verified", tag: "SETTLED" }
    ]
  },
  capstone: {
    quoteVal: "Capstone / Thesis System",
    quoteNote: "Interesado po kami sa Capstone / Thesis System Development.",
    title: "School & Capstone / Thesis Systems",
    lead: "Stand out at your defense with a modern, bug-free web or desktop system — built with clean code, proper database normalization, and full walkthrough support.",
    features: [
      "Modern Responsive UI & Admin Panel",
      "Clean, Explained Source Code",
      "MySQL / Firebase Database Setup",
      "Defense Demo & Revision Support"
    ],
    ideal: "<strong>Ideal for:</strong> BSIT / BSCS students, school enrollment portals, attendance/QR systems, and grading systems.",
    url: "capstone-portal.edu.ph/admin",
    metrics: [
      { label: "System Modules", value: "12 Ready", sub: "QA Tested" },
      { label: "User Roles", value: "Admin / User", sub: "Secured Auth" },
      { label: "Defense Ready", value: "100%", sub: "With Walkthrough" }
    ],
    chartTitle: "Sprint Completion & QA Coverage",
    bars: [60, 72, 80, 86, 92, 98, 100],
    rows: [
      { left: "QR Attendance Module · Live Scan", tag: "TEST PASSED" },
      { left: "PDF Report Generator · Export", tag: "READY" }
    ]
  },
  webapp: {
    quoteVal: "Website / Landing Page",
    quoteNote: "Interesado po ako magpagawa ng Custom Web App / Business Website.",
    title: "Custom Web Apps & Business Websites",
    lead: "Turn visitors into customers with a lightning-fast, mobile-friendly website or full-stack web application hosted online and customized for your brand.",
    features: [
      "High-Converting Modern UI/UX",
      "Mobile-First & SEO Optimized",
      "Admin CMS & Inquiry Integration",
      "Fast Hosting & Domain Setup"
    ],
    ideal: "<strong>Ideal for:</strong> Local businesses, startups, agencies, portfolios, product catalogs, and online ordering portals.",
    url: "https://yourbrand.com",
    metrics: [
      { label: "Page Speed", value: "99/100", sub: "Ultra Fast" },
      { label: "Mobile Ready", value: "100%", sub: "Responsive" },
      { label: "Uptime SLA", value: "99.9%", sub: "Cloud Ready" }
    ],
    chartTitle: "Visitor & Inquiry Growth",
    bars: [35, 50, 62, 75, 84, 90, 98],
    rows: [
      { left: "SSL Certificate & SEO Meta", tag: "VERIFIED" },
      { left: "New Client Inquiry · Messenger", tag: "INSTANT" }
    ]
  }
};

let currentSysKey = 'pos';
const sysShowcase = document.getElementById('sysShowcase');
const sysTabs = document.querySelectorAll('.sys-tab');
const sysTitle = document.getElementById('sysTitle');
const sysLead = document.getElementById('sysLead');
const sysFeatures = document.getElementById('sysFeatures');
const sysIdeal = document.getElementById('sysIdeal');
const mockUrl = document.getElementById('mockUrl');
const mockMetrics = document.getElementById('mockMetrics');
const mockChartTitle = document.getElementById('mockChartTitle');
const mockBars = document.getElementById('mockBars');
const mockRows = document.getElementById('mockRows');

function renderSystemTab(key) {
  const data = systemCatalog[key];
  if (!data || key === currentSysKey) return;
  currentSysKey = key;

  sysTabs.forEach(btn => {
    const active = btn.dataset.sys === key;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  if (sysShowcase) sysShowcase.classList.add('switching');
  setTimeout(() => {
    sysTitle.textContent = data.title;
    sysLead.textContent = data.lead;
    sysFeatures.innerHTML = data.features
      .map(f => `<li><span class="chk">✓</span> ${f}</li>`)
      .join('');
    sysIdeal.innerHTML = data.ideal;
    mockUrl.textContent = data.url;
    mockChartTitle.textContent = data.chartTitle;

    mockMetrics.innerHTML = data.metrics
      .map(m => `<div class="mock-metric"><small>${m.label}</small><b>${m.value}</b><span>${m.sub}</span></div>`)
      .join('');

    const barEls = mockBars.querySelectorAll('.mock-bar-col');
    data.bars.forEach((pct, i) => {
      if (barEls[i]) barEls[i].style.height = pct + '%';
    });

    mockRows.innerHTML = data.rows
      .map(r => `<div class="mock-row"><strong>${r.left}</strong><span class="tag">${r.tag}</span></div>`)
      .join('');

    if (sysShowcase) sysShowcase.classList.remove('switching');
  }, 160);
}

sysTabs.forEach(tab => {
  tab.addEventListener('click', () => renderSystemTab(tab.dataset.sys));
});

/* 12. Services Category Filter */
const filterBtns = document.querySelectorAll('.filter-btn');
const svcCards = document.querySelectorAll('.svc-grid .svc');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.toggle('active', b === btn));
    svcCards.forEach(card => {
      const show = cat === 'all' || card.dataset.cat === cat;
      card.classList.toggle('hidden', !show);
      if (show) card.classList.add('visible');
    });
  });
});

/* 13. Interactive Quote / Inquiry Builder */
const state = {
  service: "Custom System Development",
  urgency: "As soon as possible (Urgent)",
  name: "",
  details: ""
};

const qServicePills = document.getElementById('qServicePills');
const qUrgencyPills = document.getElementById('qUrgencyPills');
const qName = document.getElementById('qName');
const qDetails = document.getElementById('qDetails');
const previewMsg = document.getElementById('previewMsg');
const sendEmailBtn = document.getElementById('sendEmailBtn');
const copyAndFbBtn = document.getElementById('copyAndFbBtn');
const copyOnlyBtn = document.getElementById('copyOnlyBtn');
const copyFeedback = document.getElementById('copyFeedback');

function buildMessage() {
  const greeting = state.name.trim() ? `Hi MAC Tech! Ako po si ${state.name.trim()}.` : "Hi MAC Tech!";
  const detailLine = state.details.trim()
    ? state.details.trim()
    : "(Magpapagawa / magpapa-quote po sana — pwede po natin pag-usapan ang details?)";

  return `${greeting}\n\n` +
    `📌 Service: ${state.service}\n` +
    `⏱️ Timeline: ${state.urgency}\n` +
    `📝 Details: ${detailLine}\n\n` +
    `Salamat po!`;
}

function updateQuotePreview() {
  const msg = buildMessage();
  previewMsg.textContent = msg;
  const subject = encodeURIComponent(`MAC Tech Inquiry: ${state.service}`);
  const body = encodeURIComponent(msg);
  sendEmailBtn.href = `mailto:miguelandrewcapiral730@gmail.com?subject=${subject}&body=${body}`;
}

function selectServicePill(val, note) {
  state.service = val;
  qServicePills.querySelectorAll('.opt-pill').forEach(p => {
    p.classList.toggle('active', p.dataset.val === val);
  });
  if (note && !qDetails.value.trim()) {
    qDetails.value = note;
    state.details = note;
  }
  updateQuotePreview();
}

qServicePills.addEventListener('click', e => {
  const btn = e.target.closest('.opt-pill');
  if (!btn) return;
  selectServicePill(btn.dataset.val);
});

qUrgencyPills.addEventListener('click', e => {
  const btn = e.target.closest('.opt-pill');
  if (!btn) return;
  state.urgency = btn.dataset.val;
  qUrgencyPills.querySelectorAll('.opt-pill').forEach(p => p.classList.toggle('active', p === btn));
  updateQuotePreview();
});

qName.addEventListener('input', () => {
  state.name = qName.value;
  updateQuotePreview();
});
qDetails.addEventListener('input', () => {
  state.details = qDetails.value;
  updateQuotePreview();
});

async function copyMessage() {
  const msg = buildMessage();
  try {
    await navigator.clipboard.writeText(msg);
    copyFeedback.textContent = "✅ Message copied! Paste it in Facebook Messenger.";
    showToast("✅ Message copied! Ready to paste in Messenger.");
  } catch {
    copyFeedback.textContent = "📋 Ready — select and copy the message above.";
    showToast("📋 Message ready to copy.");
  }
  setTimeout(() => { copyFeedback.textContent = ""; }, 4200);
}

copyOnlyBtn.addEventListener('click', copyMessage);
copyAndFbBtn.addEventListener('click', async () => {
  await copyMessage();
  window.open("https://www.facebook.com/profile.php?id=61580406232498", "_blank", "noopener");
});

document.getElementById('inquireThisSys').addEventListener('click', () => {
  const data = systemCatalog[currentSysKey];
  selectServicePill(data.quoteVal, data.quoteNote);
});
document.getElementById('jumpToSystemQuote').addEventListener('click', () => {
  selectServicePill("Custom System Development");
});
document.querySelectorAll('.quick-quote').forEach(link => {
  link.addEventListener('click', () => {
    selectServicePill(link.dataset.pick);
  });
});

updateQuotePreview();

/* 14. FAQ Accordion */
document.querySelectorAll('.faq-q').forEach(btn => {
  const item = btn.parentElement;
  btn.setAttribute('aria-expanded', String(item.classList.contains('open')));
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('open');
      const q = i.querySelector('.faq-q');
      if (q) q.setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

/* 15. Gentle Cursor Spotlight + Subtle 3D Tilt (Desktop Hover Only) */
if (canHover && !reducedMotion) {
  document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');

      if (card.classList.contains('svc') || card.classList.contains('why')) {
        const rx = ((y / r.height) - 0.5) * -3.2;
        const ry = ((x / r.width) - 0.5) * 3.2;
        card.style.transform = `translateY(-5px) perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

/* 16. Calm Confetti Burst on Brand Avatar Click */
function confetti(x, y) {
  const colors = ['#38bdf8', '#34d399', '#818cf8', '#f472b6', '#fbbf24'];
  for (let i = 0; i < 34; i++) {
    const el = document.createElement('div');
    const size = 5 + Math.random() * 6;
    el.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${size}px;height:${size}px;z-index:2000;pointer-events:none;border-radius:${Math.random() > 0.5 ? '50%' : '2px'};background:${colors[i % colors.length]}`;
    document.body.appendChild(el);
    const ang = Math.random() * Math.PI * 2;
    const v = 2.6 + Math.random() * 4.5;
    let vx = Math.cos(ang) * v;
    let vy = Math.sin(ang) * v - 3.2;
    let px = x, py = y, rot = 0, life = 0, pt = performance.now();
    (function fall(now) {
      now = now || performance.now();
      const dt = Math.min((now - pt) / 16.667, 2.5);
      pt = now;
      vy += 0.13 * dt;
      px += vx * dt;
      py += vy * dt;
      rot += vx * 2.5 * dt;
      life += dt;
      el.style.transform = `translate(${px - x}px,${py - y}px) rotate(${rot}deg)`;
      el.style.opacity = Math.max(0, 1 - life / 95);
      if (life < 95) requestAnimationFrame(fall);
      else el.remove();
    })();
  }
}
document.getElementById('brandRing').addEventListener('click', e => {
  confetti(e.clientX, e.clientY);
  showToast("✨ Welcome to MAC Tech — Let's build your system!");
});
