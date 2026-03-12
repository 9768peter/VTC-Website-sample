// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;
    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();

    const headerOffset = document.querySelector(".site-header")?.offsetHeight || 0;
    const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - headerOffset + 4;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });

    const navLinks = document.getElementById("navLinks");
    const navToggle = document.getElementById("navToggle");
    if (navLinks?.classList.contains("open")) {
      navLinks.classList.remove("open");
      navToggle?.classList.remove("active");
    }
  });
});

// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    navLinks.classList.toggle("open");
  });

  navLinks.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof HTMLAnchorElement) {
      navLinks.classList.remove("open");
      navToggle.classList.remove("active");
    }
  });
}

// Dropdown handling for mobile
document.querySelectorAll(".nav-dropdown-toggle").forEach((button) => {
  button.addEventListener("click", (event) => {
    const parent = button.closest(".nav-dropdown");
    if (!parent) return;

    if (window.innerWidth <= 768) {
      event.preventDefault();
      parent.classList.toggle("open");
    }
  });
});

// Scroll reveal animations using IntersectionObserver
const revealElements = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window && revealElements.length > 0) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const delay = target.getAttribute("data-reveal-delay");

          if (delay) {
            setTimeout(() => {
              target.classList.add("is-visible");
            }, parseInt(delay, 10));
          } else {
            target.classList.add("is-visible");
          }

          observer.unobserve(target);
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("is-visible"));
}

// Scroll to top button
const scrollToTopButton = document.getElementById("scrollToTop");

if (scrollToTopButton) {
  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY || window.pageYOffset;
    if (scrolled > 300) {
      scrollToTopButton.classList.add("visible");
    } else {
      scrollToTopButton.classList.remove("visible");
    }
  });

  scrollToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// Simple testimonial slider
const testimonialTrack = document.getElementById("testimonialTrack");
const testimonialDotsContainer = document.getElementById("testimonialDots");

if (testimonialTrack && testimonialDotsContainer) {
  const slides = Array.from(
    testimonialTrack.querySelectorAll(".testimonial-card")
  );

  if (slides.length > 0) {
    let currentIndex = 0;
    let autoPlayId;

    const createDots = () => {
      slides.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.className = "testimonial-dot";
        dot.setAttribute("type", "button");
        dot.setAttribute("aria-label", `Show testimonial ${index + 1}`);
        dot.addEventListener("click", () => goToSlide(index, false));
        testimonialDotsContainer.appendChild(dot);
      });
    };

    const updateActiveState = () => {
      slides.forEach((slide, index) => {
        slide.classList.toggle("is-active", index === currentIndex);
      });

      const dots = Array.from(
        testimonialDotsContainer.querySelectorAll(".testimonial-dot")
      );

      dots.forEach((dot, index) => {
        dot.classList.toggle("is-active", index === currentIndex);
      });
    };

    const goToSlide = (index, shouldRestartAutoPlay = true) => {
      currentIndex = (index + slides.length) % slides.length;
      updateActiveState();

      if (shouldRestartAutoPlay) {
        restartAutoPlay();
      }
    };

    const startAutoPlay = () => {
      if (autoPlayId) window.clearInterval(autoPlayId);
      autoPlayId = window.setInterval(() => {
        goToSlide(currentIndex + 1, false);
      }, 6500);
    };

    const restartAutoPlay = () => {
      startAutoPlay();
    };

    createDots();
    goToSlide(0, false);
    startAutoPlay();
  }
}

// Set current year in footer
const currentYearSpan = document.getElementById("currentYear");
if (currentYearSpan) {
  currentYearSpan.textContent = new Date().getFullYear().toString();
}

