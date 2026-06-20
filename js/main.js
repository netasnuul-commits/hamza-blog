/* =========================
   main.js
   التفاعلات العامة للموقع
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const siteHeader = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const backToTop = document.getElementById("backToTop");
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  /* فتح وإغلاق قائمة الهاتف */
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* تمييز رابط الصفحة الحالية */
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  /* تغيير شكل Navbar عند النزول + زر العودة للأعلى */
  const handleScroll = () => {
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", window.scrollY > 50);
    }

    if (backToTop) {
      backToTop.classList.toggle("show", window.scrollY > 420);
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* تأثير ظهور العناصر عند التمرير */
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  /* تأثير عداد الأرقام في قسم الإحصائيات */
  const counters = document.querySelectorAll(".counter");
  let countersStarted = false;

  const animateCounters = () => {
    if (countersStarted) return;
    countersStarted = true;

    counters.forEach((counter) => {
      const target = Number(counter.dataset.target || 0);
      const duration = 1500;
      const startTime = performance.now();

      const update = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(easedProgress * target);
        counter.textContent = value;

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          counter.textContent = target;
        }
      };

      requestAnimationFrame(update);
    });
  };

  if (counters.length) {
    if ("IntersectionObserver" in window) {
      const countersObserver = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          animateCounters();
          countersObserver.disconnect();
        }
      }, { threshold: 0.35 });

      counters.forEach((counter) => countersObserver.observe(counter));
    } else {
      animateCounters();
    }
  }

  /* فلترة المشاريع */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      portfolioItems.forEach((item) => {
        const category = item.dataset.category;
        const shouldShow = filter === "all" || category === filter;

        if (shouldShow) {
          item.classList.remove("hide");
          setTimeout(() => item.classList.add("visible"), 20);
        } else {
          item.classList.add("hide");
        }
      });
    });
  });

  /* تحقق بسيط من نموذج التواصل */
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const fields = [
        { id: "name", message: "اكتب الاسم من فضلك." },
        { id: "phone", message: "اكتب رقم الهاتف من فضلك." },
        { id: "email", message: "اكتب بريداً إلكترونياً صحيحاً.", email: true },
        { id: "message", message: "اكتب رسالة قصيرة عن فكرتك." }
      ];

      let isValid = true;

      fields.forEach((field) => {
        const input = document.getElementById(field.id);
        if (!input) return;

        const error = input.parentElement.querySelector(".field-error");
        const value = input.value.trim();
        let hasError = false;

        if (!value) {
          hasError = true;
        }

        if (field.email && value) {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          hasError = !emailPattern.test(value);
        }

        if (hasError) {
          isValid = false;
          if (error) error.textContent = field.message;
          input.setAttribute("aria-invalid", "true");
        } else {
          if (error) error.textContent = "";
          input.removeAttribute("aria-invalid");
        }
      });

      if (!isValid) return;

      if (formSuccess) {
        formSuccess.classList.add("show");
      }

      contactForm.reset();

      setTimeout(() => {
        if (formSuccess) {
          formSuccess.classList.remove("show");
        }
      }, 4500);
    });
  }
});
