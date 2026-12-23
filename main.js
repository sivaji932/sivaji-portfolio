let mobileTogglemenu = document.getElementById("mobiletogglemenu");

function hamburgerMenu() {
    document.body.classList.toggle("stopscrolling");
    document.getElementById("mobiletogglemenu").classList.toggle("show-toggle-menu");
    document.getElementById("burger-bar1").classList.toggle("hamburger-animation1");
    document.getElementById("burger-bar2").classList.toggle("hamburger-animation2");
    document.getElementById("burger-bar3").classList.toggle("hamburger-animation3");
}

function hidemenubyli() {
    document.body.classList.toggle("stopscrolling");
    document.getElementById("mobiletogglemenu").classList.remove("show-toggle-menu");
    document.getElementById("burger-bar1").classList.remove("hamburger-animation1");
    document.getElementById("burger-bar2").classList.remove("hamburger-animation2");
    document.getElementById("burger-bar3").classList.remove("hamburger-animation3");
}

const sections = document.querySelectorAll("section[id]");
const navLi = document.querySelectorAll(".navbar .navbar-tabs .navbar-tabs-ul li");
const mobilenavLi = document.querySelectorAll(".mobiletogglemenu .mobile-navbar-tabs-ul li");
const siteHeader = document.getElementById("site-header");

function updateActiveNav() {
    if (siteHeader) {
        siteHeader.classList.toggle("is-scrolled", window.scrollY > 20);
    }

    let current = "home";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 220) {
            current = section.getAttribute("id");
        }
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        current = "contact";
    }

    mobilenavLi.forEach((li) => {
        li.classList.remove("activeThismobiletab");
        if (current && li.classList.contains(current)) {
            li.classList.add("activeThismobiletab");
        }
    });

    navLi.forEach((li) => {
        li.classList.remove("activeThistab");
        if (current && li.classList.contains(current)) {
            li.classList.add("activeThistab");
        }
    });
}

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);

let mybutton = document.getElementById("backtotopbutton");

function scrollFunction() {
    if (!mybutton) return;
    if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
}

function scrolltoTopfunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}

window.onscroll = function () {
    scrollFunction();
};

// Lightbox Functionality
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

if (lightbox && lightboxImg) {
    function openLightbox(imageSrc) {
        lightbox.style.display = 'block';
        setTimeout(() => {
            lightbox.classList.add('show');
            lightboxImg.src = imageSrc;
        }, 10);
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('show');
        setTimeout(() => {
            lightbox.style.display = 'none';
            lightboxImg.src = '';
        }, 300);
        document.body.style.overflow = 'auto';
    }

    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && lightbox.style.display === 'block') {
            closeLightbox();
        }
    });
}

// Visitor Counter
const countEl = document.getElementById('visitor-count');
// Local Visitor Counter
const COUNTER_KEY = 'page_view';
const RESET_KEY = 'counter_reset_v1'; // Change this to force reset

let visitCount = localStorage.getItem(COUNTER_KEY);

// Reset count if new version
if (!localStorage.getItem(RESET_KEY)) {
    visitCount = 1;
    localStorage.setItem(COUNTER_KEY, visitCount);
    localStorage.setItem(RESET_KEY, 'true');
} else {
    // Check if this session has already counted a visit
    if (!sessionStorage.getItem("visit_counted")) {
        if (visitCount) {
            visitCount = Number(visitCount) + 1;
        } else {
            visitCount = 1;
        }
        localStorage.setItem(COUNTER_KEY, visitCount);
        sessionStorage.setItem("visit_counted", "true");
    } else {
        if (!visitCount) visitCount = 1;
    }
}

if (countEl) {
    countEl.innerText = visitCount;
}

/* PROJECT DETAILS MODAL
   Add this at the END of main.js. It does not replace your existing lightbox code. */

(() => {
  const modal = document.getElementById("project-modal");
  if (!modal) return;

  const titleEl = document.getElementById("project-modal-title");
  const subtitleEl = document.getElementById("project-modal-subtitle");
  const descriptionEl = document.getElementById("project-modal-description");
  const featuresEl = document.getElementById("project-modal-features");
  const techEl = document.getElementById("project-modal-tech");
  const linksEl = document.getElementById("project-modal-links");
  const closeButton = modal.querySelector(".project-modal-close");
  let previousFocus = null;

  const projects = {
    mpox: {
      title: "Deep Learning Based Mpox Classification & Outbreak Prediction",
      subtitle: "AI-powered skin lesion classification and outbreak risk prediction.",
      description:
        "A web application that classifies Mpox skin lesions and predicts outbreak risks using Flask and ONNX, containerized with Docker and deployed on AWS EC2 behind a load balancer.",
      features: [
        "Skin lesion classification",
        "Outbreak risk prediction",
        "ONNX model integration",
        "Docker-based deployment",
        "AWS EC2 and load balancing"
      ],
      tech: ["Python", "Flask", "ONNX", "Docker", "AWS EC2", "Load Balancer"],
      links: [
        {
          label: "GitHub Repository",
          icon: "src/png/github-light.png",
          url: "https://github.com/sivaji932/MPOX-Detection-and-Outbreak-Prediction.git"
        },
        {
          label: "LinkedIn",
          icon: "src/png/linkedin.png",
          url: "https://www.linkedin.com/posts/sivaji-donga-732a13275_machinelearning-deeplearning-devops-ugcPost-7458209047394275329-NyV9/"
        }
      ]
    },
    seatify: {
      title: "Seatify — Real-Time Cinema Seat Booking System",
      subtitle: "Conflict-safe seat locking, auto-expiring holds, and live multi-tab synchronization.",
      description:
        "A full-stack demo built to showcase backend concurrency control. Uses PostgreSQL row-level locking (SELECT FOR UPDATE) with sorted seat IDs to prevent deadlocks and double-booking, native FastAPI WebSockets for instant cross-tab updates, and APScheduler for automated hold expiry and periodic resets without Redis.",
      features: [
        "Atomic all-or-nothing holds with SELECT FOR UPDATE row locking",
        "UNIQUE database constraint and explicit seat state machine",
        "Live multi-tab sync via native FastAPI WebSockets",
        "Auto-expiring 2-minute holds and 6-hour full seat resets",
        "Verified with a 50-concurrent-request load test"
      ],
      tech: ["Python", "FastAPI", "PostgreSQL (Neon)", "SQLAlchemy", "WebSockets", "APScheduler", "React (Vite)", "Render"],
      links: [
        {
          label: "GitHub Repository",
          icon: "src/png/github-light.png",
          url: "https://github.com/sivaji932/Seatify.git"
        },
        {
          label: "Live Demo",
          url: "https://seatify-3qro.onrender.com/"
        }
      ]
    },
    photos: {
      title: "Role-Based Photo Sharing Platform",
      subtitle: "Secure REST API and cloud-based media delivery.",
      description:
        "A multi-role photo-sharing platform built with FastAPI, SQLModel, and PostgreSQL, featuring JWT authentication, PIN authorization, optimized database queries, and secure AWS S3 media downloads.",
      features: [
        "OAuth2/JWT authentication",
        "Admin and Team role-based access",
        "bcrypt PIN authorization",
        "N+1 query optimization",
        "PostgreSQL connection pooling",
        "S3 presigned URLs for media downloads"
      ],
      tech: ["Python", "FastAPI", "SQLModel", "PostgreSQL", "OAuth2/JWT", "bcrypt", "AWS S3"],
      links: [
        {
          label: "GitHub Repository",
          icon: "src/png/github-light.png",
          url: "https://github.com/sivaji932/Role-Based-Photo-Sharing-Platform"
        }
      ]
    }
  };

  function openProject(projectKey, trigger) {
    const project = projects[projectKey];
    if (!project) return;

    previousFocus = trigger || document.activeElement;
    titleEl.textContent = project.title;
    subtitleEl.textContent = project.subtitle;
    descriptionEl.textContent = project.description;

    featuresEl.replaceChildren();
    project.features.forEach((feature) => {
      const li = document.createElement("li");
      li.textContent = feature;
      featuresEl.appendChild(li);
    });

    techEl.replaceChildren();
    project.tech.forEach((technology) => {
      const tag = document.createElement("span");
      tag.textContent = technology;
      techEl.appendChild(tag);
    });

    linksEl.replaceChildren();

    const linksTitle = document.createElement("h3");
    linksTitle.textContent = "Public Links";
    linksTitle.className = "project-modal-links-title";
    linksEl.appendChild(linksTitle);

    project.links.forEach((link) => {
      const anchor = document.createElement("a");
      anchor.href = link.url;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.setAttribute("aria-label", link.label);
      anchor.title = link.label;

      if (link.icon) {
        const image = document.createElement("img");
        image.src = link.icon;
        image.alt = link.label;
        anchor.appendChild(image);
      } else {
        anchor.textContent = "\u2197";
      }
      linksEl.appendChild(anchor);
    });

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("project-modal-open");
    closeButton.focus();
  }

  function closeProjectModal() {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("project-modal-open");
    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }
  }

  document.querySelectorAll(".project-details-button[data-project]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.project, button));
  });

  modal.querySelectorAll("[data-modal-close]").forEach((element) => {
    element.addEventListener("click", closeProjectModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProjectModal();

    // Keep keyboard focus inside the modal while it is open.
    if (event.key === "Tab" && modal.classList.contains("is-open")) {
      const focusable = modal.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();

/* STATS COUNT-UP ON SCROLL */
(() => {
  const statEls = document.querySelectorAll(".stat-value[data-count]");
  if (!statEls.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = 700;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = (target * eased).toFixed(decimals);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  statEls.forEach((el) => observer.observe(el));
})();
