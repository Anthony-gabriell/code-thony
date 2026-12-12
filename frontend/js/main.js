/**
 * CODE THONY — Main JavaScript
 * - Scroll fade-in (IntersectionObserver)
 * - Navbar scroll HUD state
 * - Mobile fullscreen HUD overlay menu
 * - Universal card filtering (Projetos, Logs/Blog, Docs/Vault)
 * - Blog / Logs HUD reader modal
 * - Contact form interactive confirmation
 */
(function () {
  'use strict';

  // ============================
  // 1. Fade-in on scroll
  // ============================
  var fadeEls = document.querySelectorAll('.fade-in');
  if (fadeEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = parseInt(el.dataset.delay || '0', 10);
          setTimeout(function () {
            el.classList.add('visible');
          }, delay);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.08 });

    fadeEls.forEach(function (el, i) {
      if (!el.dataset.delay) {
        el.dataset.delay = Math.min(i * 60, 240);
      }
      observer.observe(el);
    });
  }

  // ============================
  // 2. Navbar scroll effect
  // ============================
  var navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ============================
  // 3. Mobile HUD overlay menu
  // ============================
  var hamburger = document.getElementById('hamburger');
  var menuOverlay = document.getElementById('menuOverlay');
  var menuClose = document.getElementById('menuClose');

  function closeMenu() {
    if (hamburger) hamburger.classList.remove('active');
    if (menuOverlay) menuOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (hamburger && menuOverlay) {
    hamburger.addEventListener('click', function () {
      var isOpen = menuOverlay.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    if (menuClose) {
      menuClose.addEventListener('click', closeMenu);
    }

    menuOverlay.querySelectorAll('.menu-link').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuOverlay.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  // ============================
  // 4. Universal HUD filtering
  // ============================
  var filterBar = document.querySelector('.filter-bar');
  if (filterBar) {
    var filterItems = document.querySelectorAll('[data-category]');
    var emptyState = document.getElementById('filterEmptyState');
    var buttons = filterBar.querySelectorAll('.filter-btn');

    if (emptyState) emptyState.style.display = 'none';

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');

        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        var visibleCount = 0;
        filterItems.forEach(function (item) {
          var categories = (item.getAttribute('data-category') || '').split(/\s+/);
          var match = filter === 'todos' || categories.indexOf(filter) !== -1;
          item.style.display = match ? '' : 'none';
          if (match) visibleCount++;
        });

        if (emptyState) {
          emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
        }
      });
    });
  }

  // ============================
  // 5. Blog / Logs Reader Modal
  // ============================
  var modal = document.getElementById('logModal');
  if (modal) {
    var modalTag = document.getElementById('logModalTag');
    var modalDate = document.getElementById('logModalDate');
    var modalTitle = document.getElementById('logModalTitle');
    var modalContent = document.getElementById('logModalContent');
    var modalClose = document.getElementById('logModalClose');

    function openLogModal(card) {
      var templateId = card.getAttribute('data-log-template');
      var template = templateId ? document.getElementById(templateId) : null;
      if (!template) return;

      if (modalTag) modalTag.textContent = card.getAttribute('data-log-tag') || '#LOG';
      if (modalDate) modalDate.textContent = card.getAttribute('data-log-date') || '';
      if (modalTitle) modalTitle.textContent = card.getAttribute('data-log-title') || '';
      if (modalContent) modalContent.innerHTML = template.innerHTML;

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeLogModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('.log-card').forEach(function (card) {
      card.addEventListener('click', function () {
        openLogModal(card);
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLogModal(card);
        }
      });
    });

    if (modalClose) {
      modalClose.addEventListener('click', closeLogModal);
    }

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeLogModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeLogModal();
      }
    });
  }

  // ============================
  // 6. Contact Form HUD Feedback
  // ============================
  var contactForm = document.getElementById('contactForm');
  var formFeedback = document.getElementById('formFeedback');
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nomeInput = document.getElementById('nome');
      var nome = nomeInput ? nomeInput.value.trim() : 'visitante';
      formFeedback.textContent = '>> TRANSMISSÃO RECEBIDA, ' + nome.toUpperCase() + '. Mensagem registrada no terminal — retorno em breve.';
      formFeedback.classList.add('show');
      contactForm.reset();
    });
  }
})();
