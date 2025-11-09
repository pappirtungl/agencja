document.addEventListener("DOMContentLoaded", function () {
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".main-nav");

  // Toggle mobile menu
  burger.addEventListener("click", () => {
    const expanded = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", !expanded);
    nav.classList.toggle("open");
    burger.classList.toggle('open');
  });

  // Obsługa submenu
  document.querySelectorAll(".main-nav .nav-menu > li").forEach((item) => {
    const submenu = item.querySelector("ul");

    if (submenu) {
      item.classList.add("has-submenu");

      // Tworzymy strzałkę do rozwijania na mobile
      const toggleBtn = document.createElement("button");
      toggleBtn.classList.add("submenu-toggle");
      toggleBtn.setAttribute("aria-label", "Rozwiń lub zwiń submenu");
      toggleBtn.innerHTML = "▶"; // Można zamienić na SVG lub "↓"

      toggleBtn.addEventListener("click", (e) => {
        e.preventDefault();
        item.classList.toggle("submenu-open");

        // Zmieniamy kierunek strzałki
        const isOpen = item.classList.contains("submenu-open");
        toggleBtn.innerHTML = isOpen ? "▼" : "▶";
      });

      // Wstawiamy przycisk tylko na mobile
      if (window.innerWidth <= 768) {
        item.insertBefore(toggleBtn, submenu);
      }
    }
  });
});
