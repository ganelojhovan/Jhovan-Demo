/* ==========================================================================
   Jhovan Ganelo — Web Designer
   Progressive enhancement only: every section and link works without JS.
   Motion: the hero fades in once via CSS; nothing else animates on scroll.
   ========================================================================== */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktopNav = window.matchMedia('(min-width: 64rem)');
  const desktopCarousel = window.matchMedia('(min-width: 60rem)');

  /* ------------------------------------------------------------------------
     Header scroll state
     ------------------------------------------------------------------------ */
  const header = document.querySelector('[data-header]');

  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ------------------------------------------------------------------------
     Mobile navigation (menu button, focus trap, Escape, outside click)
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');
  const navLinks = nav ? Array.from(nav.querySelectorAll('[data-nav-link]')) : [];
  let menuOpen = false;

  function menuFocusables() {
    return [navToggle].concat(navLinks).filter(Boolean);
  }

  function setMenu(open, restoreFocus) {
    if (!navToggle || !nav) return;
    menuOpen = open;
    header.classList.toggle('is-menu-open', open);
    document.body.classList.toggle('is-menu-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');

    if (open) {
      window.requestAnimationFrame(function () {
        if (menuOpen && navLinks[0]) navLinks[0].focus();
      });
    } else if (restoreFocus) {
      navToggle.focus();
    }
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      setMenu(!menuOpen, false);
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (menuOpen) setMenu(false, false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (!menuOpen) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        setMenu(false, true);
        return;
      }

      if (event.key === 'Tab') {
        const focusables = menuFocusables();
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        } else if (!focusables.includes(document.activeElement)) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    document.addEventListener('click', function (event) {
      if (menuOpen && header && !header.contains(event.target)) {
        setMenu(false, false);
      }
    });

    const onNavBreakpoint = function (event) {
      if (event.matches && menuOpen) setMenu(false, false);
    };

    if (typeof desktopNav.addEventListener === 'function') {
      desktopNav.addEventListener('change', onNavBreakpoint);
    } else if (typeof desktopNav.addListener === 'function') {
      desktopNav.addListener(onNavBreakpoint);
    }
  }

  /* ------------------------------------------------------------------------
     Active section highlighting (scroll spy)
     ------------------------------------------------------------------------ */
  const spyLinks = navLinks.slice();
  const spySections = spyLinks
    .map(function (link) {
      const id = link.getAttribute('href');
      return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function setActiveSection(id) {
    spyLinks.forEach(function (link) {
      const isActive = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (spySections.length) {
    let spyTicking = false;

    const runSpy = function () {
      spyTicking = false;
      const headerHeight = header ? header.offsetHeight : 0;
      const probe = window.scrollY + headerHeight + window.innerHeight * 0.3;
      let current = spySections[0];

      spySections.forEach(function (section) {
        if (section.offsetTop <= probe) current = section;
      });

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = spySections[spySections.length - 1];

      if (current && current.id) setActiveSection(current.id);
    };

    const requestSpy = function () {
      if (spyTicking) return;
      spyTicking = true;
      window.requestAnimationFrame(runSpy);
    };

    runSpy();
    window.addEventListener('scroll', requestSpy, { passive: true });
    window.addEventListener('resize', requestSpy);
    window.addEventListener('load', runSpy);
  }

  /* ------------------------------------------------------------------------
     Project preview dialog
     ------------------------------------------------------------------------ */
  const dialog = document.querySelector('[data-project-dialog]');
  const dialogClose = dialog ? dialog.querySelector('[data-dialog-close]') : null;
  const dialogImage = dialog ? dialog.querySelector('[data-dialog-image]') : null;
  const dialogTitle = dialog ? dialog.querySelector('[data-dialog-title]') : null;
  const dialogType = dialog ? dialog.querySelector('[data-dialog-type]') : null;
  let dialogTrigger = null;

  function openProjectDialog(trigger) {
    if (!dialog || !trigger) return;
    const image = trigger.querySelector('img');
    const title = trigger.querySelector('.project-card__title');
    const type = trigger.querySelector('.project-card__type');

    dialogTrigger = trigger;
    if (image && dialogImage) {
      dialogImage.src = image.getAttribute('src') || '';
      dialogImage.alt = image.getAttribute('alt') || '';
    }
    if (title && dialogTitle) dialogTitle.textContent = title.textContent;
    if (type && dialogType) dialogType.textContent = type.textContent;

    document.body.classList.add('is-dialog-open');

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
      if (dialogClose) dialogClose.focus();
    }
  }

  function closeProjectDialog() {
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open && dialog.hasAttribute('open')) {
      try {
        dialog.close();
        return;
      } catch (error) {
        /* Fall through to the attribute fallback below. */
      }
    }
    dialog.removeAttribute('open');
    document.body.classList.remove('is-dialog-open');
    if (dialogTrigger) dialogTrigger.focus({ preventScroll: true });
  }

  if (dialog) {
    document.querySelectorAll('[data-project]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        openProjectDialog(trigger);
      });
    });

    if (dialogClose) {
      dialogClose.addEventListener('click', closeProjectDialog);
    }

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeProjectDialog();
    });

    dialog.addEventListener('close', function () {
      document.body.classList.remove('is-dialog-open');
      if (dialogTrigger) dialogTrigger.focus({ preventScroll: true });
    });

    dialog.addEventListener('cancel', function () {
      document.body.classList.remove('is-dialog-open');
    });

    const dialogContact = dialog.querySelector('[data-dialog-contact]');
    if (dialogContact) {
      dialogContact.addEventListener('click', function () {
        closeProjectDialog();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Testimonials carousel
     ------------------------------------------------------------------------ */
  const carousel = document.querySelector('[data-testimonials]');

  if (carousel) {
    const viewport = carousel.querySelector('[data-testimonial-viewport]');
    const track = carousel.querySelector('[data-testimonial-track]');
    const cards = track ? Array.from(track.querySelectorAll('[data-testimonial-card]')) : [];
    const dots = Array.from(carousel.querySelectorAll('[data-testimonial-dot]'));
    let activeIndex = 0;
    let scrollTicking = false;

    const isScrollingCarousel = function () {
      return viewport && viewport.scrollWidth > viewport.clientWidth + 4;
    };

    const setActiveTestimonial = function (index, shouldScroll) {
      if (!cards.length) return;
      activeIndex = Math.max(0, Math.min(cards.length - 1, index));

      cards.forEach(function (card, cardIndex) {
        card.classList.toggle('is-active', cardIndex === activeIndex);
      });

      dots.forEach(function (dot, dotIndex) {
        const isActive = dotIndex === activeIndex;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-pressed', String(isActive));
      });

      if (shouldScroll && isScrollingCarousel()) {
        const left = cards[activeIndex].offsetLeft - cards[0].offsetLeft;
        viewport.scrollTo({
          left: left,
          behavior: reduceMotion.matches ? 'auto' : 'smooth'
        });
      }
    };

    const syncFromScroll = function () {
      if (!isScrollingCarousel() || !cards.length) return;
      const trackStyles = window.getComputedStyle(track);
      const gap = parseFloat(trackStyles.columnGap || trackStyles.gap) || 0;
      const stride = cards[0].offsetWidth + gap;
      const index = stride > 0 ? Math.round(viewport.scrollLeft / stride) : 0;
      setActiveTestimonial(index, false);
    };

    dots.forEach(function (dot, index) {
      dot.addEventListener('click', function () {
        setActiveTestimonial(index, true);
      });
    });

    if (viewport) {
      viewport.addEventListener(
        'scroll',
        function () {
          if (scrollTicking) return;
          scrollTicking = true;
          window.requestAnimationFrame(function () {
            scrollTicking = false;
            syncFromScroll();
          });
        },
        { passive: true }
      );

      viewport.addEventListener('keydown', function (event) {
        let nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = activeIndex + 1;
        if (event.key === 'ArrowLeft') nextIndex = activeIndex - 1;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = cards.length - 1;
        if (nextIndex === null) return;

        event.preventDefault();
        nextIndex = Math.max(0, Math.min(cards.length - 1, nextIndex));
        setActiveTestimonial(nextIndex, true);
      });
    }

    const onCarouselBreakpoint = function (event) {
      if (event.matches) {
        if (viewport) viewport.scrollLeft = 0;
        setActiveTestimonial(activeIndex, false);
      } else {
        setActiveTestimonial(activeIndex, true);
      }
    };

    if (typeof desktopCarousel.addEventListener === 'function') {
      desktopCarousel.addEventListener('change', onCarouselBreakpoint);
    } else if (typeof desktopCarousel.addListener === 'function') {
      desktopCarousel.addListener(onCarouselBreakpoint);
    }

    setActiveTestimonial(0, false);
  }

  /* ------------------------------------------------------------------------
     Contact form (simulated in the browser; nothing is transmitted)
     ------------------------------------------------------------------------ */
  const form = document.querySelector('[data-contact-form]');

  if (form) {
    const fields = Array.from(form.querySelectorAll('input, textarea'));
    const status = form.querySelector('[data-form-status]');
    const statusText = form.querySelector('[data-form-status-text]');
    const submitButton = form.querySelector('button[type="submit"]');

    const validators = {
      name: function (value) {
        const clean = value.trim();
        if (!clean) return 'Enter your name.';
        if (clean.length < 2) return 'Your name must be at least 2 characters.';
        return '';
      },
      email: function (value) {
        const clean = value.trim();
        if (!clean) return 'Enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) {
          return 'Enter a valid email address, such as name@example.com.';
        }
        return '';
      },
      subject: function (value) {
        const clean = value.trim();
        if (!clean) return 'Add a short subject.';
        if (clean.length < 2) return 'Your subject must be at least 2 characters.';
        return '';
      },
      message: function (value) {
        const clean = value.trim();
        if (!clean) return 'Tell me about your project.';
        if (clean.length < 10) return 'Add a little more detail (at least 10 characters).';
        return '';
      }
    };

    const getErrorElement = function (field) {
      return document.getElementById(field.id + '-error');
    };

    const validateField = function (field) {
      const validator = validators[field.name];
      if (!validator) return true;
      const message = validator(field.value);
      const errorElement = getErrorElement(field);
      const wrapper = field.closest('.field');

      if (errorElement) {
        errorElement.textContent = message;
        errorElement.hidden = !message;
      }
      if (wrapper) wrapper.classList.toggle('has-error', Boolean(message));

      if (message) {
        field.setAttribute('aria-invalid', 'true');
        return false;
      }
      field.removeAttribute('aria-invalid');
      return true;
    };

    const hideStatus = function () {
      if (status) status.hidden = true;
    };

    const showStatus = function (state, message) {
      if (!status || !statusText) return;
      status.dataset.state = state;
      statusText.textContent = message;
      status.hidden = false;
      status.focus({ preventScroll: true });
    };

    fields.forEach(function (field) {
      field.addEventListener('input', function () {
        hideStatus();
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });

      field.addEventListener('blur', function () {
        if (field.value.trim() !== '' || field.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      let firstInvalid = null;
      fields.forEach(function (field) {
        const isValid = validateField(field);
        if (!isValid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        showStatus('error', 'Please fix the highlighted fields and try again.');
        firstInvalid.focus();
        return;
      }

      const nameField = form.querySelector('#name');
      const firstName = nameField ? nameField.value.trim().split(/\s+/)[0] : '';
      const greeting = firstName ? 'Thanks, ' + firstName + '.' : 'Thanks.';

      showStatus(
        'success',
        greeting +
          ' Your message is ready. This demo does not send email, so please write to hello@jhovanganelo.com to reach Jhovan.'
      );

      if (submitButton) submitButton.blur();
    });
  }
})();
