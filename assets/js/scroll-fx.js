/**
 * Lightweight 60fps Scroll Animations & Micro-Interactions Engine
 * Shared by index.html & intermezzo.html.
 * 100% GPU-composited (transform & opacity), zero dependencies, respects prefers-reduced-motion.
 */

'use strict';

(() => {
  const docEl = document.documentElement;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  // ---------------------------------------------------------------------------
  // 1. TOP READING PROGRESS BAR & BACK-TO-TOP CIRCULAR PROGRESS BUTTON
  // ---------------------------------------------------------------------------
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress-bar';
  progressBar.setAttribute('aria-hidden', 'true');
  document.body.prepend(progressBar);

  const backTopBtn = document.createElement('button');
  backTopBtn.type = 'button';
  backTopBtn.className = 'back-to-top';
  backTopBtn.setAttribute('aria-label', 'Back to top');
  backTopBtn.innerHTML = `
    <svg class="back-to-top-ring" viewBox="0 0 44 44" aria-hidden="true">
      <circle class="ring-track" cx="22" cy="22" r="19"></circle>
      <circle class="ring-fill" cx="22" cy="22" r="19"></circle>
    </svg>
    <span class="back-to-top-arrow" aria-hidden="true">↑</span>
  `;
  document.body.appendChild(backTopBtn);

  const ringFill = backTopBtn.querySelector('.ring-fill');
  const ringCircumference = 2 * Math.PI * 19;
  if (ringFill) {
    ringFill.style.strokeDasharray = `${ringCircumference}`;
    ringFill.style.strokeDashoffset = `${ringCircumference}`;
  }

  backTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth'
    });
  });

  // ---------------------------------------------------------------------------
  // 2. AUTO-ASSIGN CHOREOGRAPHED SCROLL REVEAL TARGETS
  // ---------------------------------------------------------------------------
  const revealTargets = [];

  function registerReveal(elements, variant = 'up', staggerStep = 70, maxDelay = 360) {
    if (!elements || !elements.length) return;
    elements.forEach((el, idx) => {
      if (!el || el.classList.contains('fx-reveal')) return;
      el.classList.add('fx-reveal', `fx-${variant}`);
      if (staggerStep > 0) {
        const delay = Math.min(idx * staggerStep, maxDelay);
        el.style.setProperty('--fx-delay', `${delay}ms`);
      }
      revealTargets.push(el);
    });
  }

  if (!prefersReduced) {
    // Enable CSS hidden initial state only when JS is active & motion is allowed
    docEl.classList.add('js-scroll-fx');

    // --- INDEX.HTML TARGETS ---
    const heroCopyItems = document.querySelectorAll('.hero-copy > *');
    registerReveal(heroCopyItems, 'up', 70, 300);

    const heroVisual = document.querySelectorAll('.hero-visual');
    registerReveal(heroVisual, 'scale', 0, 0);

    registerReveal(document.querySelectorAll('.scroll-cue'), 'up', 0, 0);
    registerReveal(document.querySelectorAll('.section-heading'), 'up', 0, 0);
    registerReveal(document.querySelectorAll('.about-lead, .about-detail p'), 'up', 75, 260);
    registerReveal(document.querySelectorAll('.skills-grid .skill-card'), 'up', 55, 275);
    registerReveal(document.querySelectorAll('.experience-timeline .exp-card'), 'up', 70, 210);
    registerReveal(document.querySelectorAll('.projects-grid .project-card'), 'up', 50, 250);
    registerReveal(document.querySelectorAll('.projects-actions, .project-note'), 'up', 55, 110);
    registerReveal(document.querySelectorAll('.ailabs-grid .ailab-card'), 'up', 55, 275);
    registerReveal(document.querySelectorAll('.videos-stack .video-card'), 'up', 55, 275);
    registerReveal(document.querySelectorAll('.contact-content > *'), 'up', 60, 240);

    // --- INTERMEZZO.HTML TARGETS ---
    registerReveal(document.querySelectorAll('.hero-intermezzo .container > *'), 'up', 75, 300);
    registerReveal(document.querySelectorAll('.hero-highlights .chip-badge'), 'scale', 60, 240);

    document.querySelectorAll('.story-row').forEach((row) => {
      const isReversed = row.classList.contains('reversed');
      const mediaCol = row.querySelector('.story-media-col');
      const textCol = row.querySelector('.story-text-col');
      const quote = row.querySelector('.story-quote');
      const specs = row.querySelectorAll('.spec-item');

      if (mediaCol) registerReveal([mediaCol], isReversed ? 'right' : 'left', 0, 0);
      if (textCol) registerReveal([textCol], isReversed ? 'left' : 'right', 0, 0);
      if (quote) registerReveal([quote], 'up', 0, 0);
      if (specs.length) registerReveal(specs, 'up', 50, 200);
    });

    registerReveal(document.querySelectorAll('.intermezzo-footer .container > *'), 'up', 70, 210);

    // --- INITIAL PAGE LOAD / RELOAD POPOUT CHOREOGRAPHY ---
    const siteHeaderEl = document.querySelector('.site-header');
    if (siteHeaderEl) {
      siteHeaderEl.classList.add('fx-header-pop');
      siteHeaderEl.addEventListener('animationend', () => {
        siteHeaderEl.classList.remove('fx-header-pop');
      }, { once: true });
    }

    const triggerLoadPopout = () => {
      const vh = window.innerHeight;
      let popIdx = 0;
      revealTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;
        const inInitialView = rect.top < vh * 0.98 && rect.bottom > 0;
        if (inInitialView) {
          const popDelay = Math.min(popIdx * 55, 330);
          el.style.setProperty('--fx-delay', `${popDelay}ms`);
          el.classList.remove('fx-out-top', 'fx-out-bottom');
          el.classList.add('is-visible', 'fx-load-pop');
          const clearPop = () => el.classList.remove('fx-load-pop');
          el.addEventListener('animationend', clearPop, { once: true });
          setTimeout(clearPop, 950 + popDelay);
          popIdx += 1;
        } else if (rect.bottom <= 0) {
          el.classList.add('fx-out-top');
        } else {
          el.classList.add('fx-out-bottom');
        }
      });
    };

    requestAnimationFrame(triggerLoadPopout);

    // --- BIDIRECTIONAL INTERSECTION OBSERVER (SCROLL DOWN & SCROLL UP ZOOM-IN / ZOOM-OUT) ---
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const vh = window.innerHeight;
          entries.forEach((entry) => {
            const el = entry.target;
            const rect = entry.boundingClientRect;
            if (rect.width === 0 && rect.height === 0) return;

            if (entry.isIntersecting) {
              el.classList.remove('fx-out-top', 'fx-out-bottom');
              el.classList.add('is-visible');
            } else {
              // Only zoom out once cleanly outside viewport to prevent edge flicker
              if (rect.bottom <= 8) {
                el.classList.remove('is-visible', 'fx-load-pop', 'fx-out-bottom');
                el.classList.add('fx-out-top');
              } else if (rect.top >= vh - 8) {
                el.classList.remove('is-visible', 'fx-load-pop', 'fx-out-top');
                el.classList.add('fx-out-bottom');
              }
            }
          });
        },
        {
          rootMargin: '-2% 0px -4% 0px',
          threshold: [0, 0.06]
        }
      );

      revealTargets.forEach((el) => observer.observe(el));

      // Sync visible targets after hash jumps
      const syncVisibleOnJump = () => {
        const vh = window.innerHeight;
        revealTargets.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 && rect.height === 0) return;
          if (rect.top < vh * 0.96 && rect.bottom > vh * 0.04) {
            el.classList.remove('fx-out-top', 'fx-out-bottom');
            el.classList.add('is-visible');
          }
        });
      };
      window.addEventListener('hashchange', () => setTimeout(syncVisibleOnJump, 120), { passive: true });

      // Re-trigger smooth stagger when "See all" expands hidden project cards
      const projectsToggle = document.getElementById('projects-toggle');
      const projectsGrid = document.getElementById('projects-grid');
      if (projectsToggle && projectsGrid) {
        projectsToggle.addEventListener('click', () => {
          requestAnimationFrame(() => {
            if (!projectsGrid.classList.contains('is-expanded')) return;
            const cards = projectsGrid.querySelectorAll('.project-card');
            cards.forEach((card, i) => {
              if (i >= 6) {
                card.style.setProperty('--fx-delay', `${Math.min((i - 6) * 45, 270)}ms`);
                card.classList.remove('fx-out-top', 'fx-out-bottom');
                card.classList.add('is-visible');
              }
            });
          });
        });
      }
    } else {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }
  }

  // ---------------------------------------------------------------------------
  // 3. SINGLE RAF SCROLL LOOP: PROGRESS, HEADER DEPTH, SCROLL-SPY & PARALLAX
  // ---------------------------------------------------------------------------
  const header = document.querySelector('.site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const spySections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      const sec = id && id.length > 1 ? document.querySelector(id) : null;
      return sec ? { link, sec } : null;
    })
    .filter(Boolean);

  // Multi-Layer Parallax elements (lightweight GPU transform-only depth on desktop)
  const heroParallax = [
    { el: document.querySelector('.hero-copy'), speed: 0.08 },
    { el: document.querySelector('.portrait-frame'), speed: -0.07 },
    { el: document.querySelector('.orbit-one'), speed: 0.18 },
    { el: document.querySelector('.orbit-two'), speed: -0.13 },
    { el: document.querySelector('.visual-note'), speed: 0.13 }
  ].filter((item) => item.el);

  const neuralCanvas = document.querySelector('#neuralCanvas');
  const sectionHeadings = Array.from(document.querySelectorAll('.section-heading'));
  const storyGlows = Array.from(document.querySelectorAll('.story-row .glow-backdrop'));
  const storyPhotos = Array.from(document.querySelectorAll('.story-row .story-media-col'));

  let ticking = false;

  function updateOnScroll() {
    ticking = false;

    const scrollY = window.scrollY || window.pageYOffset || 0;
    const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

    // 1. Reading progress bar (GPU scaleX)
    progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;

    // 2. Sticky header elevation state
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 24);
    }

    // 3. Back-to-top button + circular progress ring
    backTopBtn.classList.toggle('is-visible', scrollY > 420);
    if (ringFill) {
      ringFill.style.strokeDashoffset = `${ringCircumference * (1 - progress)}`;
    }

    // 4. Active Section Scroll-Spy (index.html)
    if (spySections.length > 0) {
      const triggerY = scrollY + window.innerHeight * 0.34;
      let activeItem = null;
      for (let i = 0; i < spySections.length; i++) {
        const top = spySections[i].sec.offsetTop;
        if (triggerY >= top) {
          activeItem = spySections[i];
        }
      }
      spySections.forEach(({ link }) => {
        link.classList.toggle('is-current', Boolean(activeItem && activeItem.link === link));
      });
    }

    // 5. Multi-Layer GPU Parallax Scrolling (desktop + motion allowed only)
    if (!prefersReduced && window.innerWidth >= 900) {
      const vh = window.innerHeight;

      if (heroParallax.length && scrollY < 1000) {
        heroParallax.forEach(({ el, speed }) => {
          const offset = Math.round(scrollY * speed * 10) / 10;
          el.style.setProperty('--parallax-y', `${offset}px`);
        });
      }

      if (neuralCanvas) {
        const rect = neuralCanvas.parentElement.getBoundingClientRect();
        if (rect.bottom > -120 && rect.top < vh + 120) {
          const centerNorm = ((rect.top + rect.height * 0.5) / vh) - 0.5;
          neuralCanvas.style.setProperty('--parallax-y', `${(centerNorm * -36).toFixed(1)}px`);
        }
      }

      sectionHeadings.forEach((hd) => {
        const rect = hd.getBoundingClientRect();
        if (rect.bottom < -80 || rect.top > vh + 80) return;
        const centerNorm = ((rect.top + rect.height * 0.5) / vh) - 0.5;
        hd.style.setProperty('--parallax-y', `${(centerNorm * 14).toFixed(1)}px`);
      });

      if (storyGlows.length || storyPhotos.length) {
        storyGlows.forEach((glow) => {
          const rect = glow.parentElement.getBoundingClientRect();
          if (rect.bottom < -120 || rect.top > vh + 120) return;
          const centerNorm = ((rect.top + rect.height * 0.5) / vh) - 0.5;
          glow.style.setProperty('--parallax-y', `${(centerNorm * -34).toFixed(1)}px`);
        });
        storyPhotos.forEach((col) => {
          const rect = col.getBoundingClientRect();
          if (rect.bottom < -120 || rect.top > vh + 120) return;
          const centerNorm = ((rect.top + rect.height * 0.5) / vh) - 0.5;
          col.style.setProperty('--parallax-y', `${(centerNorm * 18).toFixed(1)}px`);
        });
      }
    }
  }

  let scrollIdleTimer = null;

  function requestScrollTick() {
    docEl.classList.add('is-scrolling');
    clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(() => {
      docEl.classList.remove('is-scrolling');
    }, 420);

    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }

  window.addEventListener('scroll', requestScrollTick, { passive: true });
  window.addEventListener('resize', requestScrollTick, { passive: true });
  updateOnScroll();

  // ---------------------------------------------------------------------------
  // 4. WHISPER-SOFT CURSOR SPOTLIGHT ON CARDS (DESKTOP FINE-POINTER ONLY)
  // ---------------------------------------------------------------------------
  if (!prefersReduced && isFinePointer) {
    const spotlightCards = document.querySelectorAll(
      '.skill-card, .exp-card, .project-card, .ailab-card, .video-card, .spec-item'
    );
    spotlightCards.forEach((card) => {
      card.classList.add('fx-spotlight');
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      }, { passive: true });
    });
  }
})();
