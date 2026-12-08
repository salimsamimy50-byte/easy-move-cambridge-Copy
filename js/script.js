
// =========================================================
// EASY MOVE CAMBRIDGE - MAIN JAVASCRIPT
// =========================================================

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

  // Open or close the mobile menu
  menuToggle.addEventListener("click", function () {
    mainNav.classList.toggle("open");

    if (mainNav.classList.contains("open")) {
      menuToggle.textContent = "Close";
    } else {
      menuToggle.textContent = "Menu";
    }
  });

  // Close menu when a navigation link is clicked
  const navLinks = mainNav.querySelectorAll("a");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("open");
      menuToggle.textContent = "Menu";
    });
  });
}


// SCROLL REVEAL ANIMATIONS
const revealElements = document.querySelectorAll(
  ".section-title, .service-card, .card, .step, .cta"
);

// Only use animations if the visitor has not requested reduced motion
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

  revealElements.forEach(function (element) {
    element.classList.add("reveal");
  });

  const revealObserver = new IntersectionObserver(function (entries, observer) {

    entries.forEach(function (entry) {

      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(function (element) {
    revealObserver.observe(element);
  });
}
