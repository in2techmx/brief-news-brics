// Controlador del portal Brief News: China y BRICS en el Mundo
(function () {
  const postsContainer = document.getElementById("posts");
  const monthSelect = document.getElementById("month-filter");
  const themeButtons = document.querySelectorAll("[data-theme]");

  let activeMonth = "all";
  let activeTheme = "all";

  function populateMonths() {
    const months = Array.from(
      new Set((window.BRIEFS_DATA || []).map((b) => b.yearMonth))
    ).sort((a, b) => b.localeCompare(a));

    months.forEach((ym) => {
      const opt = document.createElement("option");
      opt.value = ym;
      opt.textContent = ym;
      monthSelect.appendChild(opt);
    });
  }

  function render() {
    const items = (window.BRIEFS_DATA || []).filter((item) => {
      const matchMonth = activeMonth === "all" || item.yearMonth === activeMonth;
      const matchTheme =
        activeTheme === "all" || (item.themes && item.themes.includes(activeTheme));
      return matchMonth && matchTheme;
    });

    if (items.length === 0) {
      postsContainer.innerHTML =
        '<div class="empty-state">No hay análisis registrados para este filtro.</div>';
      return;
    }

    postsContainer.innerHTML = items
      .map(
        (item) => `
      <article class="post-card">
        <div class="post-header">
          <span>${item.episode}</span>
          <span>${item.yearMonth} · ${item.dateLabel}</span>
        </div>
        <h2>${item.title}</h2>
        <p class="post-summary">${item.summary}</p>
        <div class="perspectives">
          <div class="panel">
            <h3>🇨🇳 Visión China / BRICS</h3>
            <p>${item.chinaBrics}</p>
          </div>
          <div class="panel">
            <h3>🇺🇸🇬🇧 Visión Anglosfera</h3>
            <p>${item.anglosfera}</p>
          </div>
        </div>
        <div class="impact-box">
          <strong>Clave / Impacto:</strong> ${item.impact}
        </div>
      </article>
    `
      )
      .join("");
  }

  monthSelect.addEventListener("change", (e) => {
    activeMonth = e.target.value;
    render();
  });

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      themeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeTheme = btn.getAttribute("data-theme");
      render();
    });
  });

  populateMonths();
  render();
})();
