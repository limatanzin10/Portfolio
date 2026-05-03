/* ============================================================
   TANZIN AKTER LIMA — PORTFOLIO JAVASCRIPT
   Features:
   - Dark / Light mode toggle with persistence
   - Sticky navbar with scroll effects
   - Mobile hamburger menu
   - Active nav link highlighting
   - Scroll-triggered animations (AOS-like)
   - Skill bar progress animations
   - Contact form validation
   - Back-to-top button
   - Auto copyright year
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ────────────────────────────────────────────
     1. THEME TOGGLE (Dark / Light Mode)
  ──────────────────────────────────────────── */
  const html         = document.documentElement;
  const themeToggle  = document.getElementById('themeToggle');

  // Load saved theme from localStorage (default: dark)
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });


  /* ────────────────────────────────────────────
     2. NAVBAR — scroll shadow & shrink effect
  ──────────────────────────────────────────── */
  const navbar = document.getElementById('navbar');

  const handleNavbarScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // run once on load


  /* ────────────────────────────────────────────
     3. ACTIVE NAV LINK — highlight on scroll
  ──────────────────────────────────────────── */
  const navLinks   = document.querySelectorAll('.nav-link');
  const sections   = document.querySelectorAll('section[id]');

  const setActiveLink = () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();


  /* ────────────────────────────────────────────
     4. MOBILE HAMBURGER MENU
  ──────────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
    }
  });


  /* ────────────────────────────────────────────
     5. SCROLL ANIMATIONS (AOS-like, CSS-driven)
  ──────────────────────────────────────────── */
  const animatedEls = document.querySelectorAll('[data-aos]');

  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Stagger children if they exist
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, delay);
        animObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedEls.forEach(el => animObserver.observe(el));


  /* ────────────────────────────────────────────
     6. SKILL BAR PROGRESS ANIMATION
  ──────────────────────────────────────────── */
  const skillBars = document.querySelectorAll('.bar-fill');

  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const width  = target.getAttribute('data-width');
        // Short delay for polish
        setTimeout(() => {
          target.style.width = width + '%';
        }, 200);
        barObserver.unobserve(target);
      }
    });
  }, { threshold: 0.3 });

  skillBars.forEach(bar => barObserver.observe(bar));


  /* ────────────────────────────────────────────
     7. CONTACT FORM VALIDATION & SUBMISSION
  ──────────────────────────────────────────── */
  const contactForm = document.getElementById('contactForm');
  const submitBtn   = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Clear previous errors
      clearErrors();

      const name    = document.getElementById('fname');
      const email   = document.getElementById('femail');
      const subject = document.getElementById('fsubject');
      const message = document.getElementById('fmessage');

      let valid = true;

      // Validate name
      if (name.value.trim().length < 2) {
        showError('fnameError', name, 'Please enter your full name.');
        valid = false;
      }

      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        showError('femailError', email, 'Please enter a valid email address.');
        valid = false;
      }

      // Validate subject
      if (subject.value.trim().length < 3) {
        showError('fsubjectError', subject, 'Please enter a subject.');
        valid = false;
      }

      // Validate message
      if (message.value.trim().length < 10) {
        showError('fmessageError', message, 'Message must be at least 10 characters.');
        valid = false;
      }

      if (!valid) return;

      // Simulate form submission (frontend only)
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="ri-loader-4-line spinning"></i> <span>Sending...</span>';

      setTimeout(() => {
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="ri-send-plane-2-line"></i> <span>Send Message</span>';
        formSuccess.classList.add('show');

        // Hide success after 5 seconds
        setTimeout(() => {
          formSuccess.classList.remove('show');
        }, 5000);
      }, 1500);
    });
  }

  function showError(errorId, inputEl, message) {
    document.getElementById(errorId).textContent = message;
    inputEl.classList.add('error');
  }

  function clearErrors() {
    document.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    document.querySelectorAll('.form-group input, .form-group textarea')
      .forEach(el => el.classList.remove('error'));
    formSuccess.classList.remove('show');
  }

  // Remove error on input
  document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
    input.addEventListener('input', () => {
      input.classList.remove('error');
    });
  });


  /* ────────────────────────────────────────────
     8. BACK TO TOP BUTTON
  ──────────────────────────────────────────── */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* ────────────────────────────────────────────
     9. AUTO COPYRIGHT YEAR
  ──────────────────────────────────────────── */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }


  /* ────────────────────────────────────────────
     10. SMOOTH SCROLL for anchor links
  ──────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const top = target.offsetTop - navHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ────────────────────────────────────────────
     11. ADD STAGGER DELAYS to card grids
  ──────────────────────────────────────────── */
  const staggerGroups = [
    '.services-grid .service-card',
    '.projects-grid .project-card',
    '.about-cards .info-card',
    '.skills-grid .skill-category',
  ];

  staggerGroups.forEach(selector => {
    const cards = document.querySelectorAll(selector);
    cards.forEach((card, i) => {
      // Add scroll animation + stagger delay
      card.setAttribute('data-aos', 'fade-up');
      card.dataset.delay = i * 100;
      animObserver.observe(card);
    });
  });


  /* ────────────────────────────────────────────
     12. LOADER SPIN ANIMATION (CSS injection)
  ──────────────────────────────────────────── */
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    @keyframes spin-anim {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    .spinning { animation: spin-anim 0.7s linear infinite; }
  `;
  document.head.appendChild(styleEl);

}); // END DOMContentLoaded