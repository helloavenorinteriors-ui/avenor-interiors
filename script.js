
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

  "portfolio-four":
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",

  "portfolio-two":
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1800&q=90",

  "portfolio-five":
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1800&q=90",

  "portfolio-three":
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90",

  "portfolio-six":
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1800&q=90"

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
        "THE AVENOR DESIGN PHILOSOPHY"
    },

    {
      quote:
        "True elegance is found in the details that make a space feel personal.",

      author:
        "THE AVENOR DESIGN PHILOSOPHY"
    },

    {
      quote:
        "The most meaningful spaces are designed around the way we live.",

      author:
        "THE AVENOR DESIGN PHILOSOPHY"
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

     /* =====================================
     13. MAILCHIMP NEWSLETTER — INLINE SIGNUP
  ===================================== */

  const newsletterForm = document.getElementById(
    "mc-embedded-subscribe-form"
  );

  const newsletterEmail = document.getElementById("mce-EMAIL");
  const newsletterButton = document.getElementById("mc-embedded-subscribe");

  const newsletterResponses = document.getElementById("mce-responses");
  const newsletterError = document.getElementById("mce-error-response");
  const newsletterSuccess = document.getElementById("mce-success-response");

  if (
    newsletterForm &&
    newsletterEmail &&
    newsletterButton &&
    newsletterResponses &&
    newsletterError &&
    newsletterSuccess
  ) {

    function showNewsletterMessage(type, message) {

      newsletterError.textContent = "";
      newsletterSuccess.textContent = "";

      newsletterError.style.display = "none";
      newsletterSuccess.style.display = "none";

      const target =
        type === "success" ? newsletterSuccess : newsletterError;

      target.textContent = message;
      target.style.display = "block";

      newsletterResponses.dataset.state = type;
    }

    newsletterForm.addEventListener("submit", event => {

      event.preventDefault();

      const email = newsletterEmail.value.trim();

      const honeypot = newsletterForm.querySelector(
        'input[name="b_fc38b58fa0867402d8a54e032_0462e785c2"]'
      );

      if (!email) {
        showNewsletterMessage(
          "error",
          "Please enter your email address."
        );
        newsletterEmail.focus();
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        showNewsletterMessage(
          "error",
          "Please enter a valid email address."
        );
        newsletterEmail.focus();
        return;
      }

      if (honeypot && honeypot.value.trim() !== "") return;

      const originalButtonHTML = newsletterButton.innerHTML;

      newsletterButton.disabled = true;
      newsletterButton.setAttribute("aria-busy", "true");

      newsletterButton.innerHTML =
        'SUBSCRIBING <span class="newsletter-spinner"></span>';

      newsletterError.style.display = "none";
      newsletterSuccess.style.display = "none";

      const formAction = newsletterForm.getAttribute("action");

      const jsonpAction = formAction
        .replace("/subscribe/post?", "/subscribe/post-json?")
        .replace(/&amp;/g, "&");

      const params = new URLSearchParams();

      params.set("EMAIL", email);

      params.set("tags", "1868347");

      params.set(
        "b_fc38b58fa0867402d8a54e032_0462e785c2",
        ""
      );

      const callbackName =
        "avenorMailchimpCallback_" + Date.now();

      let scriptElement;
      let finished = false;

      function finish() {

        if (finished) return;

        finished = true;

        if (scriptElement) {
          scriptElement.remove();
        }

        delete window[callbackName];

        newsletterButton.disabled = false;
        newsletterButton.removeAttribute("aria-busy");

        newsletterButton.innerHTML = originalButtonHTML;
      }

      const timeoutId = setTimeout(() => {

        finish();

        showNewsletterMessage(
          "error",
          "We couldn't complete your subscription. Please try again."
        );

      }, 12000);

      window[callbackName] = response => {

        clearTimeout(timeoutId);

        finish();

        if (response && response.result === "success") {

          newsletterForm.reset();

          showNewsletterMessage(
            "success",
            "You're subscribed! Thank you for joining The Avenor Edit."
          );

          return;
        }

        const rawMessage =
          response && response.msg ? response.msg : "";

        const cleanMessage =
          rawMessage.replace(/<[^>]*>/g, "").trim();

        const lowerMessage = cleanMessage.toLowerCase();

        if (
          lowerMessage.includes("already subscribed") ||
          lowerMessage.includes("already a list member")
        ) {

          showNewsletterMessage(
            "error",
            "This email address is already subscribed to The Avenor Edit."
          );

        } else if (
          lowerMessage.includes("valid email") ||
          lowerMessage.includes("email address")
        ) {

          showNewsletterMessage(
            "error",
            "Please check your email address and try again."
          );

          newsletterEmail.setAttribute("aria-invalid", "true");

        } else {

          showNewsletterMessage(
            "error",
            cleanMessage ||
            "We couldn't process your subscription. Please try again."
          );

        }

      };

      scriptElement = document.createElement("script");

      scriptElement.onerror = () => {

        clearTimeout(timeoutId);

        finish();

        showNewsletterMessage(
          "error",
          "A connection issue prevented your subscription. Please try again."
        );

      };

      scriptElement.src =
        `${jsonpAction}&${params.toString()}&c=${callbackName}`;

      document.body.appendChild(scriptElement);

    });

    newsletterEmail.addEventListener("input", () => {

      newsletterEmail.removeAttribute("aria-invalid");

      if (newsletterResponses.dataset.state === "error") {

        newsletterError.style.display = "none";
        newsletterResponses.dataset.state = "";

      }

    });

  }

});
