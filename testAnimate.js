// // testAnimate.js
document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // ===== Navbar Animation =====
    gsap.from(".navbar", {
        y: -80,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    // ===== Rules Section Animation =====
    gsap.from("#rules h1", {
        scrollTrigger: {
            trigger: "#rules",
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    });

    gsap.from(".mainrules", {
        scrollTrigger: {
            trigger: ".mainrules",
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        y: 60,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power2.out"
    });

    // ===== Test Container Animation =====
    gsap.from(".container", {
        scrollTrigger: {
            trigger: ".container",
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        scale: 0.9,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.7)"
    });

    // ===== Test Result Animation =====
    gsap.from("#test-result", {
        scrollTrigger: {
            trigger: "#test-result",
            start: "top 90%",
            toggleActions: "play none none reverse"
        },
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out"
    });

    // ===== Buttons Hover Animation =====
    document.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("mouseenter", () => {
            gsap.to(btn, {
                scale: 1.05,
                duration: 0.2,
                ease: "power1.out"
            });
        });
        btn.addEventListener("mouseleave", () => {
            gsap.to(btn, {
                scale: 1,
                duration: 0.2,
                ease: "power1.out"
            });
        });
    });
});
