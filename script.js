// ======================================
// NAV SCROLL EFFECT
// ======================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ======================================
// MOBILE MENU
// ======================================
const navBurger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');

navBurger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  navBurger.classList.toggle('open', isOpen);
  navBurger.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    navBurger.classList.remove('open');
  });
});

// ======================================
// BILLING TOGGLE (PRICING)
// ======================================
const billingToggle = document.getElementById('billingToggle');
const billingLabel = document.getElementById('billingLabel');

billingToggle.addEventListener('change', () => {
  const isAnnual = billingToggle.checked;
  billingLabel.textContent = isAnnual ? 'Annual' : 'Monthly';

  document.querySelectorAll('.price-amount[data-monthly]').forEach(el => {
    const monthly = el.dataset.monthly;
    const annual = el.dataset.annual;
    el.textContent = '$' + (isAnnual ? annual : monthly);
  });
});

// ======================================
// SCROLL REVEAL ANIMATION
// ======================================
const revealElements = document.querySelectorAll(
  '.feature-card, .testimonial-card, .pricing-card, .workflow__text, .workflow__visual, .section-title, .section-sub, .section-eyebrow, .hero__logos'
);

revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger cards in a grid
      const siblings = [...entry.target.parentElement.children].filter(c => c.classList.contains('reveal'));
      const idx = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = `${idx * 60}ms`;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ======================================
// ANIMATED CONNECTION GRAPH LINES
// ======================================
const connLines = document.querySelectorAll('.conn-lines line');
connLines.forEach((line, i) => {
  line.style.animation = `dashAnim 2s linear ${i * 0.3}s infinite`;
});

const style = document.createElement('style');
style.textContent = `
  @keyframes dashAnim {
    0% { stroke-dashoffset: 0; }
    100% { stroke-dashoffset: -20; }
  }
  .conn-lines line { stroke-dasharray: 4, 4; }
`;
document.head.appendChild(style);

// ======================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ======================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 60;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ======================================
// KANBAN CARD DRAG HINT ANIMATION
// ======================================
const activeCard = document.querySelector('.kanban-card--active');
if (activeCard) {
  setInterval(() => {
    activeCard.style.transform = 'scale(1.02)';
    setTimeout(() => {
      activeCard.style.transform = 'scale(1)';
    }, 300);
  }, 3000);
}

// ======================================
// HERO MOCKUP CONTENT TYPING EFFECT
// ======================================
const mockTitle = document.querySelector('.mock-content__title');
if (mockTitle) {
  const titles = ['Q2 2026 Roadmap', 'Engineering Wiki', 'Sprint Board', 'Product Spec'];
  let titleIdx = 0;

  setInterval(() => {
    titleIdx = (titleIdx + 1) % titles.length;
    mockTitle.style.opacity = '0';
    mockTitle.style.transform = 'translateY(4px)';
    setTimeout(() => {
      mockTitle.textContent = titles[titleIdx];
      mockTitle.style.opacity = '1';
      mockTitle.style.transform = 'translateY(0)';
    }, 300);
  }, 3500);

  mockTitle.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
}

// ======================================
// LOGO TEXT HOVER EFFECT
// ======================================
document.querySelectorAll('.logo-text').forEach(logo => {
  const original = logo.textContent;
  logo.addEventListener('mouseenter', () => {
    logo.style.color = '#1a1a1a';
    logo.style.letterSpacing = '-1px';
  });
  logo.addEventListener('mouseleave', () => {
    logo.style.color = '';
    logo.style.letterSpacing = '';
  });
});
