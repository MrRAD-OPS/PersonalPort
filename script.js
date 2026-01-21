document.getElementById("year").textContent = new Date().getFullYear();

// Theme Toggle Logic (Preserved)
(function () {
  const storageKey = "rd-theme";
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const prefersLight = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : { matches: false };
  let canStore = true;

  try { localStorage.getItem(storageKey); } catch (e) { canStore = false; }

  const getPreferredTheme = () => {
    const stored = canStore ? localStorage.getItem(storageKey) : null;
    if (stored === "light" || stored === "dark") return stored;
    return prefersLight.matches ? "light" : "dark";
  };

  const applyTheme = (theme) => {
    const mode = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", mode);
    if (canStore) localStorage.setItem(storageKey, mode);
    if (toggle) {
      const isLight = mode === "light";
      toggle.setAttribute("aria-pressed", String(isLight));
      toggle.classList.toggle("is-light", isLight);
      const label = toggle.querySelector(".theme-label");
      if (label) label.textContent = isLight ? "Switch to dark mode" : "Switch to light mode";
    }
  };

  applyTheme(getPreferredTheme());
  toggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(current);
  });
})();

// Navigation Toggle Logic
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');
const navLinks = document.querySelectorAll('.main-nav a');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mainNav.classList.toggle('active');
    document.body.style.overflow = mainNav.classList.contains('active') ? 'hidden' : 'auto';
  });
}

// Close menu when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    mainNav.classList.remove('active');
    document.body.style.overflow = 'auto';
  });
});

// --- REVEAL ON SCROLL LOGIC ---
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      // Uncomment the line below if you want the animation to happen only once
      // revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1, // Trigger when 10% of the element is visible
  rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits the viewport
});

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});