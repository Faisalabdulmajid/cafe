// ===== DOM ELEMENTS =====
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const backToTop = document.getElementById("backToTop");
const menuBtns = document.querySelectorAll(".menu-btn");
const menuItems = document.querySelectorAll(".menu-item");

// ===== MOBILE NAVIGATION =====
function toggleMobileMenu() {
  navMenu.classList.toggle("active");
  navToggle.classList.toggle("active");
}

// Event listener for mobile menu toggle
if (navToggle) {
  navToggle.addEventListener("click", toggleMobileMenu);
}

// Close mobile menu when clicking on nav links
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    navToggle.classList.remove("active");
  });
});

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
    navMenu.classList.remove("active");
    navToggle.classList.remove("active");
  }
});

// ===== SMOOTH SCROLLING =====
function smoothScroll(target) {
  const element = document.querySelector(target);
  if (element) {
    const offsetTop = element.offsetTop - 80; // Account for fixed navbar
    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });
  }
}

// Add smooth scrolling to all anchor links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = link.getAttribute("href");
    smoothScroll(target);
  });
});

// ===== NAVBAR BACKGROUND ON SCROLL =====
function updateNavbarOnScroll() {
  const navbar = document.querySelector(".navbar");
  const scrolled = window.pageYOffset;

  if (scrolled > 100) {
    navbar.style.background = "rgba(255, 255, 255, 0.98)";
    navbar.style.boxShadow = "0 2px 20px rgba(0,0,0,0.15)";
  } else {
    navbar.style.background = "rgba(255, 255, 255, 0.95)";
    navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
  }
}

// ===== BACK TO TOP BUTTON =====
function updateBackToTopButton() {
  const scrolled = window.pageYOffset;
  const windowHeight = window.innerHeight;

  if (scrolled > windowHeight / 2) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
}

// Back to top functionality
if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// ===== MENU FILTERING =====
function filterMenu(category) {
  // Update active button
  menuBtns.forEach((btn) => btn.classList.remove("active"));
  document
    .querySelector(`[data-category="${category}"]`)
    .classList.add("active");

  // Filter menu items with animation
  menuItems.forEach((item, index) => {
    const itemCategory = item.getAttribute("data-category");

    if (category === "all" || itemCategory === category) {
      // Show item with delay for stagger effect
      setTimeout(() => {
        item.style.display = "block";
        item.style.opacity = "0";
        item.style.transform = "translateY(20px)";

        // Animate in
        setTimeout(() => {
          item.style.opacity = "1";
          item.style.transform = "translateY(0)";
        }, 10);
      }, index * 100);
    } else {
      // Hide item
      item.style.opacity = "0";
      item.style.transform = "translateY(-20px)";
      setTimeout(() => {
        item.style.display = "none";
      }, 300);
    }
  });
}

// Add event listeners to menu filter buttons
menuBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const category = btn.getAttribute("data-category");
    filterMenu(category);
  });
});

// ===== SCROLL ANIMATIONS =====
function animateOnScroll() {
  const elements = document.querySelectorAll(
    ".about-item, .menu-item, .gallery-item, .contact-item"
  );

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150; // pixels from bottom of viewport

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add("animate-in");
    }
  });
}

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
function createIntersectionObserver() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");

        // Add stagger delay for multiple items
        const siblings = Array.from(entry.target.parentNode.children);
        const index = siblings.indexOf(entry.target);
        entry.target.style.animationDelay = `${index * 0.1}s`;
      }
    });
  }, observerOptions);

  // Observe elements
  const elementsToObserve = document.querySelectorAll(
    ".about-item, .menu-item, .gallery-item, .contact-item, .hero-features .feature"
  );

  elementsToObserve.forEach((el) => observer.observe(el));
}

// ===== ACTIVE NAVIGATION HIGHLIGHT =====
function updateActiveNavigation() {
  const sections = document.querySelectorAll("section[id]");
  const scrollPos = window.pageYOffset + 100;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      // Remove active class from all nav links
      navLinks.forEach((link) => link.classList.remove("active"));
      // Add active class to current nav link
      if (navLink) {
        navLink.classList.add("active");
      }
    }
  });
}

// ===== TYPING EFFECT FOR HERO TITLE (DISABLED) =====
function createTypingEffect() {
  // Disabled typing effect to prevent HTML rendering issues
  // Hero title will display normally without animation
  return;
}

// ===== PARALLAX SCROLLING EFFECT =====
function parallaxEffect() {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector(".hero");

  if (hero) {
    const speed = scrolled * 0.5;
    hero.style.transform = `translateY(${speed}px)`;
  }
}

// ===== LAZY LOADING FOR IMAGES =====
function lazyLoadImages() {
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove("lazy");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const counters = document.querySelectorAll("[data-count]");

  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute("data-count"));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
      if (current < target) {
        current += increment;
        counter.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };

    updateCounter();
  });
}

// ===== SCROLL EVENT LISTENERS =====
let scrollTimeout;
function handleScroll() {
  // Clear timeout if it exists
  if (scrollTimeout) {
    clearTimeout(scrollTimeout);
  }

  // Throttle scroll events
  scrollTimeout = setTimeout(() => {
    updateNavbarOnScroll();
    updateBackToTopButton();
    updateActiveNavigation();

    // Disable parallax on mobile for performance
    if (window.innerWidth > 768) {
      parallaxEffect();
    }
  }, 10);
}

// ===== RESIZE EVENT HANDLER =====
function handleResize() {
  // Close mobile menu on resize to desktop
  if (window.innerWidth > 768) {
    navMenu.classList.remove("active");
    navToggle.classList.remove("active");
  }
}

// ===== FORM HANDLING (if you add a contact form later) =====
function handleContactForm() {
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Get form data
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);

      // Simple validation
      if (!data.name || !data.email || !data.message) {
        showNotification(
          "Mohon lengkapi semua field yang diperlukan.",
          "error"
        );
        return;
      }

      // Show loading state
      showNotification("Mengirim pesan...", "loading");

      // Simulate form submission (replace with actual form handling)
      setTimeout(() => {
        showNotification(
          "Pesan berhasil dikirim! Kami akan menghubungi Anda segera.",
          "success"
        );
        contactForm.reset();
      }, 2000);
    });
  }
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // Add notification to page
  document.body.appendChild(notification);

  // Show notification
  setTimeout(() => notification.classList.add("show"), 100);

  // Hide and remove notification
  setTimeout(() => {
    notification.classList.remove("show");
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}

// ===== THEME TOGGLE (Optional feature) =====
function initThemeToggle() {
  const themeToggle = document.getElementById("theme-toggle");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      const isDark = document.body.classList.contains("dark-theme");
      localStorage.setItem("theme", isDark ? "dark" : "light");
    });

    // Load saved theme
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.body.classList.add("dark-theme");
    }
  }
}

// ===== PERFORMANCE OPTIMIZATION =====
function optimizePerformance() {
  // Preload critical resources
  const criticalResources = [
    "assets/css/style.css",
    "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Dancing+Script:wght@400;600;700&display=swap",
  ];

  criticalResources.forEach((resource) => {
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.href = resource;
    document.head.appendChild(link);
  });
}

// ===== ACCESSIBILITY IMPROVEMENTS =====
function improveAccessibility() {
  // Add skip to content link
  const skipLink = document.createElement("a");
  skipLink.href = "#main-content";
  skipLink.className = "skip-link";
  skipLink.textContent = "Skip to main content";
  document.body.insertBefore(skipLink, document.body.firstChild);

  // Keyboard navigation for menu
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      navMenu.classList.remove("active");
      navToggle.classList.remove("active");
    }
  });

  // Focus management for mobile menu
  navToggle.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleMobileMenu();
    }
  });
}

// ===== LOADING ANIMATION =====
function showLoadingAnimation() {
  const loader = document.createElement("div");
  loader.className = "page-loader";
  loader.innerHTML = `
        <div class="loader-content">
            <div class="coffee-loader">
                <i class="fas fa-mug-hot"></i>
            </div>
            <p>Loading Cozy Corner...</p>
        </div>
    `;
  document.body.appendChild(loader);

  // Hide loader when page is fully loaded
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("fade-out");
      setTimeout(() => loader.remove(), 500);
    }, 1000);
  });
}

// ===== INITIALIZATION =====
function init() {
  // Core functionality
  createIntersectionObserver();
  lazyLoadImages();
  handleContactForm();

  // Enhanced features
  initThemeToggle();
  optimizePerformance();
  improveAccessibility();

  // Show loading animation
  if (document.readyState === "loading") {
    showLoadingAnimation();
  }

  // Typing effect disabled to prevent rendering issues
  // Hero title will display normally
}

// ===== EVENT LISTENERS =====
window.addEventListener("scroll", handleScroll);
window.addEventListener("resize", handleResize);

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

// ===== CONSOLE WELCOME MESSAGE =====
console.log(`
🎉 Welcome to Cozy Corner Cafe Website!
☕ Made with love for portfolio showcase
🚀 Optimized for GitHub Pages deployment

Features:
✅ Responsive Design
✅ Smooth Animations  
✅ Interactive Menu
✅ Performance Optimized
✅ Accessibility Features

Happy coding! ☕️
`);
