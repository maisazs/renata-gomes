/* =============================================
   RENATA FERREIRA — script.js
============================================= */

// ── NAV SCROLL EFFECT ──────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── REVEAL ON SCROLL ───────────────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ── SMOOTH ANCHOR SCROLL ───────────────────
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = document.getElementById('nav').offsetHeight;
    window.scrollTo({
      top: target.offsetTop - offset,
      behavior: 'smooth',
    });
  });
});

// ── CARD HOVER TILT ────────────────────────
document.querySelectorAll('.para-quem__card, .dep__card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    card.style.transform = `translateY(-6px) rotateX(${y}deg) rotateY(${x}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
  });
});

// ── HERO BLOB PARALLAX ─────────────────────
const blob1 = document.querySelector('.blob-1');
const blob2 = document.querySelector('.blob-2');
if (blob1 && blob2) {
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);
    blob1.style.transform = `translate(${x * 24}px, ${y * 24}px)`;
    blob2.style.transform = `translate(${x * -16}px, ${y * -16}px)`;
  }, { passive: true });
}

// ── STAGGER CHILDREN ON GRID ───────────────
document.querySelectorAll('.para-quem__grid, .dep__grid, .como__steps').forEach((grid) => {
  const items = grid.querySelectorAll('.reveal');
  items.forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.1}s`;
  });
});

// ── CTA PULSE ─────────────────────────────
const ctaBtn = document.querySelector('.btn--primary.btn--large');
if (ctaBtn) {
  setInterval(() => {
    ctaBtn.style.boxShadow = '0 0 0 8px rgba(200,150,108,0.2)';
    setTimeout(() => {
      ctaBtn.style.boxShadow = '';
    }, 600);
  }, 3200);
}
