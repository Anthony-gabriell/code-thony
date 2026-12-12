/**
 * CODE THONY — Sticky Curtain Reveal & Project Decode
 * Purely reactive to native scroll (zero scroll-jacking), 60 FPS GPU-friendly,
 * and respects prefers-reduced-motion.
 *
 * - Sticky Hero depth zoom (scale 1 -> 1.18, brightness 1 -> 0.45)
 * - Hero content recoil (scale 1 -> 0.95, subtle rise, opacity 1 -> 0.1)
 * - Project Data Shard cascade reveal + one-time title decode
 */
(function () {
  'use strict';

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var heroSection = document.getElementById('heroSection');
  var heroBg = document.getElementById('heroBgLayer');
  var heroContent = document.getElementById('heroContent');
  var heroScroll = document.getElementById('heroScroll');
  var projectCards = document.querySelectorAll('.project-reveal-card');

  function clamp(val, min, max) {
    return val < min ? min : val > max ? max : val;
  }

  // ============================================
  // REDUCED MOTION FALLBACK (instant, accessible)
  // ============================================
  if (prefersReducedMotion) {
    projectCards.forEach(function (card) {
      card.classList.add('is-revealed', 'reveal-settled');
    });
    return;
  }

  // ============================================
  // STICKY HERO DEPTH PARALLAX (0 -> 100vh)
  // ============================================
  var heroHeight = heroSection ? heroSection.offsetHeight : window.innerHeight;
  var parallaxTicking = false;

  function updateHeroParallax() {
    parallaxTicking = false;
    if (!heroSection || !heroBg || !heroContent) return;

    var scrollY = window.scrollY;
    var range = Math.max(heroHeight, window.innerHeight, 320);
    var progress = clamp(scrollY / range, 0, 1);

    // Perceptible background zoom (1 -> 1.18) + dimming (1 -> 0.45)
    var bgScale = 1 + progress * 0.18;
    var bgBrightness = 1 - progress * 0.55;
    heroBg.style.transform = 'translate3d(0,0,0) scale(' + bgScale.toFixed(4) + ')';
    heroBg.style.filter = 'brightness(' + bgBrightness.toFixed(3) + ')';

    // Content recoils gently (scale 1 -> 0.95, subtle upward drift, opacity 1 -> 0.1)
    var contentScale = 1 - progress * 0.05;
    var contentY = -(progress * 32);
    var contentOpacity = 1 - progress * 0.9;
    heroContent.style.transform =
      'translate3d(0,' + contentY.toFixed(2) + 'px,0) scale(' + contentScale.toFixed(4) + ')';
    heroContent.style.opacity = contentOpacity.toFixed(3);

    if (heroScroll) {
      var indicatorOpacity = clamp(1 - progress * 3, 0, 1) * 0.65;
      heroScroll.style.opacity = indicatorOpacity.toFixed(3);
    }
  }

  function onScroll() {
    if (!parallaxTicking) {
      parallaxTicking = true;
      requestAnimationFrame(updateHeroParallax);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () {
    if (heroSection) heroHeight = heroSection.offsetHeight;
    updateHeroParallax();
  }, { passive: true });

  // Sync initial position
  updateHeroParallax();

  // ============================================
  // PROJECT CASCADE + ONE-TIME TITLE DECODE
  // ============================================
  var DECODE_CHARS = '01#/_%$<>[]';

  function decodeTitle(el, durationMs) {
    if (!el || el.dataset.decoded === 'true') return;
    el.dataset.decoded = 'true';

    var targetText = el.textContent.trim();
    var startTime = performance.now();

    function step(now) {
      var elapsed = now - startTime;
      var progress = clamp(elapsed / durationMs, 0, 1);
      var lockedCount = Math.floor(progress * targetText.length);
      var output = '';

      for (var i = 0; i < targetText.length; i++) {
        var ch = targetText[i];
        if (ch === ' ') {
          output += ' ';
        } else if (i < lockedCount) {
          output += ch;
        } else {
          output += DECODE_CHARS[Math.floor(Math.random() * DECODE_CHARS.length)];
        }
      }

      el.textContent = output;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = targetText;
      }
    }

    requestAnimationFrame(step);
  }

  if (projectCards.length) {
    var projectsContainer = document.getElementById('featuredProjects') || projectCards[0].parentElement;
    var hasTriggeredProjects = false;

    var projectObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !hasTriggeredProjects) {
          hasTriggeredProjects = true;

          projectCards.forEach(function (card, idx) {
            var delay = idx * 100;
            card.classList.add('is-revealed');

            var title = card.querySelector('.shard-title');
            if (title) {
              setTimeout(function () {
                decodeTitle(title, 350);
              }, delay + 40);
            }

            // Clear stagger delay once settled so hover remains instantaneous
            setTimeout(function () {
              card.classList.add('reveal-settled');
            }, delay + 460);
          });

          projectObserver.disconnect();
        }
      });
    }, { threshold: 0.14 });

    projectObserver.observe(projectsContainer);
  }
})();
