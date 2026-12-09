// Update copyright year automatically
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Elements for scroll-linked animations
const navbar = document.getElementById("navbar");
const scrollProgress = document.getElementById("scrollProgress");
const logoBannerInner = document.getElementById("logoBannerInner");
const kineticTrack = document.getElementById("kineticTrack");
const iphoneFrame = document.getElementById("iphoneFrame");
const heroContent = document.querySelector(".hero-content");
const setsunaGallery = document.getElementById("setsunaGallery");

// Mouse tilt state (blended smoothly with scroll motion)
let pointerRotateX = 0;
let pointerRotateY = 0;

if (iphoneFrame && !prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
  const heroVisual = iphoneFrame.parentElement;
  heroVisual.addEventListener("mousemove", (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    pointerRotateY = x * 14;
    pointerRotateX = -y * 12;
  });
  heroVisual.addEventListener("mouseleave", () => {
    pointerRotateX = 0;
    pointerRotateY = 0;
  });
}

// Scroll-driven animation loop (60fps via rAF)
let ticking = false;

function updateScrollAnimations() {
  ticking = false;
  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

  // 1. Navbar elevation
  if (navbar) {
    navbar.classList.toggle("scrolled", scrollY > 24);
  }

  // 2. Top scroll progress bar
  if (scrollProgress) {
    scrollProgress.style.transform = `scaleX(${progress})`;
  }

  if (prefersReducedMotion) return;

  // 3. Full-width logo banner subtle scroll scale & parallax
  if (logoBannerInner) {
    const bannerRatio = Math.min(scrollY / 600, 1);
    const scale = 1 - bannerRatio * 0.04;
    const translateY = scrollY * 0.12;
    logoBannerInner.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
    logoBannerInner.style.opacity = String(1 - bannerRatio * 0.35);
  }

  // 4. Hero parallax & iPhone 3D float on scroll
  const heroRatio = Math.min(Math.max((scrollY - 220) / 650, 0), 1);
  if (heroContent) {
    heroContent.style.transform = `translate3d(0, ${heroRatio * 24}px, 0)`;
  }
  if (iphoneFrame) {
    const scrollFloatY = -heroRatio * 34;
    const scrollRotZ = heroRatio * -3.5;
    const scrollScale = 1 + heroRatio * 0.035;
    iphoneFrame.style.transform =
      `translate3d(0, ${scrollFloatY}px, 0) ` +
      `rotateX(${pointerRotateX}deg) rotateY(${pointerRotateY}deg) ` +
      `rotateZ(${scrollRotZ}deg) scale(${scrollScale})`;
  }

  // 5. Kinetic typography band horizontal slide linked to scroll
  if (kineticTrack) {
    const shiftX = -scrollY * 0.35;
    kineticTrack.style.transform = `translate3d(${shiftX}px, 0, 0)`;
  }

  // 6. Featured app gallery subtle depth float as it enters viewport
  if (setsunaGallery) {
    const rect = setsunaGallery.getBoundingClientRect();
    const viewCenter = window.innerHeight * 0.5;
    const distFromCenter = (rect.top + rect.height * 0.5 - viewCenter) / window.innerHeight;
    const clamped = Math.max(-1, Math.min(1, distFromCenter));
    const galleryY = clamped * 14;
    setsunaGallery.style.transform = `translate3d(0, ${galleryY}px, 0)`;
  }
}

function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(updateScrollAnimations);
    ticking = true;
  }
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll, { passive: true });
updateScrollAnimations();

// Smooth pointer tilt refresh when stationary
if (iphoneFrame && !prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
  iphoneFrame.parentElement.addEventListener("mousemove", onScroll, { passive: true });
  iphoneFrame.parentElement.addEventListener("mouseleave", onScroll, { passive: true });
}

// Scroll reveal observer (staggered directional + blur reveal)
const revealTargets = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// Active navigation link highlighting on scroll
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute("id");
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    });
  },
  { threshold: 0.35 }
);

sections.forEach((sec) => sectionObserver.observe(sec));

// Spotlight glow effect on cards
document.querySelectorAll(".spotlight-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });
});

// Hero iPhone screenshot switcher (auto + manual)
const heroScreenImg = document.getElementById("heroScreenImg");
const ssDots = Array.from(document.querySelectorAll(".ss-dot"));
let currentSsIndex = 0;

function setHeroScreenshot(index) {
  if (!heroScreenImg || ssDots.length === 0) return;
  currentSsIndex = index % ssDots.length;
  const targetDot = ssDots[currentSsIndex];
  const nextSrc = targetDot.getAttribute("data-src");
  if (!nextSrc) return;

  heroScreenImg.style.opacity = "0.25";
  setTimeout(() => {
    heroScreenImg.src = nextSrc;
    heroScreenImg.style.opacity = "1";
  }, 150);

  ssDots.forEach((dot, i) => dot.classList.toggle("active", i === currentSsIndex));
}

if (ssDots.length > 0) {
  let ssTimer = setInterval(() => setHeroScreenshot(currentSsIndex + 1), 4200);
  ssDots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      clearInterval(ssTimer);
      setHeroScreenshot(idx);
      ssTimer = setInterval(() => setHeroScreenshot(currentSsIndex + 1), 4200);
    });
  });
}

// Screenshot Lightbox modal
const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightboxBtn = document.getElementById("closeLightboxBtn");

function closeLightbox() {
  if (!lightboxModal) return;
  lightboxModal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".ss-thumb").forEach((thumb) => {
  thumb.addEventListener("click", () => {
    const fullSrc = thumb.getAttribute("data-full");
    if (!fullSrc || !lightboxModal || !lightboxImg) return;
    lightboxImg.src = fullSrc;
    lightboxModal.hidden = false;
    document.body.style.overflow = "hidden";
  });
});

if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", closeLightbox);
if (lightboxModal) {
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });
}

// Privacy Policy modal
const privacyModal = document.getElementById("privacyModal");
const openBtns = [
  document.getElementById("openPrivacyBtn"),
  document.getElementById("footerPrivacyBtn"),
].filter(Boolean);
const closeBtn = document.getElementById("closePrivacyBtn");

function openModal() {
  if (!privacyModal) return;
  privacyModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  if (!privacyModal) return;
  privacyModal.hidden = true;
  document.body.style.overflow = "";
}

openBtns.forEach((btn) => btn.addEventListener("click", openModal));
if (closeBtn) closeBtn.addEventListener("click", closeModal);
if (privacyModal) {
  privacyModal.addEventListener("click", (e) => {
    if (e.target === privacyModal) closeModal();
  });
}
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (privacyModal && !privacyModal.hidden) closeModal();
    if (lightboxModal && !lightboxModal.hidden) closeLightbox();
  }
});
