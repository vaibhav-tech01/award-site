/* ==================
   MAIN JS - Award Site
   ================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --- HAMBURGER MENU --- */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
  }

  /* --- STICKY HEADER SHADOW --- */
  const header = document.getElementById('siteHeader');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  /* --- SCROLL FADE IN --- */
  const fadeEls = document.querySelectorAll('.fade-in');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        // stagger siblings
        const siblings = e.target.parentElement.querySelectorAll('.fade-in');
        let delay = 0;
        siblings.forEach((sib, idx) => {
          if (sib === e.target) delay = idx * 80;
        });
        setTimeout(() => e.target.classList.add('visible'), delay);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  fadeEls.forEach(el => io.observe(el));

  /* --- COUNTER ANIMATION --- */
  const counters = document.querySelectorAll('[data-target]');
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.target, 10);
      const duration = 1600;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current).toLocaleString();
        if (current >= target) clearInterval(timer);
      }, 16);
      cio.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => cio.observe(c));

  /* --- ABOUT STATS (inline spans, no data-target) --- */
  const astatNums = document.querySelectorAll('.astat-n');
  const asio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const raw = el.textContent.replace(/,/g,'');
      const target = parseInt(raw, 10);
      if (isNaN(target)) return;
      let current = 0;
      const step = target / 60;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current).toLocaleString();
        if (current >= target) clearInterval(timer);
      }, 16);
      asio.unobserve(el);
    });
  }, { threshold: 0.5 });
  astatNums.forEach(n => asio.observe(n));

  /* --- RATING BARS (trigger fill on scroll) --- */
  const bars = document.querySelectorAll('.hrating-fill, .rating-bar');
  const bio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = e.target;
        const w = target.style.getPropertyValue('--w') || '0%';
        target.style.width = '0%';
        requestAnimationFrame(() => {
          setTimeout(() => { target.style.width = w; }, 50);
        });
        bio.unobserve(target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => bio.observe(b));

  /* --- SMOOTH ANCHOR SCROLL --- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const hh = header ? header.offsetHeight : 70;
      const top = target.getBoundingClientRect().top + window.scrollY - hh - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

});

/* Global closeNav for inline onclick */
function closeNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger) hamburger.classList.remove('open');
  if (mobileNav) mobileNav.classList.remove('open');
}
