document.addEventListener("DOMContentLoaded", () => {
  const modeBtn = document.getElementById("dark-mode-btn");
  const body = document.body;
  const icon = modeBtn.querySelector("i");
  const boxes = document.querySelectorAll(".dropdown__box");
  const step = 4;
  let visibleCount = step;

  document.querySelectorAll(".label").forEach((label) => {
    label.addEventListener("click", () => {
      label.parentElement.classList.toggle("active");
    });
  });

  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    icon.classList.replace("fa-moon", "fa-sun");
  }

  modeBtn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    const isDark = body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    isDark
      ? icon.classList.replace("fa-moon", "fa-sun")
      : icon.classList.replace("fa-sun", "fa-moon");
  });

  function updateVisibility() {
    if (window.innerWidth <= 768) {
      const oldContainer = document.querySelector(".btn-container");
      if (oldContainer) oldContainer.remove();

      boxes.forEach((box, index) => {
        box.style.display = index < visibleCount ? "block" : "none";
      });

      const btnContainer = document.createElement("div");
      btnContainer.className = "btn-container";

      if (visibleCount > step) {
        const lessBtn = document.createElement("button");
        lessBtn.className = "load-more-btn less-btn";
        lessBtn.innerHTML = '<i class="fa-solid fa-minus"></i> Daha az';
        lessBtn.onclick = () => {
          visibleCount -= step;
          updateVisibility();
        };
        btnContainer.appendChild(lessBtn);
      }

      if (visibleCount < boxes.length) {
        const moreBtn = document.createElement("button");
        moreBtn.className = "load-more-btn";
        moreBtn.innerHTML = 'Daha çox <i class="fa-solid fa-plus"></i>';
        moreBtn.onclick = () => {
          visibleCount += step;
          updateVisibility();
        };
        btnContainer.appendChild(moreBtn);
      }

      if (btnContainer.hasChildNodes()) {
        const lastVisibleIndex = Math.min(visibleCount, boxes.length) - 1;
        boxes[lastVisibleIndex].after(btnContainer);
      }
    } else {
      boxes.forEach((box) => (box.style.display = "block"));
      const container = document.querySelector(".btn-container");
      if (container) container.remove();
    }
  }

  window.addEventListener("resize", updateVisibility);
  updateVisibility();
});