gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
const tl = gsap.timeline();

tl.from(".content-logo h1", {
  y: -30,
  opacity: 0,
  duration: 1,
  delay: 1,
});

// sec2.

gsap.from(".box1", {
  x: "-100%",
  opacity: 0,
  duration: 1,
  delay: 0.3,
  scrollTrigger: {
    trigger: ".sec2",
    start: "top 0%",
    end: "top 100%",
    scrub: 3,
  },
});

// Animate box2 from the right during scroll
gsap.from(".box2", {
  x: "100%",
  opacity: 0,
  duration: 1,
  delay: 0.3,
  scrollTrigger: {
    trigger: ".sec2",
    start: "top 0%",
    end: "top 100%",
    scrub: 3,
  },
});

/* Smooth Scroll for Anchor Links */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    gsap.to(window, {
      duration: 1.2,
      scrollTo: { y: target, offsetY: 50 },
      ease: "power2.inOut",
    });
  });
});

/* Navbar Fade Down (no scroll jump) */
// gsap.from(".navbar", {
//   opacity: 0,
//   yPercent: -30, // % instead of px avoids pushing scrollbars
//   duration: 1,
//   ease: "power2.out",
// });

/* Hero Text Animation */
gsap.from(".parallax-bg h1", {
  opacity: 0,
  scale: 0.95,
  duration: 1.2,
  delay: 0.3,
  ease: "power2.out",
});

gsap.from(".parallax-bg h3", {
  opacity: 0,
  scale: 0.95,
  duration: 1,
  delay: 0.6,
  ease: "power2.out",
});

/* "Explore!" Button Pulse */
gsap.from(".gotofeature", {
  opacity: 0,
  scale: 0.7,
  duration: 1,
  delay: 1,
  ease: "back.out(1.7)",
});

/* Sub-Containers */
gsap.from(".sec1-container .sub-container", {
  scrollTrigger: {
    trigger: ".sec1-container",
    start: "top 85%",
    toggleActions: "play none none reverse",
  },
  opacity: 0,
  scale: 0.9, // scale instead of big y
  duration: 0.8,
  stagger: 0.2,
  ease: "power2.out",
});

/* Section 2 Title */
gsap.from(".sec2 h1:first-child", {
  scrollTrigger: {
    trigger: ".sec2 h1:first-child",
    start: "top 85%",
  },
  opacity: 0,
  scale: 0.95,
  duration: 1,
});

/* Features Box Zoom */
gsap.from(".features > div", {
  scrollTrigger: {
    trigger: ".features",
    start: "top 85%",
    toggleActions: "play none none reverse",
  },
  opacity: 0,
  scale: 0.8,
  duration: 0.8,
  stagger: 0.15,
  ease: "back.out(1.7)",
});

/* Footer Columns */
gsap.from(".zero > div", {
  scrollTrigger: {
    trigger: ".footer",
    start: "top 90%",
    toggleActions: "play none none reverse",
  },
  opacity: 0,
  scale: 0.9,
  duration: 1,
  stagger: 0.2,
  ease: "power2.out",
});

/* Footer Copyright */
gsap.from(".lower h4", {
  scrollTrigger: {
    trigger: ".lower",
    start: "top 95%",
  },
  opacity: 0,
  scale: 0.95,
  duration: 1,
});
