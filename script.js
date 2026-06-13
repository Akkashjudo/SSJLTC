/* ============================================
   SSJLTC — Premium Interactions
   ============================================ */

(() => {
  'use strict';

  /* ---------- Year ---------- */
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Header scroll ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('primaryNav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          // small stagger when several reveal at once
          const delay = Math.min(i, 6) * 60;
          setTimeout(() => e.target.classList.add('in'), delay);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(el => io.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add('in'));
  }

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10);
    if (isNaN(target)) return;
    const raw = el.textContent.trim();
    const suffix = raw.replace(/[\d,]/g, '').trim(); // keep +/year text
    const isYear = target >= 1900 && target <= 2100;
    const duration = isYear ? 1200 : 1600;
    const start = performance.now();
    const from = isYear ? target - 8 : 0;
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(from + (target - from) * eased);
      el.textContent = isYear ? String(val) : val + (suffix || '');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && counters.length) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCount(e.target);
          co.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => co.observe(c));
  }

  /* ---------- Gallery ---------- */
  const galleryGrid = document.getElementById('galleryGrid');
  if (galleryGrid) {
    // 32 gallery images stored as assets/gallery-NN.jpg
    const candidates = [];
    for (let i = 1; i <= 32; i++) {
      candidates.push(`gallery-${String(i).padStart(2, '0')}.jpg`);
    }

    const frag = document.createDocumentFragment();
    candidates.forEach((file, idx) => {
      const link = document.createElement('a');
      link.href = `assets/${file}`;
      link.className = 'gallery-item';
      link.setAttribute('data-index', idx);
      const img = document.createElement('img');
      img.src = `assets/${file}`;
      img.alt = `SSJLTC moment ${idx + 1}`;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => {
        link.style.display = 'none';
      });
      link.appendChild(img);
      frag.appendChild(link);
    });
    galleryGrid.appendChild(frag);

    /* ---------- Lightbox ---------- */
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lbImg');
    const lbClose = document.getElementById('lbClose');
    const lbPrev = document.getElementById('lbPrev');
    const lbNext = document.getElementById('lbNext');
    let current = 0;
    const items = () => galleryGrid.querySelectorAll('a.gallery-item');

    const openLB = (idx) => {
      const arr = items();
      if (!arr.length) return;
      current = (idx + arr.length) % arr.length;
      lbImg.src = arr[current].href;
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
    const closeLB = () => {
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      lbImg.src = '';
    };

    galleryGrid.addEventListener('click', (e) => {
      const a = e.target.closest('a.gallery-item');
      if (!a) return;
      e.preventDefault();
      const idx = parseInt(a.dataset.index, 10);
      openLB(idx);
    });
    if (lbClose) lbClose.addEventListener('click', closeLB);
    if (lbPrev) lbPrev.addEventListener('click', () => openLB(current - 1));
    if (lbNext) lbNext.addEventListener('click', () => openLB(current + 1));
    if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeLB(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLB();
      if (e.key === 'ArrowLeft') openLB(current - 1);
      if (e.key === 'ArrowRight') openLB(current + 1);
    });
  }

  /* ---------- Enquiry Form → WhatsApp ---------- */
  const form = document.getElementById('enquireForm');
  const toast = document.getElementById('toast');
  const showToast = (msg) => {
    if (!toast) return;
    toast.querySelector('span').textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = (fd.get('name') || '').toString().trim();
      const phone = (fd.get('phone') || '').toString().trim();
      const email = (fd.get('email') || '').toString().trim();
      const city = (fd.get('city') || '').toString().trim();
      const service = (fd.get('service') || '').toString().trim();
      const level = (fd.get('level') || '').toString().trim();
      const message = (fd.get('message') || '').toString().trim();

      // Validate required fields
      if (!name || !phone || !service) {
        showToast('Please fill name, phone, and service.');
        // highlight first empty required
        ['fName', 'fPhone', 'fService'].forEach(id => {
          const f = document.getElementById(id);
          if (f && !f.value.trim()) {
            f.focus();
            f.style.borderColor = '#e23046';
            setTimeout(() => { f.style.borderColor = ''; }, 1800);
          }
        });
        return;
      }

      const text =
`Hello SSJLTC, I want to enquire.

Name: ${name}
Phone: ${phone}
Email: ${email || '-'}
City: ${city || '-'}
Interested Service: ${service}
Preferred Level: ${level || '-'}
Message: ${message || '-'}`;

      const url = `https://api.whatsapp.com/send?phone=919626642191&text=${encodeURIComponent(text)}`;
      showToast('Redirecting to WhatsApp…');
      setTimeout(() => {
        window.open(url, '_blank', 'noopener');
        form.reset();
      }, 400);
    });
  }

  /* ---------- Smooth scroll for anchor links (offset header) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const headerH = (header?.offsetHeight || 0) + 8;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------- Subtle parallax for hero cards ---------- */
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual && window.matchMedia('(min-width:1100px)').matches) {
    heroVisual.addEventListener('mousemove', (e) => {
      const r = heroVisual.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      const main = heroVisual.querySelector('.hero-card-main');
      const stat = heroVisual.querySelector('.hero-card-stat');
      const mini = heroVisual.querySelector('.hero-card-mini');
      if (main) main.style.transform = `translate(${x * 6}px, ${y * 6}px)`;
      if (stat) stat.style.transform = `translate(${x * -12}px, ${y * -8}px)`;
      if (mini) mini.style.transform = `translate(${x * 10}px, ${y * -10}px)`;
    });
    heroVisual.addEventListener('mouseleave', () => {
      heroVisual.querySelectorAll('.hero-card').forEach(c => c.style.transform = '');
    });
  }
})();
