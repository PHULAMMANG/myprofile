(function () {
  if (window.ScrollSmoothRevealActive) return;
  window.ScrollSmoothRevealActive = true;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';

  const DEFAULT_SELECTORS = [

    '.project-title',
    '.project-description',
    '.project-links',

    '.skill-category',
    '.skill-item',
    '.contact-form',
    '.view-more-link',
    'h1','h2','h3','p',
  ].join(',');

  const SKIP_SELECTOR = '[data-sr="false"], .no-reveal, [data-no-reveal]';

  function qAll(sel) {
    if (!sel) return [];
    return Array.from(document.querySelectorAll(sel));
  }

  function collectElements() {
    const all = qAll(DEFAULT_SELECTORS)
      .filter(el => !el.matches(SKIP_SELECTOR))
      .filter(el => !el.closest('header, nav, footer'));
    const uniq = Array.from(new Set(all)).filter(el => {
      const cs = getComputedStyle(el);
      return cs.display !== 'none' && cs.visibility !== 'hidden' && el.offsetParent !== null;
    });
    return uniq;
  }

  const elements = collectElements();

  elements.forEach(el => {
    if (!el.hasAttribute('data-sr')) el.setAttribute('data-sr', 'pending');
  });

  function initGSAP(elems) {
    try {
      gsap.registerPlugin(ScrollTrigger);
    } catch (e) {
    }
    elems.forEach((el, i) => {
      if (el.dataset.sr === 'disabled') return;

      if (el._gsap && el._gsap.timeline || el.__scrollTrigger) {
        el.dataset.sr = 'visible';
        el.style.opacity = ''; 
        return;
      }

      const tag = (el.tagName || '').toLowerCase();
      let fromVars = { autoAlpha: 0, y: 28, scale: 1 };
      let toVars = { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out' };

      if (tag === 'img' || el.matches('.project-media img')) {
        fromVars = { autoAlpha: 0, y: 18, scale: 1.03 };
        toVars.duration = 1;
        toVars.ease = 'power2.out';
      } else if (tag === 'h1' || tag === 'h2' || tag === 'h3') {
        fromVars = { autoAlpha: 0, y: 36, scale: 1.02 };
        toVars.duration = 0.88;
      } else if (el.classList.contains('project-card')) {
        fromVars = { autoAlpha: 0, y: 36, scale: 0.985 };
        toVars.duration = 1;
      } else if (el.classList.contains('tech-badge') || el.classList.contains('tech-tag')) {
        fromVars = { autoAlpha: 0, y: 10, scale: 0.92 };
        toVars.duration = 0.55;
      } else if (el.classList.contains('avatar-container')) {
        fromVars = { autoAlpha: 0, y: 8, scale: 1.02, rotateY: 8 };
        toVars.duration = 1.1;
      }

      const indexDelay = Math.min(0.35, (i % 12) * 0.03);

      if (prefersReduced) {
        gsap.set(el, { autoAlpha: 1, y: 0, scale: 1 });
        el.dataset.sr = 'visible';
        return;
      }

      const tl = gsap.fromTo(el, fromVars, Object.assign({}, toVars, {
        delay: indexDelay,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play none none reverse',
          once: true,
        }
      }));

      el.dataset.sr = 'animating';
      try {
        const st = tl.scrollTrigger;
        if (st) {
          st.animation && st.animation.eventCallback && st.animation.eventCallback('onComplete', () => {
            el.dataset.sr = 'visible';
          });
        }
      } catch (err) {
        // ignore
      }
    });

    const parallaxTargets = elems.filter(el => el.matches('img, [data-parallax], .project-media img'));
    parallaxTargets.forEach((el, i) => {
      const amount = (i % 2 === 0 ? -6 : 6);
      try {
        gsap.to(el, {
          yPercent: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          }
        });
      } catch (e) { /* ignore */ }
    });

    if (window.ScrollTrigger && ScrollTrigger.refresh) {
      ScrollTrigger.refresh();
    }
  }

  function initIO(elems) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add('visible');
          el.style.transition = el.style.transition || 'opacity 0.6s ease, transform 0.6s ease';
          el.style.opacity = 1;
          el.style.transform = 'none';
          el.dataset.sr = 'visible';
          obs.unobserve(el);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.08
    });

    elems.forEach(el => {
      if (prefersReduced) {
        el.style.opacity = 1;
        el.style.transform = 'none';
        el.dataset.sr = 'visible';
      } else {
        const cs = getComputedStyle(el);
        if (!('opacity' in el.style) && cs.opacity === '1') {
          el.style.opacity = 0;
          el.style.transform = 'translateY(20px)';
        }
        io.observe(el);
      }
    });
  }

  if (hasGSAP && !prefersReduced) {
    try {
      initGSAP(elements);
      console.info('ScrollSmoothReveal: GSAP mode active.');
    } catch (err) {
      console.warn('ScrollSmoothReveal: GSAP init failed, falling back to IO.', err);
      initIO(elements);
    }
  } else {
    initIO(elements);
    console.info('ScrollSmoothReveal: IntersectionObserver fallback active.');
  }

  document.addEventListener('visibilitychange', () => {
    if (typeof ScrollTrigger !== 'undefined' && ScrollTrigger) {
      try {
        if (document.hidden) ScrollTrigger.pause();
        else ScrollTrigger.refresh();
      } catch (e) {}
    }
  });

  window.ScrollSmoothReveal = {
    elements,
    refresh: function() {
      const newEls = collectElements();
      window.ScrollSmoothReveal.elements = newEls;
      if (hasGSAP && !prefersReduced) {
        try { initGSAP(newEls); } catch (e) { initIO(newEls); }
      } else { initIO(newEls); }
    }
  };
})();