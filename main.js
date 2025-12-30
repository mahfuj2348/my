// Always start page from top (fix scroll jumping on refresh / back)
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}
window.addEventListener("load", () => {
  window.scrollTo(0, 0);
});

// Dynamic footer year
const footerYearEl = document.getElementById("footer-year");
if (footerYearEl) {
  footerYearEl.textContent = `© ${new Date().getFullYear()} Mahfuj`;
}

// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
  });

  nav.addEventListener("click", (e) => {
    if (e.target.classList.contains("nav__link")) {
      nav.classList.remove("open");
      navToggle.classList.remove("open");
    }
  });
}

// Header scroll state + active nav link on scroll
const headerEl = document.getElementById("header");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav__link");

function onScroll() {
  const offset = window.scrollY || window.pageYOffset;

  if (headerEl) {
    if (offset > 40) {
      headerEl.classList.add("scrolled");
    } else {
      headerEl.classList.remove("scrolled");
    }
  }

  let currentId = "";
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const top = rect.top + window.scrollY - 140;
    if (offset >= top) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (href === `#${currentId}`) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

window.addEventListener("scroll", onScroll);
onScroll();

// Typewriter effect
const roles = [
  "Digital Marketer",
  "SEO Specialist",
  "Content Writer",
  "WordPress Developer",
];

const typewriterText = document.getElementById("typewriter-text");
let roleIndex = 0;
let charIndex = 0;
let typingDirection = 1;

function typeLoop() {
  if (!typewriterText) return;

  const currentRole = roles[roleIndex];

  if (typingDirection === 1) {
    charIndex++;
    if (charIndex === currentRole.length + 3) {
      typingDirection = -1;
      setTimeout(typeLoop, 900);
      typewriterText.textContent = currentRole;
      return;
    }
  } else {
    charIndex--;
    if (charIndex <= 0) {
      typingDirection = 1;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  typewriterText.textContent = currentRole.slice(0, Math.max(0, charIndex));
  const delay = typingDirection === 1 ? 90 : 45;
  setTimeout(typeLoop, delay);
}

typeLoop();

// Smooth stat counter
const statEls = document.querySelectorAll(".stat-number");
let statsAnimated = false;

function animateStats() {
  if (statsAnimated) return;

  statEls.forEach((el) => {
    const target = Number(el.getAttribute("data-target") || "0");
    let current = 0;
    const duration = 1200;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      current = Math.round(target * eased);
      el.textContent = current.toString();
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  });

  statsAnimated = true;
}

// Use IntersectionObserver for stat animation
const heroStats = document.querySelector(".hero__stats");
if ("IntersectionObserver" in window && heroStats) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateStats();
          observer.disconnect();
        }
      });
    },
    { threshold: 0.4 }
  );
  observer.observe(heroStats);
} else {
  // Fallback
  window.addEventListener("load", animateStats);
}

// Progress bar animation
const progressBars = document.querySelectorAll(".progress-fill");
const progressPercents = document.querySelectorAll(".progress-percent");
let progressAnimated = false;

function animateProgressBars() {
  if (progressAnimated) return;

  progressBars.forEach((bar, index) => {
    const width = bar.getAttribute("data-width");
    const targetPercent = Number(width);

    // Animate the bar width (slower, with a staggered start)
    setTimeout(() => {
      bar.style.width = `${targetPercent}%`;
    }, index * 300);

    // Animate the percentage text with a longer duration for a slower count-up
    const percentEl = progressPercents[index];
    if (percentEl) {
      let current = 0;
      const duration = 6000; // slower: 6 seconds
      const delay = index * 300;

      setTimeout(() => {
        const start = performance.now();
        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          current = Math.round(targetPercent * eased);
          percentEl.textContent = `${current}%`;
          if (progress < 1) {
            requestAnimationFrame(update);
          }
        }
        requestAnimationFrame(update);
      }, delay);
    }
  });

  progressAnimated = true;
}

// Use IntersectionObserver for progress bar animation
const progressSection = document.getElementById("skills-progress");
if ("IntersectionObserver" in window && progressSection) {
  const progressObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateProgressBars();
          progressObserver.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );
  progressObserver.observe(progressSection);
} else {
  // Fallback
  window.addEventListener("load", () => {
    setTimeout(animateProgressBars, 1000);
  });
}

// GSAP animations
if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);

  // Hero entry
  gsap.from(".hero__content", {
    opacity: 0,
    y: 40,
    duration: 1.1,
    ease: "power3.out",
  });

  gsap.from(".hero-glass", {
    opacity: 0,
    y: 60,
    scale: 0.9,
    duration: 1.2,
    ease: "power3.out",
    delay: 0.1,
  });

  // Reveal sections on scroll
  document.querySelectorAll(".reveal-up").forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 78%",
        },
      }
    );
  });

  // Parallax effect on hero background orbs
  const orbs = document.querySelectorAll(".bg-orb");
  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    orbs.forEach((orb, index) => {
      const strength = (index + 1) * 10;
      gsap.to(orb, {
        x: -x * strength,
        y: -y * strength,
        duration: 0.9,
        ease: "power2.out",
      });
    });
  });
}


