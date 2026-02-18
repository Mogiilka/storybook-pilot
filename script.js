const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const surpriseBtn = document.getElementById("surpriseBtn");
const progressBar = document.getElementById("progressBar");
const roleCycle = document.getElementById("roleCycle");
const spotlight = document.getElementById("spotlight");
const heroParallax = document.getElementById("heroParallax");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const roles = [
  "product design",
  "brand systems",
  "interaction design",
  "motion identity",
  "design strategy",
];

let roleIndex = 0;
let scrollTicking = false;

function getStoredTheme() {
  try {
    return localStorage.getItem("portfolio-theme");
  } catch (error) {
    return null;
  }
}

function storeTheme(theme) {
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch (error) {
    // Ignore storage failures in restricted environments.
  }
}

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  storeTheme(theme);
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "Theme" : "Night";
  }
}

function setupThemeToggle() {
  const saved = getStoredTheme();
  if (saved === "light" || saved === "dark") {
    applyTheme(saved);
  }

  if (!themeToggle) {
    return;
  }

  themeToggle.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

function updateProgressBar() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  if (progressBar) {
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }
}

function onScroll() {
  if (scrollTicking) {
    return;
  }
  scrollTicking = true;
  window.requestAnimationFrame(() => {
    updateProgressBar();
    scrollTicking = false;
  });
}

function setupRevealObserver() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) {
    return;
  }

  if (reducedMotion) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.16 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

function setupRoleCycle() {
  if (!roleCycle || reducedMotion) {
    return;
  }

  window.setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleCycle.style.opacity = "0.1";

    window.setTimeout(() => {
      roleCycle.textContent = roles[roleIndex];
      roleCycle.style.opacity = "1";
    }, 180);
  }, 2200);
}

function setupSurpriseButton() {
  if (!surpriseBtn) {
    return;
  }

  surpriseBtn.addEventListener("click", () => {
    const cards = Array.from(document.querySelectorAll(".project-card"));
    if (!cards.length) {
      return;
    }

    const randomCard = cards[Math.floor(Math.random() * cards.length)];
    randomCard.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    randomCard.classList.remove("pulse");
    void randomCard.offsetWidth;
    randomCard.classList.add("pulse");
  });
}

function setupSpotlight() {
  if (!spotlight || reducedMotion) {
    return;
  }

  const supportsHoverPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!supportsHoverPointer) {
    return;
  }

  document.addEventListener("pointermove", (event) => {
    spotlight.classList.add("active");
    spotlight.style.transform = `translate(${event.clientX - 190}px, ${event.clientY - 190}px)`;
  });
}

function setupHeroParallax() {
  if (!heroParallax || reducedMotion) {
    return;
  }

  const cards = heroParallax.querySelectorAll(".hero-card");
  if (!cards.length) {
    return;
  }

  heroParallax.addEventListener("pointermove", (event) => {
    const rect = heroParallax.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    cards.forEach((card, index) => {
      const depth = (index + 1) * 5;
      card.style.transform = `translate(${x * depth}px, ${y * depth}px) rotate(${x * 8}deg)`;
    });
  });

  heroParallax.addEventListener("pointerleave", () => {
    cards.forEach((card) => {
      card.style.transform = "";
    });
  });
}

function setupMagneticElements() {
  if (reducedMotion) {
    return;
  }

  const magneticElements = document.querySelectorAll(".magnetic");
  magneticElements.forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      element.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
    });

    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });
}

function setCurrentYear() {
  const yearNode = document.getElementById("year");
  if (yearNode) {
    yearNode.textContent = String(new Date().getFullYear());
  }
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", updateProgressBar);

setupThemeToggle();
setupRevealObserver();
setupRoleCycle();
setupSurpriseButton();
setupSpotlight();
setupHeroParallax();
setupMagneticElements();
setCurrentYear();
updateProgressBar();
