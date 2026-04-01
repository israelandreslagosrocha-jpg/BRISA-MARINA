// Data needed for logic
const IMAGES = {
  history: [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC87HSnUE6nsZxAgsaDCXtf3FA1ot1nzkb68f8FBjfh93-BVxdRekUwPQ94T2oISjxAcjE_WMDryPRhDGRD8lVjRceTZG0II9as31k_LUAfjqfRL3fK_GVuXfkmWUZQ1JwcHjpLa4wa05_yHoaA7CnnL8UL4G6vaOr8zvpaOQ5TLfQYeNLzQJsdTmh4tXIlk0MICi43SpGAi6FqGGfGKMiD2LddFXemvztP5N5bKRYHdvZsVW8GFAeA3GjF83ZU0hUuE7PPzojgLQg",
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2071&auto=format&fit=crop",
  ],
};

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initCarousel();
  initScrollButtons();
});

// Navbar Logic
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const brand = document.getElementById("navbar-brand");
  const links = document.getElementById("navbar-links");

  function handleScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleScroll);
  // Initial check
  handleScroll();
}

// Scroll to Section Helper
function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    const offset = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
}

function initScrollButtons() {
  // Top logo click
  document.getElementById("brand-link").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Expose function globally for inline onclick attributes
  window.scrollToSection = scrollToSection;
}

// Carousel Logic
function initCarousel() {
  let currentSlide = 0;
  const slides = document.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".carousel-dot");
  const totalSlides = slides.length;

  function showSlide(index) {
    // Hide all
    slides.forEach((slide) => {
      slide.classList.remove("active");
    });

    dots.forEach((dot) => {
      dot.classList.remove("active");
    });

    // Show current
    slides[index].classList.add("active");
    dots[index].classList.add("active");

    currentSlide = index;
  }

  function nextSlide() {
    showSlide((currentSlide + 1) % totalSlides);
  }

  // Auto advance
  const interval = setInterval(nextSlide, 5000);

  // Click handlers for dots
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
      clearInterval(interval);
    });
  });

  // Initial state
  showSlide(0);
}
