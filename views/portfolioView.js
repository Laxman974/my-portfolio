/* ==========================================================================
   VIEW (views/portfolioView.js)
   Purpose: Dynamically renders every section of the portfolio into index.html.
   The View does NOT store data — it receives data from the Controller.
   ========================================================================== */

class PortfolioView {
  constructor() {
    // Get references to empty container elements in index.html
    this.navbar = document.getElementById("navbar");
    this.navRoot = document.getElementById("nav-root");
    this.homeSection = document.getElementById("home");
    this.aboutSection = document.getElementById("about");
    this.educationSection = document.getElementById("education");
    this.skillsSection = document.getElementById("skills");
    this.projectsSection = document.getElementById("projects");
    this.certificatesSection = document.getElementById("certificates");
    this.contactSection = document.getElementById("contact");
    this.footerSection = document.getElementById("footer");
    this.resumeModal = document.getElementById("resume-modal");
    this.toastElement = document.getElementById("toast");

    // Inline SVG icons (works offline with zero external dependencies)
    this.icons = {
      github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
      linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 17v-7H6v7h2.34ZM7.17 8.95a1.36 1.36 0 1 0 0-2.72 1.36 1.36 0 0 0 0 2.72ZM18 17v-3.83c0-2.05-1.1-3-2.56-3-1.18 0-1.71.65-2 1.11V10H11.1c.03.65 0 7 0 7h2.34v-3.91c0-.21.02-.42.08-.57.17-.42.55-.85 1.19-.85.84 0 1.18.64 1.18 1.58V17H18Z"/></svg>`,
      sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
      moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>`,
      menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
      close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
      download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
      eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
      printer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>`,
      externalLink: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
      mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
      phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>`,
      mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
      terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
      code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
      database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>`,
      tool: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>`,
      layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
      sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
      folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg>`,
      award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
      check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
      checkCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
      globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></svg>`,
      send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
      arrowUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>`
    };
  }

  // Safely escape text before inserting into HTML
  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // Reusable helper: returns a real external <a> link OR a safe placeholder button
  createExternalButton(url, contentHtml, className, labelTitle, placeholderNote) {
    if (url && url.trim() !== "") {
      return `
        <a
          href="${this.escapeHtml(url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="${className}"
          aria-label="${this.escapeHtml(labelTitle)}"
          title="${this.escapeHtml(labelTitle)}"
        >
          ${contentHtml}
        </a>
      `;
    }

    // If URL is still an editable placeholder in the Model, avoid a 404 page
    return `
      <button
        type="button"
        class="${className} is-placeholder"
        data-placeholder-note="${this.escapeHtml(placeholderNote)}"
        aria-label="${this.escapeHtml(labelTitle)} (Placeholder)"
        title="Add your URL in models/portfolioModel.js"
      >
        ${contentHtml}
      </button>
    `;
  }

  // Reusable section title block
  createSectionHeader(eyebrow, title, subtitle) {
    return `
      <div class="section-header reveal">
        <span class="section-eyebrow">${this.escapeHtml(eyebrow)}</span>
        <h2 class="section-title">${this.escapeHtml(title)}</h2>
        <p class="section-subtitle">${this.escapeHtml(subtitle)}</p>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // NAVIGATION BAR (Includes GitHub & LinkedIn Icons + Theme + Mobile Menu)
  // --------------------------------------------------------------------------
  renderNavbar(profile, navLinks, socialLinks) {
    const linksHtml = navLinks
      .map(
        (link) =>
          `<a href="${this.escapeHtml(link.href)}" class="nav-link">${this.escapeHtml(
            link.label
          )}</a>`
      )
      .join("");

    const githubIconBtn = this.createExternalButton(
      socialLinks.github,
      this.icons.github,
      "icon-btn",
      "GitHub Profile",
      "Add your GitHub profile URL inside models/portfolioModel.js (socialLinks.github)."
    );

    const linkedinIconBtn = this.createExternalButton(
      socialLinks.linkedin,
      this.icons.linkedin,
      "icon-btn",
      "LinkedIn Profile",
      "LinkedIn placeholder: add your actual LinkedIn profile URL in models/portfolioModel.js (socialLinks.linkedin)."
    );

    this.navRoot.innerHTML = `
      <a href="#home" class="nav-brand">
        <span class="brand-dot"></span>
        <span>${this.escapeHtml(profile.shortName)}</span>
      </a>

      <nav class="nav-links" id="nav-links" aria-label="Main navigation">
        ${linksHtml}
      </nav>

      <div class="nav-actions">
        ${githubIconBtn}
        ${linkedinIconBtn}
        <span class="nav-divider" aria-hidden="true"></span>
        <button
          type="button"
          class="icon-btn"
          id="theme-toggle"
          aria-label="Toggle dark and light mode"
          title="Toggle Theme"
        >
          ${this.icons.moon}
        </button>
        <button
          type="button"
          class="icon-btn menu-toggle"
          id="menu-toggle"
          aria-label="Toggle mobile menu"
          aria-expanded="false"
        >
          ${this.icons.menu}
        </button>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 1. HOME SECTION
  // --------------------------------------------------------------------------
  renderHome(profile, socialLinks) {
    const githubBtn = this.createExternalButton(
      socialLinks.github,
      `${this.icons.github}<span>GitHub</span>`,
      "btn btn-social",
      "Open GitHub Profile",
      "Add your GitHub profile URL inside models/portfolioModel.js (socialLinks.github)."
    );

    const linkedinBtn = this.createExternalButton(
      socialLinks.linkedin,
      `${this.icons.linkedin}<span>LinkedIn</span>`,
      "btn btn-social",
      "Open LinkedIn Profile",
      "LinkedIn placeholder: add your actual LinkedIn profile URL in models/portfolioModel.js (socialLinks.linkedin)."
    );

    this.homeSection.innerHTML = `
      <div class="container hero-grid">
        <div class="hero-content reveal visible">
          <div class="status-badge">
            <span class="status-dot"></span>
            <span>${this.escapeHtml(profile.experience)} &bull; Open to Opportunities</span>
          </div>

          <p class="hero-greeting">Hello, I'm</p>
          <h1 class="hero-title">${this.escapeHtml(profile.fullName)}</h1>
          <p class="hero-role">
            <span id="typing-role">${this.escapeHtml(profile.role)}</span><span class="typing-cursor" aria-hidden="true"></span>
          </p>
          <p class="hero-summary">${this.escapeHtml(profile.intro)}</p>

          <!-- Action Buttons: View Resume, Download Resume & Contact Me -->
          <div class="hero-cta-group">
            <button
              type="button"
              id="view-resume-btn"
              class="btn btn-primary"
            >
              ${this.icons.eye}
              <span>View Resume</span>
            </button>
            <button
              type="button"
              id="download-resume-btn"
              class="btn btn-secondary"
              data-resume-path="${this.escapeHtml(profile.resumePath)}"
              data-resume-name="${this.escapeHtml(profile.resumeDownloadName)}"
            >
              ${this.icons.download}
              <span>Download Resume</span>
            </button>
            <a href="#contact" class="btn btn-secondary">
              ${this.icons.mail}
              <span>Contact Me</span>
            </a>
          </div>

          <!-- Social Media Buttons: GitHub & LinkedIn -->
          <div class="hero-social-group">
            <span class="hero-social-label">Profiles:</span>
            ${githubBtn}
            ${linkedinBtn}
          </div>
        </div>

        <!-- Profile Photo Card -->
        <div class="hero-visual reveal visible">
          <div class="profile-card">
            <div class="avatar-ring">
              <div class="avatar-inner">
                <img
                  src="${this.escapeHtml(profile.photoPath)}"
                  alt="${this.escapeHtml(profile.fullName)}"
                  class="profile-photo"
                  id="profile-photo"
                />
                <span class="avatar-fallback" id="avatar-fallback" hidden>
                  ${this.escapeHtml(profile.initials)}
                </span>
              </div>
            </div>
            <h2 class="profile-card-name">${this.escapeHtml(profile.shortName)} Prajapati</h2>
            <p class="profile-card-course">${this.escapeHtml(profile.course)}</p>
            <p class="profile-card-location">
              ${this.icons.mapPin}
              <span>${this.escapeHtml(profile.location)}</span>
            </p>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 2. ABOUT ME SECTION (Summary + Personal Details + Strengths + Languages)
  // --------------------------------------------------------------------------
  renderAbout(about) {
    const paragraphsHtml = about.summary
      .map((text) => `<p>${this.escapeHtml(text)}</p>`)
      .join("");

    const detailsHtml = about.personalDetails
      .map(
        (detail) => `
          <li class="info-item">
            <span class="info-key">${this.escapeHtml(detail.label)}</span>
            <span class="info-value">${this.escapeHtml(detail.value)}</span>
          </li>
        `
      )
      .join("");

    const strengthsHtml = about.strengths
      .map(
        (item) => `
          <span class="strength-pill">
            ${this.icons.check}
            <span>${this.escapeHtml(item)}</span>
          </span>
        `
      )
      .join("");

    const languagesHtml = about.languages
      .map(
        (lang) => `
          <span class="language-pill">
            ${this.icons.globe}
            <span>${this.escapeHtml(lang)}</span>
          </span>
        `
      )
      .join("");

    this.aboutSection.innerHTML = `
      <div class="container">
        ${this.createSectionHeader(
          "About Me",
          "Profile Summary",
          "A brief overview of my academic journey, strengths, and career goals."
        )}

        <div class="about-grid">
          <div class="about-text reveal">
            ${paragraphsHtml}

            <div class="about-subblock">
              <h3 class="subblock-title">Experience</h3>
              <div class="experience-note">
                <strong>${this.escapeHtml(about.experience.title)}</strong>
                <p>${this.escapeHtml(about.experience.description)}</p>
              </div>
            </div>

            <div class="about-subblock">
              <h3 class="subblock-title">Strengths</h3>
              <div class="pill-wrap">${strengthsHtml}</div>
            </div>

            <div class="about-subblock">
              <h3 class="subblock-title">Languages</h3>
              <div class="pill-wrap">${languagesHtml}</div>
            </div>
          </div>

          <aside class="info-card reveal">
            <h3 class="info-card-title">Personal Details</h3>
            <ul class="info-list">
              ${detailsHtml}
            </ul>
          </aside>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 3. EDUCATION SECTION
  // --------------------------------------------------------------------------
  renderEducation(educationList) {
    const timelineHtml = educationList
      .map(
        (edu) => `
          <article class="timeline-item reveal">
            <span class="timeline-dot" aria-hidden="true"></span>
            <div class="timeline-card">
              <div class="timeline-meta">
                <span class="timeline-status">${this.escapeHtml(edu.status)}</span>
              </div>
              <h3 class="timeline-degree">${this.escapeHtml(edu.degree)}</h3>
              <p class="timeline-institution">${this.escapeHtml(edu.institution)}</p>
              <p class="timeline-description">${this.escapeHtml(edu.description)}</p>
            </div>
          </article>
        `
      )
      .join("");

    this.educationSection.innerHTML = `
      <div class="container">
        ${this.createSectionHeader(
          "Education",
          "Academic Qualification",
          "My university and school education background."
        )}
        <div class="timeline">
          ${timelineHtml}
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 4. TECHNICAL SKILLS SECTION (6 Attractive Cards)
  // --------------------------------------------------------------------------
  renderSkills(skillGroups) {
    const cardsHtml = skillGroups
      .map((group) => {
        const iconSvg = this.icons[group.icon] || this.icons.code;
        const itemsHtml = group.items
          .map((skill) => `<span class="skill-chip">${this.escapeHtml(skill)}</span>`)
          .join("");

        return `
          <article class="skill-card reveal">
            <div class="skill-card-header">
              <div class="skill-icon-box">${iconSvg}</div>
              <h3 class="skill-card-title">${this.escapeHtml(group.category)}</h3>
            </div>
            <div class="skill-chip-wrap">${itemsHtml}</div>
          </article>
        `;
      })
      .join("");

    this.skillsSection.innerHTML = `
      <div class="container">
        ${this.createSectionHeader(
          "Technical Skills",
          "Skills & Technologies",
          "Programming languages, frameworks, backend services, tools, and AI APIs I work with."
        )}
        <div class="skills-grid">
          ${cardsHtml}
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 5. PROJECTS SECTION (With Live Demo & GitHub Repository Buttons)
  // --------------------------------------------------------------------------
  renderProjects(projects) {
    const cardsHtml = projects
      .map((project) => {
        const featuresHtml = project.features
          .map((feat) => `<li>${this.escapeHtml(feat)}</li>`)
          .join("");

        const techHtml = project.technologies
          .map((tech) => `<span class="tech-tag">${this.escapeHtml(tech)}</span>`)
          .join("");

        const liveDemoBtn =
          project.liveDemoUrl && project.liveDemoUrl.trim() !== ""
            ? this.createExternalButton(
                project.liveDemoUrl,
                `${this.icons.externalLink}<span>Live Demo</span>`,
                "btn btn-primary btn-sm",
                `Live Demo for ${project.title}`,
                ""
              )
            : "";

        const githubRepoBtn = this.createExternalButton(
          project.githubUrl,
          `${this.icons.github}<span>GitHub Repo</span>`,
          "btn btn-secondary btn-sm",
          `GitHub Repository for ${project.title}`,
          project.githubDisplay
            ? `Confirm exact repo URL in models/portfolioModel.js (PDF lists: ${project.githubDisplay}).`
            : `Editable placeholder: add the GitHub repository URL for "${project.title}" in models/portfolioModel.js.`
        );

        return `
          <article class="project-card reveal">
            <div class="project-banner">
              <div class="project-icon-wrap">${this.icons.folder}</div>
              <span class="project-tag">${this.escapeHtml(project.tag)}</span>
            </div>
            <div class="project-body">
              <h3 class="project-title">${this.escapeHtml(project.title)}</h3>
              <p class="project-description">${this.escapeHtml(project.description)}</p>
              <ul class="project-features">${featuresHtml}</ul>
              <div class="tech-tags">${techHtml}</div>
              <div class="project-links">
                ${liveDemoBtn}
                ${githubRepoBtn}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    this.projectsSection.innerHTML = `
      <div class="container">
        ${this.createSectionHeader(
          "Projects",
          "My Projects",
          "Educational and full-stack applications built to solve real problems."
        )}
        <div class="projects-grid">
          ${cardsHtml}
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 6. CERTIFICATIONS SECTION
  // --------------------------------------------------------------------------
  renderCertifications(certifications) {
    const cardsHtml = certifications
      .map(
        (cert) => `
          <article class="certificate-card reveal">
            <div class="certificate-icon">${this.icons.award}</div>
            <div class="certificate-content">
              <span class="certificate-category">${this.escapeHtml(cert.category)}</span>
              <h3 class="certificate-title">${this.escapeHtml(cert.title)}</h3>
            </div>
          </article>
        `
      )
      .join("");

    this.certificatesSection.innerHTML = `
      <div class="container">
        ${this.createSectionHeader(
          "Certifications",
          "Courses & Workshops",
          "Additional learning and practical workshops completed."
        )}
        <div class="certificates-grid">
          ${cardsHtml}
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 7. CONTACT SECTION (Name, Email, Message Form + Contact Links)
  // --------------------------------------------------------------------------
  renderContact(profile, socialLinks) {
    const githubBtn = this.createExternalButton(
      socialLinks.github,
      `${this.icons.github}<span>GitHub</span>`,
      "btn btn-social",
      "GitHub Profile",
      "Add your GitHub profile URL inside models/portfolioModel.js (socialLinks.github)."
    );

    const linkedinBtn = this.createExternalButton(
      socialLinks.linkedin,
      `${this.icons.linkedin}<span>LinkedIn</span>`,
      "btn btn-social",
      "LinkedIn Profile",
      "LinkedIn placeholder: add your actual LinkedIn profile URL in models/portfolioModel.js (socialLinks.linkedin)."
    );

    this.contactSection.innerHTML = `
      <div class="container">
        ${this.createSectionHeader(
          "Contact",
          "Get In Touch",
          "Feel free to reach out for internships, entry-level roles, or project collaboration."
        )}

        <div class="contact-grid">
          <div class="contact-info-panel reveal">
            <div class="contact-detail-card">
              <div class="contact-detail-icon">${this.icons.mail}</div>
              <div>
                <div class="contact-detail-label">Email</div>
                <a href="mailto:${this.escapeHtml(profile.email)}" class="contact-detail-value">
                  ${this.escapeHtml(profile.email)}
                </a>
              </div>
            </div>

            <div class="contact-detail-card">
              <div class="contact-detail-icon">${this.icons.mapPin}</div>
              <div>
                <div class="contact-detail-label">Location</div>
                <div class="contact-detail-value">${this.escapeHtml(profile.location)}</div>
              </div>
            </div>

            <div class="contact-social-buttons">
              ${githubBtn}
              ${linkedinBtn}
            </div>
          </div>

          <div class="contact-form-card reveal">
            <form id="contact-form" novalidate>
              <div class="form-group">
                <label for="name" class="form-label">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  class="form-control"
                  placeholder="Enter your name"
                />
                <span class="error-message" id="name-error"></span>
              </div>

              <div class="form-group">
                <label for="email" class="form-label">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  class="form-control"
                  placeholder="you@example.com"
                />
                <span class="error-message" id="email-error"></span>
              </div>

              <div class="form-group">
                <label for="message" class="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  class="form-control"
                  placeholder="Write your message here..."
                ></textarea>
                <span class="error-message" id="message-error"></span>
              </div>

              <button type="submit" class="btn btn-primary btn-full">
                ${this.icons.send}
                <span>Send Message</span>
              </button>

              <div class="form-feedback success" id="form-feedback" role="status" aria-live="polite">
                ${this.icons.checkCircle}
                <span id="form-feedback-text"></span>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 8. FOOTER SECTION (With GitHub & LinkedIn Icons + Back to Top)
  // --------------------------------------------------------------------------
  renderFooter(profile, navLinks, socialLinks, footerData) {
    const linksHtml = navLinks
      .map(
        (link) =>
          `<a href="${this.escapeHtml(link.href)}" class="footer-link">${this.escapeHtml(
            link.label
          )}</a>`
      )
      .join("");

    const githubIconBtn = this.createExternalButton(
      socialLinks.github,
      this.icons.github,
      "icon-btn",
      "GitHub Profile",
      "Add your GitHub profile URL inside models/portfolioModel.js (socialLinks.github)."
    );

    const linkedinIconBtn = this.createExternalButton(
      socialLinks.linkedin,
      this.icons.linkedin,
      "icon-btn",
      "LinkedIn Profile",
      "LinkedIn placeholder: add your actual LinkedIn profile URL in models/portfolioModel.js (socialLinks.linkedin)."
    );

    this.footerSection.innerHTML = `
      <div class="container">
        <div class="footer-top">
          <div>
            <a href="#home" class="nav-brand">
              <span class="brand-dot"></span>
              <span>${this.escapeHtml(profile.shortName)}</span>
            </a>
            <p class="footer-brand-desc">${this.escapeHtml(footerData.tagline)}</p>
          </div>

          <nav class="footer-links" aria-label="Footer navigation">
            ${linksHtml}
          </nav>

          <div class="footer-socials">
            ${githubIconBtn}
            ${linkedinIconBtn}
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; ${footerData.year} ${this.escapeHtml(profile.fullName)}. All rights reserved.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="back-to-top">
            ${this.icons.arrowUp}
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // RESUME PREVIEW MODAL (Mirrors the exact layout of laxman_cv_resume.pdf)
  // --------------------------------------------------------------------------
  renderResumeModal(profile, socialLinks, about, education, skills, projects, certifications) {
    if (!this.resumeModal) return;

    const educationHtml = education
      .map(
        (edu) => `
          <div class="rs-entry">
            <div class="rs-row-split">
              <strong>${this.escapeHtml(edu.institution)}</strong>
              ${edu.status === "Currently Pursuing" ? `<em>${this.escapeHtml(edu.status)}</em>` : ""}
            </div>
            <div>${this.escapeHtml(edu.degree)}</div>
          </div>
        `
      )
      .join("");

    const skillsHtml = skills
      .map(
        (group) => `
          <tr>
            <th>${this.escapeHtml(group.category)}</th>
            <td>${this.escapeHtml(group.items.join(", "))}</td>
          </tr>
        `
      )
      .join("");

    const projectsHtml = projects
      .map((project) => {
        const bullets = [
          `<li>${this.escapeHtml(project.description)}</li>`,
          ...project.features.map((f) => `<li>${this.escapeHtml(f)}</li>`),
          project.liveDemoUrl
            ? `<li><strong>Live Demo:</strong> <a href="${this.escapeHtml(
                project.liveDemoUrl
              )}" target="_blank" rel="noopener noreferrer">${this.escapeHtml(
                project.liveDemoDisplay || project.liveDemoUrl
              )}</a></li>`
            : "",
          project.githubDisplay
            ? `<li><strong>GitHub:</strong> ${this.escapeHtml(project.githubDisplay)}</li>`
            : ""
        ].join("");

        return `
          <div class="rs-entry">
            <div class="rs-project-title"><strong>${this.escapeHtml(project.title)}</strong></div>
            <ul class="rs-bullets">${bullets}</ul>
          </div>
        `;
      })
      .join("");

    const certsHtml = certifications
      .map((cert) => `<li>${this.escapeHtml(cert.title)}</li>`)
      .join("");

    const strengthsHtml = about.strengths
      .map((item) => `<li>${this.escapeHtml(item)}</li>`)
      .join("");

    const langsHtml = about.languages
      .map((item) => `<li>${this.escapeHtml(item)}</li>`)
      .join("");

    const githubLinkHtml = socialLinks.github
      ? `<a href="${this.escapeHtml(socialLinks.github)}" target="_blank" rel="noopener noreferrer">${this.icons.github}<span>GitHub</span></a>`
      : `<span>GitHub</span>`;

    const linkedinLinkHtml = socialLinks.linkedin
      ? `<a href="${this.escapeHtml(socialLinks.linkedin)}" target="_blank" rel="noopener noreferrer">${this.icons.linkedin}<span>LinkedIn</span></a>`
      : `<span>${this.icons.linkedin}<span>LinkedIn</span></span>`;

    this.resumeModal.innerHTML = `
      <div class="resume-modal-backdrop" id="resume-modal-backdrop"></div>
      <div class="resume-modal-dialog">
        <div class="resume-modal-toolbar">
          <div class="resume-modal-title">Resume Preview &mdash; ${this.escapeHtml(profile.fullName)}</div>
          <div class="resume-modal-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="print-resume-btn">
              ${this.icons.printer}
              <span>Print</span>
            </button>
            <button
              type="button"
              class="btn btn-primary btn-sm"
              id="modal-download-resume-btn"
              data-resume-path="${this.escapeHtml(profile.resumePath)}"
              data-resume-name="${this.escapeHtml(profile.resumeDownloadName)}"
            >
              ${this.icons.download}
              <span>Download PDF</span>
            </button>
            <button type="button" class="icon-btn" id="close-resume-modal" aria-label="Close resume preview">
              ${this.icons.close}
            </button>
          </div>
        </div>

        <div class="resume-modal-body">
          <article class="resume-sheet" id="resume-sheet">
            <header class="rs-header">
              <h2 class="rs-name">${this.escapeHtml(profile.fullName.toUpperCase())}</h2>
              <div class="rs-contact-row">
                ${githubLinkHtml}
                <span class="rs-sep">&mdash;</span>
                ${linkedinLinkHtml}
              </div>
              <div class="rs-location">${this.escapeHtml(profile.location)}</div>
              <div class="rs-contact-row">
                <span>${this.icons.phone}<span>${this.escapeHtml(profile.resumePhone)}</span></span>
                <span class="rs-sep">&mdash;</span>
                <a href="mailto:${this.escapeHtml(profile.email)}">${this.icons.mail}<span>${this.escapeHtml(profile.email)}</span></a>
              </div>
            </header>

            <section class="rs-section">
              <h3 class="rs-heading">PROFILE SUMMARY</h3>
              <p class="rs-text">${this.escapeHtml(about.summary.join(" "))}</p>
            </section>

            <section class="rs-section">
              <h3 class="rs-heading">EDUCATION</h3>
              ${educationHtml}
            </section>

            <section class="rs-section">
              <h3 class="rs-heading">TECHNICAL SKILLS</h3>
              <table class="rs-skills-table">
                <tbody>${skillsHtml}</tbody>
              </table>
            </section>

            <section class="rs-section">
              <h3 class="rs-heading">PROJECTS</h3>
              ${projectsHtml}
            </section>

            <section class="rs-section">
              <h3 class="rs-heading">CERTIFICATIONS</h3>
              <ul class="rs-list-plain">${certsHtml}</ul>
            </section>

            <section class="rs-section rs-two-col">
              <div>
                <h3 class="rs-heading">STRENGTHS</h3>
                <ul class="rs-list-plain">${strengthsHtml}</ul>
              </div>
              <div>
                <h3 class="rs-heading">LANGUAGES</h3>
                <ul class="rs-list-plain">${langsHtml}</ul>
              </div>
            </section>

            <section class="rs-section">
              <h3 class="rs-heading">EXPERIENCE</h3>
              <div class="rs-entry">
                <strong>${this.escapeHtml(about.experience.title)}</strong>
                <p class="rs-text">${this.escapeHtml(about.experience.description)}</p>
              </div>
            </section>
          </article>
        </div>
      </div>
    `;
  }

  setResumeModalOpen(isOpen) {
    if (!this.resumeModal) return;
    this.resumeModal.classList.toggle("open", isOpen);
    this.resumeModal.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  // --------------------------------------------------------------------------
  // HELPER METHODS (Called by the Controller)
  // --------------------------------------------------------------------------

  applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.innerHTML = theme === "dark" ? this.icons.sun : this.icons.moon;
      themeToggle.setAttribute(
        "title",
        theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
      );
    }
  }

  setMobileMenuOpen(isOpen) {
    const navLinks = document.getElementById("nav-links");
    const menuToggle = document.getElementById("menu-toggle");
    if (!navLinks || !menuToggle) return;

    navLinks.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.innerHTML = isOpen ? this.icons.close : this.icons.menu;
  }

  setActiveNavLink(sectionId) {
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${sectionId}`);
    });
  }

  showFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`${fieldId}-error`);
    if (!input || !errorEl) return;

    errorEl.textContent = message;
    input.classList.toggle("invalid", Boolean(message));
  }

  showFormSuccess(message) {
    const feedback = document.getElementById("form-feedback");
    const text = document.getElementById("form-feedback-text");
    if (!feedback || !text) return;

    text.textContent = message;
    feedback.classList.add("show");
  }

  hideFormSuccess() {
    const feedback = document.getElementById("form-feedback");
    if (feedback) {
      feedback.classList.remove("show");
    }
  }

  showToast(message) {
    if (!this.toastElement) return;
    this.toastElement.textContent = message;
    this.toastElement.classList.add("show");

    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastElement.classList.remove("show");
    }, 3600);
  }
}
