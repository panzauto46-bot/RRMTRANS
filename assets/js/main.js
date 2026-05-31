(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

  gsap.registerPlugin(ScrollTrigger);

  /* ═══════════════════════════════════════════
     0. PRELOADER
     ═══════════════════════════════════════════ */
  window.addEventListener('load', () => {
    setTimeout(() => document.body.classList.add('loaded'), 800);
  });

  /* ═══════════════════════════════════════════
     1. SCROLL PROGRESS BAR
     ═══════════════════════════════════════════ */
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.prepend(progressBar);

  gsap.to(progressBar, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3
    }
  });

  /* ═══════════════════════════════════════════
     2. CUSTOM CURSOR (desktop only)
     ═══════════════════════════════════════════ */
  const cur = document.getElementById('cur');
  const curR = document.getElementById('curR');
  let mx = 0, my = 0, rx = 0, ry = 0;

  if (!isCoarsePointer) {
    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      gsap.to(cur, { x: mx, y: my, duration: 0.08 });
    });

    (function loop() {
      rx += (mx - rx) * 0.11;
      ry += (my - ry) * 0.11;
      gsap.set(curR, { x: rx, y: ry });
      requestAnimationFrame(loop);
    })();

    /* Cursor hover states on interactive elements */
    document.querySelectorAll('a, button, .car-card, .feat, .tcard, .step').forEach(el => {
      el.addEventListener('mouseenter', () => {
        gsap.to(curR, { scale: 2.2, opacity: 0.25, duration: 0.3 });
        gsap.to(cur, { scale: 0.4, duration: 0.3 });
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(curR, { scale: 1, opacity: 0.6, duration: 0.3 });
        gsap.to(cur, { scale: 1, duration: 0.3 });
      });
    });
  }

  /* ═══════════════════════════════════════════
     3. NAV — SCROLL STATE + ACTIVE LINK SPY
     ═══════════════════════════════════════════ */
  const nav = document.getElementById('nav');
  const sections = document.querySelectorAll('section[id], .testi-sec[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  function updateNav() {
    nav.classList.toggle('solid', scrollY > 60);

    /* Highlight active nav link based on scroll position */
    let current = '';
    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop - 200) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', updateNav, { passive: true });

  /* ═══════════════════════════════════════════
     3b. HAMBURGER MENU (mobile)
     ═══════════════════════════════════════════ */
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('navLinks');
  if (hamburger && navLinksEl) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinksEl.classList.toggle('open');
    });
    navLinksEl.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinksEl.classList.remove('open');
      });
    });
  }

  /* ═══════════════════════════════════════════
     4. MAGNETIC BUTTONS (desktop only)
        Buttons subtly follow cursor on hover
     ═══════════════════════════════════════════ */
  if (!isCoarsePointer) {
    document.querySelectorAll('.btn, .ccta, .nav-cta').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const dx = e.clientX - rect.left - rect.width / 2;
        const dy = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, { x: dx * 0.18, y: dy * 0.18, duration: 0.3, ease: 'power2.out' });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
      });
    });
  }

  /* ═══════════════════════════════════════════
     5. 3D CARD TILT (desktop only)
        Cards tilt based on cursor position
     ═══════════════════════════════════════════ */
  if (!isCoarsePointer) {
    document.querySelectorAll('.car-card, .tcard').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const cx = (e.clientX - rect.left) / rect.width - 0.5;
        const cy = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(card, {
          rotateY: cx * 6,
          rotateX: -cy * 6,
          duration: 0.4,
          ease: 'power2.out',
          transformPerspective: 800
        });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          rotateY: 0, rotateX: 0,
          duration: 0.6, ease: 'power2.out'
        });
      });
    });
  }

  /* ═══════════════════════════════════════════
     6. HERO COPY HOVER (desktop only)
        Info box lifts and glows on hover
     ═══════════════════════════════════════════ */
  const heroCopy = document.querySelector('.hero-copy');
  if (heroCopy && !isCoarsePointer) {
    heroCopy.addEventListener('mouseenter', () => {
      gsap.to(heroCopy, {
        y: -4,
        boxShadow: '0 28px 70px rgba(47,128,237,.14)',
        borderColor: 'rgba(47,128,237,.28)',
        duration: 0.35,
        ease: 'power2.out'
      });
    });
    heroCopy.addEventListener('mouseleave', () => {
      gsap.to(heroCopy, {
        y: 0,
        boxShadow: '0 24px 60px rgba(47,128,237,.08)',
        borderColor: 'rgba(47,128,237,.12)',
        duration: 0.35,
        ease: 'power2.out'
      });
    });
  }

  /* ═══════════════════════════════════════════
     REDUCED MOTION — show everything, skip anims
     ═══════════════════════════════════════════ */
  if (prefersReducedMotion) {
    document.querySelectorAll(
      '.sec-head,.car-card,.feat,.step,.tcard,' +
      '.cta-title,.cta-sub,.cta-action,.badge,' +
      '#hsub,#hbtns,#scrhint,.hero-point,.hero-lead,#hbrand'
    ).forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    document.querySelectorAll('#l1,#l2,#l3').forEach(el => {
      el.style.transform = 'translateY(0)';
    });
    return; /* bail — no scroll animations */
  }

  /* ═══════════════════════════════════════════════
     ░░ ALL GSAP SCROLL ANIMATIONS BELOW ░░
     ═══════════════════════════════════════════════ */

  /* ── 7. HERO ENTRANCE SEQUENCE ── */
  gsap.set(['#l1', '#l2', '#l3'], { y: '112%' });
  gsap.set(['#hsub', '#hbtns', '.badge', '#scrhint'], { opacity: 0, y: 20 });
  gsap.set(['.hero-lead', '.hero-sub', '.hero-point'], { opacity: 0, y: 18 });
  gsap.set('#hbrand', { opacity: 0, x: 28 });

  const heroTL = gsap.timeline({ delay: 0.25 });
  heroTL
    .to('.badge', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
    .to(['#l1', '#l2', '#l3'], { y: 0, duration: 1.1, stagger: 0.14, ease: 'power4.out' }, '-=.2')
    .to('#hsub', { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' }, '-=.55')
    .to('.hero-lead', { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, '-=.35')
    .to('.hero-sub', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=.4')
    .to('.hero-point', { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'back.out(1.4)' }, '-=.35')
    .to('#hbtns', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=.45')
    .to('#hbrand', { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' }, '-=.65')
    .to('#scrhint', { opacity: 1, y: 0, duration: 0.5 }, '-=.3');

  /* ── 8. HERO PARALLAX LAYERS ── */
  gsap.to('.hero-copy', {
    y: -20,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
  });

  gsap.to('.hero-bg', {
    y: 80,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 }
  });

  gsap.to('#hbrand', {
    y: -40,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
  });

  gsap.to('.hero-grid', {
    opacity: 0,
    scrollTrigger: { trigger: '.hero', start: 'top top', end: '60% top', scrub: 1 }
  });

  /* ── 9. SECTION HEADERS — reveal ── */
  gsap.utils.toArray('.sec-head').forEach(header => {
    gsap.to(header, {
      opacity: 1, y: 0,
      duration: 0.85, ease: 'power3.out',
      scrollTrigger: { trigger: header, start: 'top 82%' }
    });
  });

  /* ── 10. FLEET CARDS — stagger + wheel spin ── */
  gsap.to('.car-card', {
    opacity: 1, y: 0,
    duration: 0.85, stagger: 0.15, ease: 'power3.out',
    scrollTrigger: { trigger: '.fleet-grid', start: 'top 80%' }
  });

  document.querySelectorAll('.car-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const wheelNodes = card.querySelectorAll('circle[stroke*="0.5"]');
      if (wheelNodes.length) {
        gsap.to(wheelNodes, {
          rotation: 360, transformOrigin: '50% 50%',
          duration: 0.6, ease: 'power2.out'
        });
      }

      const media = card.querySelector('.cvw svg, .cvw img');
      if (media) {
        gsap.to(media, {
          filter: 'drop-shadow(0 6px 20px rgba(47,128,237,.18))',
          duration: 0.35
        });
      }
    });
    card.addEventListener('mouseleave', () => {
      const media = card.querySelector('.cvw svg, .cvw img');
      if (media) {
        gsap.to(media, {
          filter: 'drop-shadow(0 0 0 transparent)',
          duration: 0.35
        });
      }
    });
  });

  /* ── 11. FEATURES — stagger reveal ── */
  gsap.to('.feat', {
    opacity: 1, y: 0,
    duration: 0.65, stagger: 0.12, ease: 'power3.out',
    scrollTrigger: { trigger: '.feat-grid', start: 'top 80%' }
  });

  /* ── 12. STEPS — sequential reveal ── */
  gsap.to('.step', {
    opacity: 1, y: 0,
    duration: 0.75, stagger: 0.15, ease: 'power3.out',
    scrollTrigger: { trigger: '.steps', start: 'top 80%' }
  });

  /* Step number pulse animation on scroll */
  document.querySelectorAll('.step-n').forEach((stepN, i) => {
    ScrollTrigger.create({
      trigger: stepN,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(stepN,
          { scale: 0.6, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6, delay: i * 0.15, ease: 'back.out(2)' }
        );
      }
    });
  });

  /* ── 13. TESTIMONIALS ── */
  gsap.to('.testi-sec .sec-head', {
    opacity: 1, y: 0,
    duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.testi-sec', start: 'top 80%' }
  });

  gsap.to('.tcard', {
    opacity: 1, y: 0,
    duration: 0.75, stagger: 0.15, ease: 'power3.out',
    scrollTrigger: { trigger: '.testi-grid', start: 'top 80%' }
  });

  /* Hover: avatar scale */
  document.querySelectorAll('.tcard').forEach(card => {
    const avatar = card.querySelector('.tavatar');
    if (!avatar) return;
    card.addEventListener('mouseenter', () => {
      gsap.to(avatar, { scale: 1.15, duration: 0.35, ease: 'back.out(2)' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(avatar, { scale: 1, duration: 0.3, ease: 'power2.out' });
    });
  });

  /* ── 14. CTA SECTION — dramatic entrance ── */
  const ctaTL = gsap.timeline({
    scrollTrigger: { trigger: '.cta-sec', start: 'top 78%' }
  });

  ctaTL
    .to('.cta-title', { opacity: 1, duration: 0.9, ease: 'power3.out' })
    .from('.cta-title', { letterSpacing: '18px', duration: 1.2, ease: 'power3.out' }, 0)
    .to('.cta-sub', { opacity: 1, duration: 0.7, ease: 'power3.out' }, 0.22)
    .to('.cta-action', { opacity: 1, duration: 0.6, ease: 'power3.out' }, 0.44);

  /* CTA blob parallax */
  gsap.to('.cta-blob', {
    scale: 1.3,
    scrollTrigger: { trigger: '.cta-sec', start: 'top bottom', end: 'bottom top', scrub: 1.5 }
  });

  /* ── 15. FOOTER REVEAL ── */
  gsap.from('footer > *', {
    opacity: 0, y: 20,
    duration: 0.6, stagger: 0.12, ease: 'power3.out',
    scrollTrigger: { trigger: 'footer', start: 'top 92%' }
  });

  /* ── 16. SECTION GRID PARALLAX (scrub) ── */
  gsap.utils.toArray('.fleet-grid, .feat-grid, .testi-grid, .steps').forEach(grid => {
    gsap.from(grid, {
      y: 30,
      scrollTrigger: {
        trigger: grid,
        start: 'top bottom',
        end: 'top 60%',
        scrub: 1.5
      }
    });
  });

  /* ── 17. TICKER SPEED ON SCROLL ── */
  gsap.to('.ticker-track', {
    x: -30,
    scrollTrigger: {
      trigger: '.ticker',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 2
    }
  });

  /* ── 18. FAQ ACCORDION ── */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(openItem => openItem.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
      btn.setAttribute('aria-expanded', !isOpen);
    });
  });

  gsap.to('.faq-item', {
    opacity: 1, y: 0,
    duration: 0.6, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.faq-list', start: 'top 80%' }
  });

  /* ── 19. MAP SECTION ── */
  const mapWrap = document.querySelector('.map-wrap');
  if (mapWrap) {
    gsap.from(mapWrap, {
      opacity: 0, y: 30, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: mapWrap, start: 'top 85%' }
    });
  }

  /* ── 20. BACK TO TOP ── */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    ScrollTrigger.create({
      start: 'top -400',
      onUpdate: (self) => {
        backToTop.classList.toggle('show', self.isActive);
      }
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── 21. FLOATING WHATSAPP ── */
  const fabWa = document.getElementById('fabWa');
  if (fabWa) {
    ScrollTrigger.create({
      start: 'top -300',
      onUpdate: (self) => {
        fabWa.classList.toggle('show', self.isActive);
      }
    });
  }

})();
