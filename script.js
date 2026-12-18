
/* =========================================
   AVENOR INTERIORS
   Interactive Website JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     1. PAGE LOADER
  ===================================== */

  const loader = document.getElementById("loader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader?.classList.add("hidden");
    }, 900);
  });

  // Fallback if external images or fonts load slowly
  setTimeout(() => {
    loader?.classList.add("hidden");
  }, 4000);


  /* =====================================
     2. STICKY NAVIGATION
  ===================================== */

  const header = document.getElementById("header");

  function updateHeader() {
    header?.classList.toggle("scrolled", window.scrollY > 60);
  }

  updateHeader();

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });


  /* =====================================
     3. MOBILE NAVIGATION
  ===================================== */

  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");
  const navLinks = navigation?.querySelectorAll("a");

  function closeMenu() {
    menuToggle?.classList.remove("active");
    navigation?.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }

  menuToggle?.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    document.body.classList.toggle("menu-open", isOpen);

  });

  navLinks?.forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
      closeLightbox();
    }
  });


  /* =====================================
     4. SCROLL REVEAL ANIMATIONS
  ===================================== */

  const revealElements = document.querySelectorAll(
    ".reveal, .reveal-image"
  );

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !reducedMotion) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }


  /* =====================================
     5. GSAP SCROLL ANIMATIONS
  ===================================== */

  if (
    window.gsap &&
    window.ScrollTrigger &&
    !reducedMotion
  ) {

    gsap.registerPlugin(ScrollTrigger);

    // Hero cinematic image movement
    gsap.to(".hero-image", {
      scale: 1.15,
      yPercent: 12,
      ease: "none",

      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // About image parallax
    gsap.to(".about-image", {
      backgroundPosition: "center 70%",
      ease: "none",

      scrollTrigger: {
        trigger: ".about-feature",
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    // Staggered service cards
    gsap.from(".service-card", {
      y: 55,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ".service-grid",
        start: "top 80%"
      }
    });

    // Portfolio entrance
    gsap.from(".portfolio-item", {
      y: 45,
      opacity: 0,
      duration: 0.9,
      stagger: 0.18,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ".portfolio-grid",
        start: "top 80%"
      }
    });

    // Process timeline
    gsap.from(".process-item", {
      x: -35,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power2.out",

      scrollTrigger: {
        trigger: ".process-list",
        start: "top 80%"
      }
    });

    ScrollTrigger.refresh();

  }


  /* =====================================
     6. PORTFOLIO FILTERS
  ===================================== */

  const filterButtons = document.querySelectorAll(".filter-btn");

  const portfolioItems = document.querySelectorAll(
    ".portfolio-item"
  );

  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      const selectedFilter = button.dataset.filter;

      filterButtons.forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      portfolioItems.forEach(item => {

        const category = item.dataset.category;

        const shouldShow =
          selectedFilter === "all" ||
          category === selectedFilter;

        item.classList.toggle(
          "filtered-out",
          !shouldShow
        );

      });

    });

  });


  /* =====================================
     7. PORTFOLIO IMAGE LIGHTBOX
  ===================================== */

  const lightbox = document.getElementById("lightbox");

  const lightboxImage = document.getElementById(
    "lightboxImage"
  );

  const lightboxClose = document.getElementById(
    "lightboxClose"
  );

  const portfolioImageURLs = {

    "portfolio-one":
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90",

    "portfolio-two":
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=90",

    "portfolio-three":
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90",

    "portfolio-four":
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90"

  };

  function openLightbox(imageURL) {

    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = imageURL;

    lightbox.classList.add("active");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    lightboxClose?.focus();

  }

  function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("active");

    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (lightboxImage) {
      lightboxImage.src = "";
    }

  }

  document.querySelectorAll(".portfolio-image").forEach(button => {

    button.addEventListener("click", () => {

      const imageKey = button.dataset.image;

      const imageURL = portfolioImageURLs[imageKey];

      if (imageURL) {
        openLightbox(imageURL);
      }

    });

  });

  lightboxClose?.addEventListener("click", closeLightbox);

  lightbox?.addEventListener("click", event => {

    if (event.target === lightbox) {
      closeLightbox();
    }

  });


  /* =====================================
     8. TESTIMONIAL CAROUSEL
  ===================================== */

  const testimonials = [

    {
      quote:
        "A home should feel like an extension of who you are.",

      author:
        "ILLUSTRATIVE CLIENT MESSAGE"
    },

    {
      quote:
        "True elegance is found in the details that make a space feel personal.",

      author:
        "ILLUSTRATIVE CLIENT MESSAGE"
    },

    {
      quote:
        "The most meaningful spaces are designed around the way we live.",

      author:
        "ILLUSTRATIVE CLIENT MESSAGE"
    }

  ];

  let testimonialIndex = 0;

  const testimonialText = document.getElementById(
    "testimonialText"
  );

  const testimonialAuthor = document.getElementById(
    "testimonialAuthor"
  );

  const testimonialCount = document.getElementById(
    "testimonialCount"
  );

  function updateTestimonial() {

    const current = testimonials[testimonialIndex];

    if (!testimonialText) return;

    testimonialText.style.opacity = "0";

    setTimeout(() => {

      testimonialText.textContent = current.quote;

      if (testimonialAuthor) {
        testimonialAuthor.textContent = current.author;
      }

      if (testimonialCount) {

        testimonialCount.textContent =
          `0${testimonialIndex + 1} / 0${testimonials.length}`;

      }

      testimonialText.style.opacity = "1";

    }, 200);

  }

  document.getElementById("testimonialNext")
    ?.addEventListener("click", () => {

      testimonialIndex =
        (testimonialIndex + 1) % testimonials.length;

      updateTestimonial();

    });

  document.getElementById("testimonialPrev")
    ?.addEventListener("click", () => {

      testimonialIndex =
        (testimonialIndex - 1 + testimonials.length) %
        testimonials.length;

      updateTestimonial();

    });


  /* =====================================
     9. FAQ ACCORDION
  ===================================== */

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {

    item.addEventListener("toggle", () => {

      if (item.open) {

        faqItems.forEach(otherItem => {

          if (otherItem !== item) {
            otherItem.open = false;
          }

        });

      }

    });

  });


  /* =====================================
     10. SMOOTH ANCHOR NAVIGATION
  ===================================== */

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetID = link.getAttribute("href");

      if (!targetID || targetID === "#") return;

      const target = document.querySelector(targetID);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start"
      });

    });

  });


  /* =====================================
     11. FOOTER YEAR
  ===================================== */

  const footerCopyright = document.querySelector(
    ".footer-bottom span"
  );

  if (footerCopyright) {

    footerCopyright.textContent =
      `© ${new Date().getFullYear()} AVENOR INTERIORS`;

  }


  /* =====================================
     12. INITIALIZE
  ===================================== */

  console.log(
    "AVENOR INTERIORS — Experience initialized."
  );

});
