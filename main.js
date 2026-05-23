/* Ein-Stein – Shared JavaScript */

(function () {
  'use strict';

  // ── Header scroll shadow ──
  var header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // ── Hamburger / mobile nav ──
  var hamburger = document.getElementById('hamburger');
  var navMobile = document.getElementById('nav-mobile');

  if (hamburger && navMobile) {
    hamburger.addEventListener('click', function () {
      var open = hamburger.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(open));
      navMobile.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    document.querySelectorAll('[data-mobile-link]').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close on ESC
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMobile.classList.contains('open')) {
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  // ── Active nav link ──
  var currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-desktop a, .nav-mobile a').forEach(function (a) {
    var href = a.getAttribute('href') || '';
    var hrefFile = href.split('/').pop() || 'index.html';
    a.classList.toggle('active', hrefFile === currentFile);
  });

  // ── Cookie banner ──
  var cookieBanner  = document.getElementById('cookie');
  var cookieAccept  = document.getElementById('cookie-button');
  var cookieDismiss = document.getElementById('cookie-dismiss');

  if (cookieBanner) {
    if (localStorage.getItem('ein-cookie')) {
      cookieBanner.classList.add('hidden');
    }
    if (cookieAccept) {
      cookieAccept.addEventListener('click', function () {
        localStorage.setItem('ein-cookie', 'accepted');
        cookieBanner.classList.add('hidden');
      });
    }
    if (cookieDismiss) {
      cookieDismiss.addEventListener('click', function () {
        localStorage.setItem('ein-cookie', 'dismissed');
        cookieBanner.classList.add('hidden');
      });
    }
  }

  // ── Fade-in on scroll (IntersectionObserver) ──
  var fadeEls = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    fadeEls.forEach(function (el) { observer.observe(el); });
  } else {
    fadeEls.forEach(function (el) { el.classList.add('visible'); });
  }

  // ── FAQ accordion ──
  document.querySelectorAll('.faq-question').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.parentElement;
      var isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(function (i) {
        i.classList.remove('open');
      });
      // Toggle clicked
      if (!isOpen) item.classList.add('open');
    });
  });

  // ── Gallery filter ──
  var catBtns = document.querySelectorAll('.gallery-cat-btn');
  var galleryItems = document.querySelectorAll('.gallery-item[data-cat]');
  catBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      catBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var cat = btn.getAttribute('data-cat');
      galleryItems.forEach(function (item) {
        if (cat === 'all' || item.getAttribute('data-cat') === cat) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

}());
