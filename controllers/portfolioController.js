/* ==========================================================================
   CONTROLLER (controllers/portfolioController.js)
   Purpose: Connects the Model and the View, and handles all user actions:
   - Rendering every section on load
   - Light / Dark mode switching (saved in localStorage)
   - Mobile hamburger menu open/close
   - Download Resume button
   - Placeholder link reminder toast (prevents broken 404 clicks)
   - Profile photo fallback if images/profile.jpg is removed
   - Contact form validation (Name, Email, Message)
   - Scroll highlight, Back to Top, and simple reveal animations
   ========================================================================== */

class PortfolioController {
  constructor(model, view) {
    this.model = model;
    this.view = view;
    this.isMenuOpen = false;
  }

  // Initializes the complete portfolio application
  init() {
    // 1. Apply saved Light/Dark theme
    this.view.applyTheme(this.model.getSavedTheme());

    // 2. Get data from the Model
    const profile = this.model.getProfile();
    const navLinks = this.model.getNavLinks();
    const socialLinks = this.model.getSocialLinks();

    // 3. Tell the View to render all portfolio sections
    this.view.renderNavbar(profile, navLinks, socialLinks);
    this.view.renderHome(profile, socialLinks);
    this.view.renderAbout(this.model.getAbout());
    this.view.renderEducation(this.model.getEducation());
    this.view.renderSkills(this.model.getSkills());
    this.view.renderProjects(this.model.getProjects());
    this.view.renderCertifications(this.model.getCertifications());
    this.view.renderContact(profile, socialLinks);
    this.view.renderFooter(profile, navLinks, socialLinks, this.model.getFooter());
    this.view.renderResumeModal(
      profile,
      socialLinks,
      this.model.getAbout(),
      this.model.getEducation(),
      this.model.getSkills(),
      this.model.getProjects(),
      this.model.getCertifications()
    );

    // Update browser tab title
    document.title = `${profile.fullName} | Portfolio`;

    // 4. Attach event listeners
    this.bindProfilePhotoFallback();
    this.bindThemeToggle();
    this.bindMobileMenu();
    this.bindResumeModal();
    this.bindDownloadResume();
    this.bindPlaceholderLinks();
    this.bindContactForm();
    this.bindScrollEffects();
    this.bindBackToTop();
    this.setupRevealAnimations();
    this.startRoleTyping(profile.roles);
  }

  // Shows clean "LP" initials if images/profile.jpg cannot be loaded
  bindProfilePhotoFallback() {
    const photo = document.getElementById("profile-photo");
    const fallback = document.getElementById("avatar-fallback");
    if (!photo || !fallback) return;

    photo.addEventListener("error", () => {
      photo.hidden = true;
      fallback.hidden = false;
    });
  }

  // Toggles between Light Mode and Dark Mode and remembers the choice
  bindThemeToggle() {
    const themeToggle = document.getElementById("theme-toggle");
    if (!themeToggle) return;

    themeToggle.addEventListener("click", () => {
      const currentTheme =
        document.documentElement.getAttribute("data-theme") || "dark";
      const nextTheme = currentTheme === "light" ? "dark" : "light";

      this.view.applyTheme(nextTheme);
      this.model.saveTheme(nextTheme);
    });
  }

  // Handles mobile hamburger menu open/close
  bindMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", () => {
      this.isMenuOpen = !this.isMenuOpen;
      this.view.setMobileMenuOpen(this.isMenuOpen);
    });

    // Close menu automatically after tapping a section link on mobile
    navLinks.addEventListener("click", (event) => {
      if (event.target.classList.contains("nav-link") && this.isMenuOpen) {
        this.isMenuOpen = false;
        this.view.setMobileMenuOpen(false);
      }
    });
  }

  // Opens and closes the formatted Resume Preview modal
  bindResumeModal() {
    const openBtn = document.getElementById("view-resume-btn");
    const closeBtn = document.getElementById("close-resume-modal");
    const backdrop = document.getElementById("resume-modal-backdrop");
    const printBtn = document.getElementById("print-resume-btn");

    if (openBtn) {
      openBtn.addEventListener("click", () => {
        this.view.setResumeModalOpen(true);
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        this.view.setResumeModalOpen(false);
      });
    }

    if (backdrop) {
      backdrop.addEventListener("click", () => {
        this.view.setResumeModalOpen(false);
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", () => {
        window.print();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        this.view.setResumeModalOpen(false);
      }
    });
  }

  // Triggers download of assets/laxman_cv_resume.pdf (Home + Modal buttons)
  bindDownloadResume() {
    const buttons = [
      document.getElementById("download-resume-btn"),
      document.getElementById("modal-download-resume-btn")
    ];

    buttons.forEach((btn) => {
      if (!btn) return;
      btn.addEventListener("click", () => {
        const resumePath = btn.getAttribute("data-resume-path");
        const resumeName = btn.getAttribute("data-resume-name");

        const link = document.createElement("a");
        link.href = resumePath;
        link.download = resumeName || "laxman_cv_resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    });
  }

  // Shows a friendly reminder when a placeholder URL button is clicked
  bindPlaceholderLinks() {
    document.addEventListener("click", (event) => {
      const placeholderBtn = event.target.closest("[data-placeholder-note]");
      if (!placeholderBtn) return;

      const note = placeholderBtn.getAttribute("data-placeholder-note");
      this.view.showToast(note);
    });
  }

  // Simple beginner-friendly validation for Name, Email, and Message
  bindContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const fields = ["name", "email", "message"];

    // Clear error message while typing
    fields.forEach((fieldId) => {
      const input = document.getElementById(fieldId);
      if (!input) return;

      input.addEventListener("input", () => {
        this.view.showFieldError(fieldId, "");
        this.view.hideFormSuccess();
      });
    });

    // Validate on form submit
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      this.view.hideFormSuccess();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      let isValid = true;

      // Validate Name
      if (name === "") {
        this.view.showFieldError("name", "Please enter your name.");
        isValid = false;
      } else if (name.length < 2) {
        this.view.showFieldError("name", "Name must be at least 2 characters.");
        isValid = false;
      }

      // Validate Email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email === "") {
        this.view.showFieldError("email", "Please enter your email address.");
        isValid = false;
      } else if (!emailPattern.test(email)) {
        this.view.showFieldError("email", "Please enter a valid email address.");
        isValid = false;
      }

      // Validate Message
      if (message === "") {
        this.view.showFieldError("message", "Please enter your message.");
        isValid = false;
      } else if (message.length < 10) {
        this.view.showFieldError(
          "message",
          "Message must be at least 10 characters."
        );
        isValid = false;
      }

      // If all fields are valid, show success message and reset form
      if (isValid) {
        this.view.showFormSuccess(
          `Thank you, ${name}! Your message has been validated successfully.`
        );
        form.reset();
      }
    });
  }

  // Adds sticky shadow and highlights active section link while scrolling
  bindScrollEffects() {
    const sections = document.querySelectorAll("main section[id]");

    const onScroll = () => {
      this.view.navbar.classList.toggle("scrolled", window.scrollY > 16);

      const scrollPosition = window.scrollY + 140;
      let activeId = "home";

      sections.forEach((section) => {
        if (scrollPosition >= section.offsetTop) {
          activeId = section.getAttribute("id");
        }
      });

      this.view.setActiveNavLink(activeId);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Smoothly scrolls back to top when button in footer is clicked
  bindBackToTop() {
    const backToTopBtn = document.getElementById("back-to-top");
    if (!backToTopBtn) return;

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Simple fade-in animation when sections scroll into view
  setupRevealAnimations() {
    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  // Smooth typing / deleting animation for the hero role titles
  startRoleTyping(roles) {
    const roleElement = document.getElementById("typing-role");
    if (!roleElement || !Array.isArray(roles) || roles.length === 0) return;

    // Respect users who prefer reduced motion
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      roleElement.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    const typeStep = () => {
      const currentText = roles[roleIndex];

      if (isDeleting) {
        charIndex--;
        roleElement.textContent = currentText.substring(0, charIndex);

        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(typeStep, 350); // Pause briefly before typing next title
          return;
        }

        setTimeout(typeStep, 45); // Deleting speed
      } else {
        charIndex++;
        roleElement.textContent = currentText.substring(0, charIndex);

        if (charIndex === currentText.length) {
          isDeleting = true;
          setTimeout(typeStep, 1800); // Hold full title so it is easy to read
          return;
        }

        setTimeout(typeStep, 75); // Typing speed
      }
    };

    // Wait briefly on initial page load before erasing the first title
    setTimeout(typeStep, 1800);
  }
}
