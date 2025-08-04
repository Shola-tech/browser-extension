// Theme toggle
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeIcon.src = isDark ? "assets/images/icon-sun.svg" : "assets/images/icon-moon.svg";
});

// Filter buttons
const filterBtns = document.querySelectorAll(".filter-btn");
const extensionCards = document.querySelectorAll(".extension-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    extensionCards.forEach(card => {
      if (filter === "all" || card.classList.contains(filter)) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Toggle activation using checkboxes
document.querySelectorAll(".extension-card input[type='checkbox']").forEach(checkbox => {
  checkbox.addEventListener("change", () => {
    const card = checkbox.closest(".extension-card");
    if (checkbox.checked) {
      card.classList.add("active");
      card.classList.remove("inactive");
    } else {
      card.classList.add("inactive");
      card.classList.remove("active");
    }
  });
});

// Remove extension
document.querySelectorAll(".remove-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".extension-card");
    card.remove();
  });
});
