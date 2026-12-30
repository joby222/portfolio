/* ==========================================================================
   ALOSIOUS — PERSONAL PORTFOLIO INTERACTIVITY
   Pure Vanilla JavaScript (ES6+) | Zero External Dependencies
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Configuration & Showcase Data (Easy to customize with your own details)
     ------------------------------------------------------------------------ */
  const CONFIG = {
    email: 'alosious@example.com',
    roles: [
      'Frontend Developer',
      'UI/UX Designer',
      'JavaScript Engineer',
      'Accessibility Advocate',
    ],
    typingSpeed: 82,
    deletingSpeed: 46,
    pauseAfterType: 1800,
    pauseAfterDelete: 420,
  };

  const PROJECTS = {
    orbit: {
      badge: 'Dashboard',
      title: 'Orbit Analytics Dashboard',
      image: 'images/project1.png',
      alt: 'Orbit Analytics Dashboard dark-mode SaaS interface preview',
      description:
        'A responsive dark-mode SaaS analytics interface built to turn complex product metrics into clear, scannable visual insights with zero charting-library bloat.',
      highlights: [
        'Custom hand-authored SVG area and sparkline charts with smooth hover states.',
        'Responsive KPI summary strip using fluid CSS Grid and glassmorphism surfaces.',
        'Accessible dark-mode palette checked for comfortable long-session readability.',
        'Clean modular CSS architecture ready to connect to live data later.',
      ],
      tech: ['HTML5', 'CSS3', 'Vanilla JS', 'SVG Charts'],
      github: 'https://github.com/alosious/orbit-analytics-dashboard',
    },
    nova: {
      badge: 'Web App',
      title: 'Nova Task Studio',
      image: 'images/project2.png',
      alt: 'Nova Task Studio Kanban board application preview',
      description:
        'A distraction-free Kanban sprint planner crafted for keyboard-first workflows, featuring instant drag-and-drop prioritization and persistent client-side storage.',
      highlights: [
        'Multi-column board layout adapting gracefully from wide monitors to mobile screens.',
        'Instant client-side persistence powered by the browser LocalStorage API.',
        'Color-coded priority pills and progress indicators with crisp visual hierarchy.',
        'Zero server or database required — runs completely offline in any browser.',
      ],
      tech: ['HTML5', 'CSS Grid', 'JavaScript', 'LocalStorage'],
      github: 'https://github.com/alosious/nova-task-studio',
    },
    synapse: {
      badge: 'Design System',
      title: 'Synapse Design System',
      image: 'images/project3.png',
      alt: 'Synapse Design System reusable UI component library preview',
      description:
        'A reusable component library and interactive design-token playground built with CSS custom properties, semantic HTML, and accessible interaction patterns.',
      highlights: [
        'Consistent spacing, color, elevation, and fluid typography tokens via CSS variables.',
        'Interactive buttons, toggles, form inputs, badges, and tab patterns.',
        'WCAG-conscious focus rings, contrast ratios, and reduced-motion fallbacks.',
        'Lightweight, copy-ready markup designed for rapid static prototyping.',
      ],
      tech: ['CSS Variables', 'Semantic HTML', 'ARIA', 'Vanilla JS'],
      github: 'https://github.com/alosious/synapse-design-system',
    },
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Footer Current Year
     ------------------------------------------------------------------------ */
  function initCurrentYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header, Scroll Progress Bar & Back-to-Top Ring
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    const header = document.getElementById('site-header');
    const progressBar = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');
    const ringProgress = document.getElementById('back-to-top-progress');

    const circumference = 2 * Math.PI * 21; // r = 21 in SVG viewBox
    if (ringProgress) {
      ringProgress.style.strokeDasharray = String(circumference);
      ringProgress.style.strokeDashoffset = String(circumference);
    }

    let ticking = false;

    const update = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

      if (header) {
        header.classList.toggle('is-scrolled', scrollY > 24);
      }

      if (progressBar) {
        progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle('is-visible', scrollY > 400);
      }

      if (ringProgress) {
        ringProgress.style.strokeDashoffset = String(circumference * (1 - ratio));
      }

      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      });
    }

    update();
  }

  /* ------------------------------------------------------------------------
     3. Responsive Mobile Hamburger Menu
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const hamburger = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    if (!hamburger || !navMenu) return;

    const setMenuState = (open) => {
      hamburger.classList.toggle('is-open', open);
      hamburger.setAttribute('aria-expanded', String(open));
      navMenu.classList.toggle('is-open', open);
      document.body.classList.toggle('is-locked', open);
    };

    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('is-open');
      setMenuState(!isOpen);
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('is-open')) {
          setMenuState(false);
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        setMenuState(false);
        hamburger.focus();
      }
    });

    // Reset menu cleanly when resizing back to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 920 && navMenu.classList.contains('is-open')) {
        setMenuState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Active Navigation Highlighting on Scroll
     ------------------------------------------------------------------------ */
  function initActiveNavSpy() {
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
    if (!sections.length || !navLinks.length) return;

    const setActiveLink = (id) => {
      navLinks.forEach((link) => {
        const matches = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('is-active', matches);
        if (matches) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveLink(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -50% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     5. Animated Typing Role Effect
     ------------------------------------------------------------------------ */
  function initTypingEffect() {
    const target = document.getElementById('typing-text');
    if (!target) return;

    if (prefersReducedMotion()) {
      target.textContent = CONFIG.roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = CONFIG.roles[0].length;
    let isDeleting = true;

    const tick = () => {
      const currentRole = CONFIG.roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        target.textContent = currentRole.slice(0, charIndex);

        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % CONFIG.roles.length;
          window.setTimeout(tick, CONFIG.pauseAfterDelete);
          return;
        }
        window.setTimeout(tick, CONFIG.deletingSpeed);
      } else {
        charIndex += 1;
        target.textContent = currentRole.slice(0, charIndex);

        if (charIndex === currentRole.length) {
          isDeleting = true;
          window.setTimeout(tick, CONFIG.pauseAfterType);
          return;
        }
        window.setTimeout(tick, CONFIG.typingSpeed);
      }
    };

    window.setTimeout(tick, CONFIG.pauseAfterType);
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Animations (including Skill Bars)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Project Category Filters
     ------------------------------------------------------------------------ */
  function initProjectFilters() {
    const buttons = Array.from(document.querySelectorAll('.filter-btn'));
    const cards = Array.from(document.querySelectorAll('.project-card'));
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        cards.forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !match);
          if (match) {
            card.classList.add('is-visible');
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Project Live Demo Showcase Modal
     ------------------------------------------------------------------------ */
  function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    const triggers = document.querySelectorAll('.js-open-project');
    if (!modal || !triggers.length) return;

    const modalImg = document.getElementById('modal-img');
    const modalBadge = document.getElementById('modal-badge');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalHighlights = document.getElementById('modal-highlights');
    const modalTech = document.getElementById('modal-tech');
    const modalGithub = document.getElementById('modal-github-link');

    let lastFocusedElement = null;

    const openModal = (projectKey, trigger) => {
      const data = PROJECTS[projectKey];
      if (!data) return;

      lastFocusedElement = trigger;

      modalImg.src = data.image;
      modalImg.alt = data.alt;
      modalBadge.textContent = data.badge;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.description;
      modalGithub.href = data.github;

      modalHighlights.innerHTML = '';
      data.highlights.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        modalHighlights.appendChild(li);
      });

      modalTech.innerHTML = '';
      data.tech.forEach((tech) => {
        const li = document.createElement('li');
        li.textContent = tech;
        modalTech.appendChild(li);
      });

      modal.hidden = false;
      document.body.classList.add('is-locked');
      closeBtn?.focus();
    };

    const closeModal = () => {
      modal.hidden = true;
      document.body.classList.remove('is-locked');
      lastFocusedElement?.focus();
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        openModal(trigger.dataset.project, trigger);
      });
    });

    closeBtn?.addEventListener('click', closeModal);

    modal.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Copy Email to Clipboard
     ------------------------------------------------------------------------ */
  function initCopyEmail() {
    const btn = document.getElementById('copy-email-btn');
    if (!btn) return;

    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || CONFIG.email;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          // Reliable fallback for file:// static browsing
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.setAttribute('readonly', '');
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }

        btn.textContent = 'Copied!';
        btn.classList.add('is-copied');
      } catch {
        btn.textContent = 'Select email';
      }

      window.setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('is-copied');
      }, 2200);
    });
  }

  /* ------------------------------------------------------------------------
     10. Contact Form (Honest Frontend Demo + Mailto Composer)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const previewBtn = document.getElementById('preview-form-btn');
    const statusBox = document.getElementById('form-status');
    if (!form || !statusBox) return;

    const fields = {
      name: document.getElementById('contact-name'),
      email: document.getElementById('contact-email'),
      subject: document.getElementById('contact-subject'),
      message: document.getElementById('contact-message'),
    };

    const errors = {
      name: document.getElementById('error-name'),
      email: document.getElementById('error-email'),
      subject: document.getElementById('error-subject'),
      message: document.getElementById('error-message'),
    };

    const setFieldError = (key, message) => {
      const input = fields[key];
      const err = errors[key];
      if (!input || !err) return;
      err.textContent = message;
      input.classList.toggle('is-invalid', Boolean(message));
      input.setAttribute('aria-invalid', String(Boolean(message)));
    };

    const validateForm = () => {
      let isValid = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!fields.name.value.trim()) {
        setFieldError('name', 'Please enter your name.');
        isValid = false;
      } else {
        setFieldError('name', '');
      }

      if (!fields.email.value.trim()) {
        setFieldError('email', 'Please enter your email address.');
        isValid = false;
      } else if (!emailPattern.test(fields.email.value.trim())) {
        setFieldError('email', 'Please enter a valid email address.');
        isValid = false;
      } else {
        setFieldError('email', '');
      }

      if (!fields.subject.value.trim()) {
        setFieldError('subject', 'Please include a short subject.');
        isValid = false;
      } else {
        setFieldError('subject', '');
      }

      if (fields.message.value.trim().length < 10) {
        setFieldError('message', 'Please write at least 10 characters.');
        isValid = false;
      } else {
        setFieldError('message', '');
      }

      return isValid;
    };

    const buildDraft = () => {
      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const subject = fields.subject.value.trim();
      const message = fields.message.value.trim();

      const bodyText = `Hi Alosious,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
      const mailtoHref =
        `mailto:${encodeURIComponent(CONFIG.email)}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(bodyText)}`;

      return { name, email, subject, bodyText, mailtoHref };
    };

    const showStatus = (title, description, previewText, isSuccess = false) => {
      statusBox.innerHTML = '';
      statusBox.classList.toggle('is-success', isSuccess);

      const titleEl = document.createElement('div');
      titleEl.className = 'form-status__title';
      titleEl.textContent = title;
      statusBox.appendChild(titleEl);

      const descEl = document.createElement('p');
      descEl.textContent = description;
      statusBox.appendChild(descEl);

      if (previewText) {
        const pre = document.createElement('pre');
        pre.className = 'form-status__preview';
        pre.textContent = previewText;
        statusBox.appendChild(pre);
      }

      statusBox.hidden = false;
    };

    // Clear inline error as soon as the user starts fixing a field
    Object.keys(fields).forEach((key) => {
      fields[key]?.addEventListener('input', () => {
        if (fields[key].classList.contains('is-invalid')) {
          setFieldError(key, '');
        }
      });
    });

    // Preview Draft button (works without opening an email app)
    previewBtn?.addEventListener('click', () => {
      if (!validateForm()) return;
      const draft = buildDraft();
      showStatus(
        'Demo Preview Ready (No Message Sent)',
        'Because this is a static website with no backend server, here is the formatted email draft that would be handed to your email client:',
        `To: ${CONFIG.email}\nSubject: ${draft.subject}\n\n${draft.bodyText}`
      );
    });

    // Submit -> open mailto: link in the user's default email client
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validateForm()) return;

      const draft = buildDraft();
      showStatus(
        'Opening Your Email Client…',
        `This static demo does not store or transmit messages on a server. Your draft addressed to ${CONFIG.email} has been prepared via mailto:.`,
        `To: ${CONFIG.email}\nSubject: ${draft.subject}\n\n${draft.bodyText}`,
        true
      );

      // Launch the user's email application
      window.location.href = draft.mailtoHref;
    });
  }

  /* ------------------------------------------------------------------------
     Initialize All Modules
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initCurrentYear();
    initScrollChrome();
    initMobileMenu();
    initActiveNavSpy();
    initTypingEffect();
    initScrollReveal();
    initProjectFilters();
    initProjectModal();
    initCopyEmail();
    initContactForm();
  });
})();
