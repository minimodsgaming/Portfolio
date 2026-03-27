// ============================================================
// Portfolio Navigation & Interactions
// ============================================================

// ── Navigation ──────────────────────────────────────────────
function navigateTo(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
  });

  // Show target page
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
    // Re-trigger animations by forcing reflow
    target.style.animation = 'none';
    target.offsetHeight; // reflow
    target.style.animation = '';
  }

  // Update nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Re-animate skill bars if on projects page
  if (pageId === 'projects') {
    setTimeout(animateSkillBars, 200);
  }
}

// ── Nav Link Click ───────────────────────────────────────────
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const page = link.dataset.page;
    navigateTo(page);
    // Close mobile menu
    document.getElementById('nav-links-list')?.classList.remove('open');
  });
});

// ── Hamburger Menu ───────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinksList = document.querySelector('.nav-links');

if (navLinksList) navLinksList.id = 'nav-links-list';

hamburger?.addEventListener('click', () => {
  navLinksList?.classList.toggle('open');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav')) {
    navLinksList?.classList.remove('open');
  }
});

// ── Skill Bar Animation ──────────────────────────────────────
function animateSkillBars() {
  document.querySelectorAll('.bar-fill').forEach(bar => {
    bar.style.animation = 'none';
    bar.offsetHeight; // reflow
    bar.style.animation = '';
  });
}

// ── Contact Form ─────────────────────────────────────────────
function handleSubmit(e) {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  if (success) {
    success.style.display = 'block';
    e.target.querySelectorAll('input, textarea, select').forEach(f => {
      f.value = '';
    });
    setTimeout(() => { success.style.display = 'none'; }, 5000);
  }
}

// ── Nav scroll shadow ────────────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  if (nav) {
    nav.style.boxShadow = window.scrollY > 10
      ? '0 4px 30px rgba(0,0,0,0.4)'
      : 'none';
  }
});

// ── Staggered entrance animation for cards ───────────────────
function staggerCards() {
  const cards = document.querySelectorAll('.project-card, .strip-card, .timeline-item');
  cards.forEach((card, i) => {
    card.style.animationDelay = `${i * 0.06}s`;
    card.style.animation = `fadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) both`;
  });
}

// Init on page load
document.addEventListener('DOMContentLoaded', () => {
  // Ensure home is the active page
  navigateTo('home');
  staggerCards();
});
