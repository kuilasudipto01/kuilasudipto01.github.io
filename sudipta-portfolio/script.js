// Navbar scroll state
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 24);
});

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('main section[id], main footer[id]');
const navItems = document.querySelectorAll('.nav-link');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -48% 0px' }
);

sections.forEach((sec) => navObserver.observe(sec));

// Scroll reveal animation
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

reveals.forEach((el) => revealObserver.observe(el));

// Interactive cursor spotlight on focus cards
document.querySelectorAll('.glow-card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

// Typing effect in About headline
const roles = [
  'First-Year CSE Student',
  'Python & Web Dev Builder',
  'Curious AI Explorer',
  'Sketchpad Creator & Gamer',
];
const typingEl = document.getElementById('typingText');
let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = true;

function typeLoop() {
  const current = roles[roleIndex];

  if (deleting) {
    charIndex--;
    typingEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeLoop, 320);
      return;
    }
    setTimeout(typeLoop, 38);
  } else {
    charIndex++;
    typingEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 2200);
      return;
    }
    setTimeout(typeLoop, 62);
  }
}

setTimeout(typeLoop, 2200);

// Copy email button with toast
const copyBtn = document.getElementById('copyEmailBtn');
const toast = document.getElementById('toast');
let toastTimer;

copyBtn.addEventListener('click', async () => {
  const email = 'sudiptokuila@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    toast.textContent = 'Email copied to clipboard!';
  } catch {
    toast.textContent = `Copy manually: ${email}`;
  }
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
});
