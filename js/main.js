/* =========================================================
   main.js — Global Init: Navbar, Cursor, Progress Bar, Mobile Menu
   ========================================================= */

(function () {
  'use strict';

  /* ── Progress Bar ── */
  const progressBar = document.getElementById('progress-bar');
  function updateProgress() {
    if (!progressBar) return;
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }

  /* ── Navbar ── */
  const navbar = document.getElementById('navbar');
  function updateNav() {
    if (!navbar) return;
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  /* ── Active nav link on scroll ── */
  function updateActiveNavLinks() {
    const sections = document.querySelectorAll('section[id], div[id]');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href) {
        link.classList.toggle('active', href === '#' + current || href === current + '.html');
      }
    });
  }

  /* ── Mobile Menu ── */
  const hamburger  = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  let menuOpen = false;

  function toggleMenu(force) {
    menuOpen = (force !== undefined) ? force : !menuOpen;
    hamburger && hamburger.classList.toggle('open', menuOpen);
    mobileMenu && mobileMenu.classList.toggle('open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }

  hamburger && hamburger.addEventListener('click', () => toggleMenu());

  document.querySelectorAll('.mobile-nav-link, #mobile-menu .btn').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  /* Close menu on outside click */
  document.addEventListener('click', e => {
    if (menuOpen && !mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
      toggleMenu(false);
    }
  });

  /* Close on ESC */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') toggleMenu(false);
  });


  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });

  /* ── Scroll handler ── */
  function onScroll() {
    updateProgress();
    updateNav();
    updateActiveNavLinks();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // init


  /* ── Video Player Modal ── */
  const filmPlayBtn = document.querySelector('.film-play-btn');
  const filmPlayerWrap = document.querySelector('.film-player-wrap');

  if (filmPlayBtn && filmPlayerWrap) {
    filmPlayBtn.addEventListener('click', () => {
      filmPlayerWrap.innerHTML = `
        <iframe 
          src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0&controls=1&rel=0" 
          title="Shyam Photo Studio Featured Wedding Film" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          allowfullscreen
          style="position:absolute;top:0;left:0;width:100%;height:100%;border:none;border-radius:var(--radius-xl);"
        ></iframe>
      `;
    });
  }

})();
