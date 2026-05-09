/* =============================================
   KRISHAN MURAREE VERMA — PORTFOLIO JS
   ============================================= */

// ── NAVBAR SCROLL EFFECT ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ── ACTIVE NAV LINK ON SCROLL ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  sections.forEach(section => {
    const top = section.offsetTop - 90;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + id) {
          link.style.color = 'var(--accent)';
        }
      });
    }
  });
});

// ── REVEAL ON SCROLL ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── PROFILE IMAGE HANDLER ──
const profileImg = document.getElementById('profile-img');
const photoPlaceholder = document.getElementById('photo-placeholder');

if (profileImg) {
  profileImg.addEventListener('load', () => {
    if (photoPlaceholder) photoPlaceholder.style.display = 'none';
  });
  profileImg.addEventListener('error', () => {
    profileImg.style.display = 'none';
    if (photoPlaceholder) photoPlaceholder.style.display = 'flex';
  });
}

// ── SMOOTH SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offsetTop = target.offsetTop - (navbar ? navbar.offsetHeight : 0);
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  });
});

// ── TYPING EFFECT ON ROLE TAG ──
const roleTag = document.querySelector('.role-tag');
if (roleTag) {
  const roles = [
    'Performance Marketer',
    'Google Ads Expert',
    'Meta Ads Specialist',
    'Digital Strategist'
  ];
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function typeRole() {
    const current = roles[roleIdx];
    if (isDeleting) {
      roleTag.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeRole, 400);
        return;
      }
      setTimeout(typeRole, 55);
    } else {
      roleTag.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        isDeleting = true;
        setTimeout(typeRole, 2000);
        return;
      }
      setTimeout(typeRole, 85);
    }
  }
  setTimeout(typeRole, 1800);
}

// ── SUBTLE CURSOR GLOW ──
const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed;
  width: 320px; height: 320px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(37,99,235,0.05) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
  transform: translate(-50%, -50%);
  transition: left 0.12s ease, top 0.12s ease;
  display: none;
`;
document.body.appendChild(glow);
document.addEventListener('mousemove', (e) => {
  glow.style.display = 'block';
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});
