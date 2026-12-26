document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const dropdowns = document.querySelectorAll(".dropdown");
  const bidangPills = document.querySelectorAll(".bidang-pill");
  const bidangSections = document.querySelectorAll(".bidang-section");

  // Toggle menu mobile (hamburger)
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Toggle dropdown Profil saat diklik / disentuh
  dropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector(".dropdown-toggle");
    if (!trigger) return;

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !dropdown.classList.contains("open");

      dropdowns.forEach((d) => {
        d.classList.remove("open");
        const btn = d.querySelector(".dropdown-toggle");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        dropdown.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Tutup dropdown saat klik area luar
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".dropdown")) {
      dropdowns.forEach((d) => {
        d.classList.remove("open");
        const btn = d.querySelector(".dropdown-toggle");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }
  });

  // Tutup menu mobile setelah link diklik
  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu) navMenu.classList.remove("active");
      if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Tandai pill bidang aktif saat diklik di halaman struktur
  bidangPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      bidangPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
    });
  });

  // Otomatis pindah pill aktif mengikuti posisi scroll di halaman struktur
  if (bidangSections.length > 0 && bidangPills.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = `#${entry.target.id}`;
            bidangPills.forEach((pill) => {
              pill.classList.toggle("active", pill.getAttribute("href") === activeId);
            });
          }
        });
      },
      {
        rootMargin: "-150px 0px -65% 0px",
        threshold: 0
      }
    );

    bidangSections.forEach((section) => observer.observe(section));
  }
});
