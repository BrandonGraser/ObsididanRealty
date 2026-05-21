/* ==========================================
   OBSIDIAN REALTY — INTERACTIONS
   ========================================== */

// ── Custom Cursor ──────────────────────────
const cursor    = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

// Smooth cursor follow
(function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.12;
  cursorY += (mouseY - cursorY) * 0.12;
  cursor.style.left = cursorX + 'px';
  cursor.style.top  = cursorY + 'px';
  requestAnimationFrame(animateCursor);
})();

// Hover enlarge
document.querySelectorAll('a, button, .property-card, .service-item').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
});

// ── Navbar Scroll ──────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Mobile Menu ────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── Scroll Reveal ──────────────────────────
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach((el, i) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.88) {
      el.style.transitionDelay = (i * 0.08) + 's';
      el.classList.add('visible');
    }
  });
}
// Also animate property cards and service items
const cards = document.querySelectorAll('.property-card, .service-item');
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 120);
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

cards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = 'opacity 0.7s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94)';
  cardObserver.observe(card);
});

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // run on load

// ── Hero Animated Stats ────────────────────
function animateCount(el) {
  const target   = parseFloat(el.dataset.target);
  const decimals = parseInt(el.dataset.decimals || '0');
  const duration = 2000;
  const start    = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 4); // ease-out quart
    const value = target * ease;
    el.textContent = decimals ? value.toFixed(decimals) : Math.floor(value);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = decimals ? target.toFixed(decimals) : target;
  }
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(animateCount);
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ── Hero Entrance Animation ─────────────────
window.addEventListener('load', () => {
  const heroEls = document.querySelectorAll('.hero-content .reveal, .hero-stats.reveal');
  heroEls.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 180);
  });
});

// ── Smooth Scroll Helper ────────────────────
window.scrollTo = function(selector) {
  const target = document.querySelector(selector);
  if (target) target.scrollIntoView({ behavior: 'smooth' });
};

// ── Contact Form ────────────────────────────
const submitBtn = document.getElementById('submitBtn');
if (submitBtn) {
  submitBtn.addEventListener('click', () => {
    const inputs = document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea');
    let valid = true;
    inputs.forEach(inp => {
      if (!inp.value.trim()) {
        valid = false;
        inp.style.borderColor = 'rgba(180,80,80,0.7)';
        setTimeout(() => inp.style.borderColor = '', 2000);
      }
    });
    if (valid) {
      submitBtn.textContent = '✓ Inquiry Received';
      submitBtn.classList.add('sent');
      setTimeout(() => {
        submitBtn.textContent = 'Send Private Inquiry';
        submitBtn.classList.remove('sent');
      }, 4000);
    }
  });
}

// ── Subtle Parallax on Hero ─────────────────
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  const heroGrid    = document.querySelector('.hero-grid');
  if (heroContent) heroContent.style.transform = `translateY(${scrolled * 0.25}px)`;
  if (heroGrid)    heroGrid.style.transform = `translateY(${scrolled * 0.1}px)`;
});

// ── Story section reveal ────────────────────
const storyEls = document.querySelectorAll('.story-text, .story-visual');
const storyObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.15 });

storyEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(40px)';
  el.style.transition = `opacity 0.9s 0.${i * 2}s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.9s 0.${i * 2}s cubic-bezier(0.25,0.46,0.45,0.94)`;
  storyObserver.observe(el);
});
