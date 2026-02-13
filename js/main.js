/* ========================================
   BMW Website — Main JavaScript
   Handles: Navigation, Scroll, Animations,
   Filtering, Gallery, Form Validation
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navigation Toggle ─────────────────────────
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
      navOverlay.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
      navOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // ── Sticky Navbar on Scroll ────────────────────
  const navbar = document.getElementById('navbar');
  if (navbar && !navbar.classList.contains('scrolled')) {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // ── Smooth Scroll for Anchor Links ─────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile nav if open
        if (navLinks && navLinks.classList.contains('open')) {
          navToggle.classList.remove('active');
          navLinks.classList.remove('open');
          navOverlay.classList.remove('active');
          document.body.style.overflow = '';
        }
      }
    });
  });

  // ── Scroll-Based Fade-In Animations ────────────
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .stagger-children');

  if (animatedElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
  }

  // ── Models Page — Filter Logic ─────────────────
  const fuelFilter  = document.getElementById('fuelFilter');
  const modelsGrid  = document.getElementById('modelsGrid');
  const filterCount = document.getElementById('filterCount');
  const noResults   = document.getElementById('noResults');

  if (fuelFilter && modelsGrid) {
    const allCards = Array.from(modelsGrid.querySelectorAll('.car-card'));

    fuelFilter.addEventListener('change', () => {
      const selectedFuel = fuelFilter.value;
      let visibleCount = 0;

      allCards.forEach(card => {
        const cardFuel = card.getAttribute('data-fuel');
        const shouldShow = selectedFuel === 'all' || cardFuel === selectedFuel;

        if (shouldShow) {
          card.style.display = '';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      // Update count
      if (filterCount) {
        filterCount.textContent = `Showing ${visibleCount} model${visibleCount !== 1 ? 's' : ''}`;
      }

      // Toggle no-results message
      if (noResults) {
        noResults.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    });
  }

  // ── Model Detail Page — Image Gallery ──────────
  const galleryMain   = document.getElementById('galleryMain');
  const galleryThumbs = document.querySelectorAll('.gallery-thumb');

  if (galleryMain && galleryThumbs.length > 0) {
    galleryThumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        const newSrc = thumb.getAttribute('data-img');
        if (newSrc) {
          // Fade transition
          galleryMain.style.opacity = '0';
          setTimeout(() => {
            galleryMain.src = newSrc;
            galleryMain.style.opacity = '1';
          }, 200);

          // Update active state
          galleryThumbs.forEach(t => t.classList.remove('active'));
          thumb.classList.add('active');
        }
      });
    });
  }

  // ── Contact Page — Form Validation ─────────────
  const form        = document.getElementById('testDriveForm');
  const formCard    = document.getElementById('formCard');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    // Regex patterns
    const patterns = {
      name:  /^[a-zA-Z\s'-]{2,50}$/,
      email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      phone: /[\d]{7,15}/
    };

    const showError = (inputId, errorId) => {
      const input = document.getElementById(inputId);
      const error = document.getElementById(errorId);
      if (input) input.classList.add('error');
      if (error) error.classList.add('visible');
    };

    const clearError = (inputId, errorId) => {
      const input = document.getElementById(inputId);
      const error = document.getElementById(errorId);
      if (input) input.classList.remove('error');
      if (error) error.classList.remove('visible');
    };

    // Clear error on input
    ['firstName', 'lastName', 'email', 'phone', 'model', 'date'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => clearError(id, id + 'Error'));
        el.addEventListener('change', () => clearError(id, id + 'Error'));
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // First Name
      const firstName = document.getElementById('firstName').value.trim();
      if (!patterns.name.test(firstName)) {
        showError('firstName', 'firstNameError');
        isValid = false;
      } else {
        clearError('firstName', 'firstNameError');
      }

      // Last Name
      const lastName = document.getElementById('lastName').value.trim();
      if (!patterns.name.test(lastName)) {
        showError('lastName', 'lastNameError');
        isValid = false;
      } else {
        clearError('lastName', 'lastNameError');
      }

      // Email
      const email = document.getElementById('email').value.trim();
      if (!patterns.email.test(email)) {
        showError('email', 'emailError');
        isValid = false;
      } else {
        clearError('email', 'emailError');
      }

      // Phone
      const phone = document.getElementById('phone').value.trim();
      if (!patterns.phone.test(phone)) {
        showError('phone', 'phoneError');
        isValid = false;
      } else {
        clearError('phone', 'phoneError');
      }

      // Model
      const model = document.getElementById('model').value;
      if (!model) {
        showError('model', 'modelError');
        isValid = false;
      } else {
        clearError('model', 'modelError');
      }

      // Date
      const date = document.getElementById('date').value;
      if (!date || new Date(date) < new Date()) {
        showError('date', 'dateError');
        isValid = false;
      } else {
        clearError('date', 'dateError');
      }

      if (isValid) {
        // Show success message
        form.style.display = 'none';
        formCard.querySelector('h2').style.display = 'none';
        formCard.querySelector('p').style.display = 'none';
        formSuccess.classList.add('show');
      }
    });
  }

});
