document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = themeToggle.querySelector("i");
  const slides = document.querySelectorAll(".slide");
  const nextBtn = document.getElementById("arrow-right");
  const prevBtn = document.getElementById("arrow-left");
  const contactForm = document.getElementById("contactForm");

  if (hamburger && navLinks) {
    hamburger.onclick = () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
      document.body.style.overflow = navLinks.classList.contains("active")
        ? "hidden"
        : "auto";
    };

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.onclick = () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
        document.body.style.overflow = "auto";
      };
    });
  }

  const toggleTheme = (isDark) => {
    document.body.classList.toggle("dark-mode", isDark);
    themeIcon.className = isDark ? "fas fa-sun" : "fas fa-moon";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  themeToggle.onclick = () =>
    toggleTheme(!document.body.classList.contains("dark-mode"));

  if (localStorage.getItem("theme") === "dark") toggleTheme(true);

  let currentSlide = 0;
  const showSlide = (n) => {
    slides.forEach((s) => s.classList.remove("active"));
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
  };

  if (nextBtn && prevBtn) {
    nextBtn.onclick = () => showSlide(currentSlide + 1);
    prevBtn.onclick = () => showSlide(currentSlide - 1);
    setInterval(() => showSlide(currentSlide + 1), 5000);
  }

  const counters = document.querySelectorAll(".counter");
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        counters.forEach((counter) => {
          const target = +counter.dataset.target;
          const speed = target / 50;
          const update = () => {
            const current = +counter.innerText;
            if (current < target) {
              counter.innerText = Math.ceil(current + speed);
              setTimeout(update, 30);
            } else counter.innerText = target;
          };
          update();
        });
        observer.disconnect();
      }
    },
    { threshold: 0.5 },
  );

  const statsSection = document.querySelector("#stats-section");
  if (statsSection) observer.observe(statsSection);

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector(".submit-btn");
      const originalText = btn.innerHTML;

      btn.innerHTML = 'Göndərilir... <i class="fas fa-spinner fa-spin"></i>';
      btn.disabled = true;

      setTimeout(() => {
        document.getElementById("formStatus").innerText = "Uğurla göndərildi!";
        btn.innerHTML = 'Göndərildi <i class="fas fa-check"></i>';
        contactForm.reset();

        setTimeout(() => {
          btn.disabled = false;
          btn.innerHTML = originalText;
          document.getElementById("formStatus").innerText = "";
        }, 3000);
      }, 2000);
    });
  }

  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
        }
      });
      item.classList.toggle("active");
    });
  });
});

// Scroll to Top Logic
const scrollTopBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 400) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.onclick = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
