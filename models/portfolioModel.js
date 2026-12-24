/* ==========================================================================
   MODEL (models/portfolioModel.js)
   Purpose: Stores ALL portfolio data in simple JavaScript objects and arrays.
   To update your personal details or links later, edit ONLY this file.
   ========================================================================== */

class PortfolioModel {
  constructor() {
    // ------------------------------------------------------------------------
    // 1. SOCIAL MEDIA LINKS
    // Replace empty "" placeholders with your actual profile URLs.
    // Example: linkedin: "https://www.linkedin.com/in/your-profile-name"
    // ------------------------------------------------------------------------
    this.socialLinks = {
      github: "https://github.com/Laxman974",
      linkedin: "https://www.linkedin.com/in/prajapati-laxman-8945352b8/" // <-- Editable placeholder: add your real LinkedIn URL here
    };

    // ------------------------------------------------------------------------
    // 2. PERSONAL DETAILS
    // ------------------------------------------------------------------------
    this.profile = {
      fullName: "Laxman  Prajapati",
      shortName: "Laxman",
      initials: "LP",
      role: "Data Analyst",
      // Rotating titles shown one after another in the Home section typing animation
      roles: [
        "Data Analyst",
        "Frontend Developer"
      ],
      course: "Integrated MCA (IMCA)",
      university: "Sardar Vallabhbhai Global University, Ahmedabad",
      location: "Ahmedabad, Gujarat, India",
      email: "pd3954760@gmail.com",
      resumePhone: "+91 8000470315", // Shown ONLY in the resume (PDF & preview modal), NOT on the website
      experience: "Fresher",
      photoPath: "images/profile.jpg",
      resumePath: "assets/laxman_cv_resume.pdf",
      resumeDownloadName: "Laxman_Prajapati_Resume.pdf",
      intro:
        "Integrated MCA student at Sardar Vallabhbhai Global University, Ahmedabad, passionate about building responsive full-stack web applications and AI-powered educational tools."
    };

    // ------------------------------------------------------------------------
    // 3. NAVIGATION MENU ITEMS
    // ------------------------------------------------------------------------
    this.navLinks = [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Education", href: "#education" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Certifications", href: "#certificates" },
      { label: "Contact", href: "#contact" }
    ];

    // ------------------------------------------------------------------------
    // 4. ABOUT ME, EXPERIENCE, STRENGTHS & LANGUAGES (Exact from Resume PDF)
    // ------------------------------------------------------------------------
    this.about = {
      summary: [
        "Motivated Integrated MCA student with hands-on experience in full-stack web development and modern JavaScript frameworks. Skilled in React, Next.js, Firebase, Python, SQL, and responsive web design. Passionate about software development, problem-solving, and building real-world applications using modern technologies."
      ],
      experience: {
        title: "Fresher",
        description:
          "Actively building projects in Web Development, Software Development, Database Management, and AI-powered Applications."
      },
      personalDetails: [
        { label: "Full Name", value: "Laxman Champalal Prajapati" },
        { label: "Course", value: "Integrated MCA (IMCA)" },
        { label: "University", value: "Sardar Vallabhbhai Global University" },
        { label: "Location", value: "Ahmedabad, Gujarat, India" },
        { label: "Email", value: "pd3954760@gmail.com" },
        { label: "Experience", value: "Fresher" }
      ],
      strengths: [
        "Problem Solving",
        "Quick Learner",
        "Team Collaboration",
        "Communication Skills",
        "Adaptability"
      ],
      languages: ["Hindi (Native)", "English (Basic Working Proficiency)"]
    };

    // ------------------------------------------------------------------------
    // 5. EDUCATION
    // ------------------------------------------------------------------------
    this.education = [
      {
        institution: "Sardar Vallabhbhai Global University, Ahmedabad",
        degree: "Integrated Master of Computer Applications (IMCA)",
        status: "Currently Pursuing",
        description:
          "Focusing on software development, web technologies, programming fundamentals, databases, and practical project building."
      },
      {
        institution: "Shree Muktajivan Vidhyalaya, Ahmedabad",
        degree: "Higher Secondary and Secondary Education",
        status: "Completed",
        description:
          "Completed schooling with a strong foundation in analytical thinking and computer basics."
      }
    ];

    // ------------------------------------------------------------------------
    // 6. TECHNICAL SKILLS (Exact categories from Resume PDF)
    // ------------------------------------------------------------------------
    this.skills = [
      {
        category: "Programming Languages",
        icon: "terminal",
        items: ["Python", "JavaScript", "TypeScript", "SQL"]
      },
      {
        category: "Frontend",
        icon: "code",
        items: ["HTML5", "CSS3", "React.js", "Next.js", "Tailwind CSS"]
      },
      {
        category: "Backend",
        icon: "database",
        items: ["Firebase Authentication", "Firebase Firestore"]
      },
      {
        category: "Tools",
        icon: "tool",
        items: ["Git", "GitHub", "VS Code", "Power BI", "MS Excel"]
      },
      {
        category: "Libraries",
        icon: "layers",
        items: ["Recharts", "Lucide React", "React Markdown"]
      },
      {
        category: "AI Tools",
        icon: "sparkles",
        items: ["Google Generative AI (Gemini API)"]
      }
    ];

    // ------------------------------------------------------------------------
    // 7. PROJECTS (Exact bullets from Resume PDF)
    // Replace empty "" githubUrl values with your exact working repo URLs.
    // ------------------------------------------------------------------------
    this.projects = [
      {
        title: "Learning Management System (LMS)",
        tag: "Full-Stack Web App",
        description:
          "Developed a full-stack Learning Management System using Next.js, React, Firebase, Tailwind CSS, and TypeScript.",
        features: [
          "Implemented secure user authentication with Firebase Authentication.",
          "Built student dashboard, course management modules, and responsive UI.",
          "Integrated Firebase Firestore for real-time database operations.",
          "Added AI-powered functionality using Google Generative AI API."
        ],
        technologies: ["Next.js", "React", "TypeScript", "Firebase", "Tailwind CSS"],
        liveDemoUrl: "https://lms-sigma-sage-81.vercel.app",
        liveDemoDisplay: "lms-sigma-sage-81.vercel.app",
        githubDisplay: "github.com/Laxman974/Project sem 5",
        githubUrl: "" // <-- Confirm exact GitHub URL slug (PDF shows: github.com/Laxman974/Project sem 5)
      },
      {
        title: "Student Knowledge Tool",
        tag: "Web Application",
        description:
          "Developed an educational web application using HTML, CSS, and JavaScript.",
        features: [
          "Implemented login functionality and learning dashboard.",
          "Created subject-wise learning modules and interactive pages.",
          "Focused on responsive design and user experience."
        ],
        technologies: ["HTML", "CSS", "JavaScript"],
        liveDemoUrl: "",
        liveDemoDisplay: "",
        githubDisplay: "",
        githubUrl: "" // <-- Editable placeholder: add your GitHub repo URL here
      }
    ];

    // ------------------------------------------------------------------------
    // 8. CERTIFICATIONS
    // ------------------------------------------------------------------------
    this.certifications = [
      {
        title: "Fundamentals of Data Science and Artificial Intelligence",
        category: "Data Science & AI"
      },
      {
        title: "Dynamic Website Development using WordPress",
        category: "Web Development"
      },
      {
        title: "Power BI Workshop",
        category: "Data Visualization"
      }
    ];

    // ------------------------------------------------------------------------
    // 9. FOOTER
    // ------------------------------------------------------------------------
    this.footer = {
      tagline: "Built with pure HTML, CSS, JavaScript, and MVC Architecture.",
      year: new Date().getFullYear()
    };
  }

  // ----- Simple Getter Methods (Used by the Controller) -----

  getSocialLinks() {
    return this.socialLinks;
  }

  getProfile() {
    return this.profile;
  }

  getNavLinks() {
    return this.navLinks;
  }

  getAbout() {
    return this.about;
  }

  getEducation() {
    return this.education;
  }

  getSkills() {
    return this.skills;
  }

  getProjects() {
    return this.projects;
  }

  getCertifications() {
    return this.certifications;
  }

  getFooter() {
    return this.footer;
  }

  // ----- Theme Storage Helpers (Light / Dark Mode) -----

  getSavedTheme() {
    try {
      return localStorage.getItem("portfolio-theme-v2") || "dark";
    } catch (error) {
      return "dark";
    }
  }

  saveTheme(theme) {
    try {
      localStorage.setItem("portfolio-theme-v2", theme);
    } catch (error) {
      // Ignore if browser blocks localStorage
    }
  }
}
