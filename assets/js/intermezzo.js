/**
 * Intermezzo Stories Scripts
 * Handles keyboard-accessible photo lightbox viewer and 3D card tilt effect.
 */

'use strict';

// Interactive Lightbox Modal
(() => {
  const lightbox = document.getElementById('trailLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  if (!lightbox || !lightboxImg) return;

  let lastTrigger = null;

  const openLightbox = (viewport) => {
    const fullSrc = viewport.getAttribute('data-full');
    const caption = viewport.getAttribute('data-caption');
    lastTrigger = viewport;
    lightboxImg.src = fullSrc;
    if (lightboxCaption) {
      lightboxCaption.textContent = caption || '';
    }
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    if (lightboxClose) {
      lightboxClose.focus();
    }
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  document.querySelectorAll('.abstract-photo-wrapper').forEach((viewport) => {
    viewport.addEventListener('click', () => openLightbox(viewport));
    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(viewport);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
})();

// Subtle 3D Depth Photo Tilt on Desktop
(() => {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  document.querySelectorAll('.floating-photo-container').forEach((container) => {
    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotateX = -(y / rect.height) * 8;
      const rotateY = (x / rect.width) * 8;
      container.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    container.addEventListener('mouseleave', () => {
      container.style.transform = '';
    });
  });
})();
