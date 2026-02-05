(() => {
  document.documentElement.classList.add('js');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a[data-page]').forEach(link => {
    if (link.getAttribute('data-page') === current) {
      link.classList.add('active');
    }
  });

  const navLinks = document.querySelector('.nav-links');
  if (navLinks) {
    const underline = navLinks.querySelector('.nav-underline') || (() => {
        const span = document.createElement('span');
      span.className = 'nav-underline';
      span.setAttribute('aria-hidden', 'true');
      navLinks.appendChild(span);
      return span;
    })();

    const links = Array.from(navLinks.querySelectorAll('a:not(.cta)'));

    const setUnderline = (link) => {
      if (!link) {
        navLinks.style.setProperty('--underline-width', '0px');
        navLinks.style.setProperty('--underline-left', '0px');
        navLinks.style.setProperty('--underline-opacity', '0');
        return;
      }
      const linkRect = link.getBoundingClientRect();
      const navRect = navLinks.getBoundingClientRect();
      navLinks.style.setProperty('--underline-left', `${linkRect.left - navRect.left}px`);
      navLinks.style.setProperty('--underline-width', `${linkRect.width}px`);
      navLinks.style.setProperty('--underline-opacity', '1');
    };

    const getActiveLink = () => navLinks.querySelector('a.active:not(.cta)') || links[0];

    setUnderline(getActiveLink());

    links.forEach(link => {
      link.addEventListener('mouseenter', () => setUnderline(link));
      link.addEventListener('focus', () => setUnderline(link));
      link.addEventListener('click', () => {
        links.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
        setUnderline(link);
      });
    });

    navLinks.addEventListener('mouseleave', () => setUnderline(getActiveLink()));
    navLinks.addEventListener('focusout', () => setUnderline(getActiveLink()));

    window.addEventListener('resize', () => setUnderline(getActiveLink()));
  }

  const revealTargets = document.querySelectorAll(
    '.hero-content, .page-hero, .section-title, .overview-card, .action-card, .why-card, .stat-card, .story, .visit-card, .review-card, .cta-content, .menu-item, .menu-category h3'
  );

  if (revealTargets.length) {
    if (!('IntersectionObserver' in window)) {
      revealTargets.forEach(el => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
      );

      revealTargets.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
      });
    }
  }

  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const searchInput = document.querySelector('.menu-search');
  const tagButtons = document.querySelectorAll('.tag-btn');
  const categories = document.querySelectorAll('.menu-category');
  const emptyState = document.querySelector('.empty-state');
  let activeCategory = 'all';

  const matchesCategory = (cat) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'soups') return cat === 'soups' || cat === 'salads';
    if (activeCategory === 'mutton-karahi') return cat === 'mutton-karahi' || cat === 'chicken-karahi' || cat === 'haandi';
    if (activeCategory === 'dessert') {
      return cat === 'dessert' || cat === 'coffee' || cat === 'beverages' || cat === 'tea' || cat === 'bar' || cat === 'shakes' || cat === 'cold-beverages';
    }
    return activeCategory === cat;
  };

  const applyFilters = () => {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    let anyVisible = false;

    categories.forEach(category => {
      const cat = category.dataset.category;
      const categoryMatches = matchesCategory(cat);
      let categoryVisible = false;

      category.querySelectorAll('.menu-item').forEach(item => {
        const text = item.textContent.toLowerCase();
        const match = categoryMatches && (!query || text.includes(query));
        item.classList.toggle('hidden', !match);
        if (match) {
          categoryVisible = true;
          anyVisible = true;
        }
      });

      category.classList.toggle('hidden', !categoryVisible);
    });

    if (emptyState) {
      emptyState.classList.toggle('show', !anyVisible);
    }
  };

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  if (tagButtons.length) {
    tagButtons.forEach(button => {
      button.addEventListener('click', () => {
        tagButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        activeCategory = button.dataset.filter || 'all';
        applyFilters();
      });
    });
  }

  if (searchInput || tagButtons.length) {
    applyFilters();
  }

  const slider = document.querySelector('.reviews-slider');
  if (slider) {
    const slides = Array.from(slider.querySelectorAll('.review-slide'));
    const prevBtn = slider.querySelector('[data-action="prev"]');
    const nextBtn = slider.querySelector('[data-action="next"]');
    let index = 0;
    let timer;

    const showSlide = (i) => {
      slides.forEach((slide, idx) => slide.classList.toggle('active', idx === i));
      index = i;
    };

    const next = () => {
      showSlide((index + 1) % slides.length);
    };

    const prev = () => {
      showSlide((index - 1 + slides.length) % slides.length);
    };

    const start = () => {
      timer = setInterval(next, 5000);
    };

    const reset = () => {
      clearInterval(timer);
      start();
    };

    showSlide(0);
    start();

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        next();
        reset();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prev();
        reset();
      });
    }
  }
})();



