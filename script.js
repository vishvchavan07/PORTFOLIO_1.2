    // ── 1. STICKY NAVBAR ──
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });

    // ── 2. HAMBURGER MENU ──
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileClose = document.getElementById('mobile-close');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function openMenu() { mobileMenu.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function closeMenu() { mobileMenu.classList.remove('open'); document.body.style.overflow = ''; }

    hamburger.addEventListener('click', openMenu);
    hamburger.addEventListener('keydown', e => e.key === 'Enter' && openMenu());
    mobileClose.addEventListener('click', closeMenu);
    mobileClose.addEventListener('keydown', e => e.key === 'Enter' && closeMenu());
    mobileLinks.forEach(l => l.addEventListener('click', closeMenu));

    // ── 3. SMOOTH SCROLL ──
    const NAVBAR_HEIGHT = 80;
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });

    // ── 4. TYPING EFFECT ──
    const roles = [
      'Computer Engineering Student',
      'Web Developer in Progress',
      'Hackathon Enthusiast',
      'Problem Solver'
    ];
    const typingEl = document.getElementById('typing-text');
    let roleIdx = 0, charIdx = 0, deleting = false;
    const TYPE_SPEED = 80, DELETE_SPEED = 40, PAUSE = 1800;

    function type() {
      const current = roles[roleIdx];
      if (!deleting) {
        typingEl.textContent = current.slice(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) { deleting = true; setTimeout(type, PAUSE); return; }
        setTimeout(type, TYPE_SPEED);
      } else {
        typingEl.textContent = current.slice(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; setTimeout(type, 400); return; }
        setTimeout(type, DELETE_SPEED);
      }
    }
    setTimeout(type, 600);

    // ── 5. SCROLL REVEAL & SKILL BARS ──
    const reveals = document.querySelectorAll('.reveal');
    const skillCards = document.querySelectorAll('.skill-card[data-skill]');
    const animatedSkills = new Set();

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => observer.observe(el));

    // Skill bars observer
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animatedSkills.has(entry.target)) {
          animatedSkills.add(entry.target);
          const pct = entry.target.getAttribute('data-skill');
          const bar = entry.target.querySelector('.skill-bar-fill');
          if (bar) { bar.style.width = pct + '%'; }
        }
      });
    }, { threshold: 0.3 });

    skillCards.forEach(c => skillObserver.observe(c));

    // ── 6. ACTIVE NAV LINK ──
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    function updateActiveNav() {
      let current = '';
      sections.forEach(s => {
        if (window.scrollY + NAVBAR_HEIGHT + 40 >= s.offsetTop) current = s.id;
      });
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
      });
    }
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    // ── 7. CONTACT FORM ──
    document.getElementById('contact-form').addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('form-name').value.trim();
      const btn = document.getElementById('form-submit-btn');
      btn.textContent = '✅ Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      setTimeout(() => {
        alert('Message sent! I\'ll get back to you soon 🚀');
        this.reset();
        btn.textContent = 'Send Message →';
        btn.style.background = '';
      }, 500);
    });

    // ── 8. STAGGER REVEAL DELAYS ──
    document.querySelectorAll('.skills-grid .reveal, .projects-grid .reveal, .hackathons-grid .reveal, .soft-grid .reveal').forEach((el, i) => {
      if (!el.style.transitionDelay) el.style.transitionDelay = (i * 80) + 'ms';
    });
