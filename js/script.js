/* ============================================================
   ANIKA AGARWAL — PORTFOLIO
   Shared interaction layer
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Header show/hide on scroll ---------------- */
  const header = document.querySelector(".site-header");
  if (header) {
    let lastY = window.scrollY;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 10);
      if (y > lastY && y > 200) {
        header.classList.add("nav-hidden");
      } else {
        header.classList.remove("nav-hidden");
      }
      lastY = y;
    }, { passive: true });
  }

  /* ---------------- Mobile full-screen menu ---------------- */
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileMenu.classList.toggle("is-open", !isOpen);
      document.body.style.overflow = !isOpen ? "hidden" : "";
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });

    const mmParent = mobileMenu.querySelector(".mm-parent");
    const mmSubmenu = mobileMenu.querySelector(".mobile-submenu");
    if (mmParent && mmSubmenu) {
      mmParent.addEventListener("click", () => {
        const open = mmSubmenu.classList.toggle("is-open");
        mmParent.setAttribute("aria-expanded", String(open));
      });
    }
  }

  /* ---------------- Scroll reveal ---------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------------- Index-row hover preview image (desktop only) ---------------- */
  const hoverPreview = document.querySelector(".hover-preview");
  const indexRows = document.querySelectorAll(".index-row[data-preview]");
  if (hoverPreview && indexRows.length && window.matchMedia("(hover: hover)").matches) {
    const img = hoverPreview.querySelector("img");
    let targetX = 0, targetY = 0, currentX = 0, currentY = 0, raf = null;

    const loop = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      hoverPreview.style.transform = `translate(${currentX}px, ${currentY}px)`;
      raf = requestAnimationFrame(loop);
    };

    indexRows.forEach((row) => {
      row.addEventListener("mouseenter", () => {
        const src = row.getAttribute("data-preview");
        if (src && img) img.src = src;
        hoverPreview.classList.add("is-visible");
        if (!raf) raf = requestAnimationFrame(loop);
      });
      row.addEventListener("mousemove", (e) => {
        targetX = e.clientX + 24;
        targetY = e.clientY - 140;
      });
      row.addEventListener("mouseleave", () => {
        hoverPreview.classList.remove("is-visible");
      });
    });
  }

  /* ---------------- Lightbox for galleries ---------------- */
  const lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    const lightboxImg = lightbox.querySelector("img");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const openers = document.querySelectorAll("[data-lightbox]");

    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
    };

    openers.forEach((opener) => {
      opener.addEventListener("click", () => {
        const src = opener.getAttribute("data-lightbox");
        const alt = opener.querySelector("img")?.alt || "";
        if (lightboxImg) {
          lightboxImg.src = src;
          lightboxImg.alt = alt;
        }
        lightbox.classList.add("is-open");
        document.body.style.overflow = "hidden";
      });
    });

    closeBtn?.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  /* ---------------- Current year in footer ---------------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
