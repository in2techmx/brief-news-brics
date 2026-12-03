// Controlador del portal Brief News: China y BRICS en el Mundo
(function () {
  const postsContainer = document.getElementById("posts");
  const monthSelect = document.getElementById("month-filter");
  const themeButtons = document.querySelectorAll("[data-theme]");
  const langButtons = document.querySelectorAll("[data-lang]");

  const modal = document.getElementById("detail-modal");
  const modalClose = document.getElementById("modal-close");
  const modalBackdrop = document.getElementById("modal-backdrop");

  let activeMonth = "all";
  let activeTheme = "all";
  let activeLang = "es";

  function t(key) {
    return (window.I18N && window.I18N[activeLang] && window.I18N[activeLang][key]) || key;
  }

  function applyTranslations() {
    document.getElementById("ui-badge").textContent = t("badge");
    document.getElementById("ui-title").textContent = t("title");
    document.getElementById("ui-subtitle").textContent = t("subtitle");
    document.getElementById("ui-year-month").textContent = t("yearMonth");
    document.getElementById("ui-all-months").textContent = t("allMonths");
    document.getElementById("ui-axis").textContent = t("axis");
    document.getElementById("ui-all").textContent = t("all");
    document.getElementById("ui-china").textContent = t("china");
    document.getElementById("ui-brics").textContent = t("brics");
    document.getElementById("ui-anglosfera").textContent = t("anglosfera");
    document.getElementById("ui-macro").textContent = t("macro");
    document.getElementById("ui-brics-col").textContent = t("bricsCol");
    document.getElementById("ui-west-col").textContent = t("westCol");
    document.getElementById("ui-convergences").textContent = t("convergences");
    document.getElementById("ui-divergences").textContent = t("divergences");
  }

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

  function renderSourceStack(list) {
    return (list || [])
      .map(
        (s) => `
      <div class="source-item">
        <div class="source-name">${s.source}</div>
        <div class="source-title">${s.title}</div>
        <p class="source-synopsis">${s.synopsis}</p>
        <a class="source-link" href="${s.url}" target="_blank" rel="noopener noreferrer">${t("readSource")}</a>
      </div>
    `
      )
      .join("");
  }

  function openModal(item) {
    document.getElementById("modal-meta").innerHTML = `<span>${item.episode}</span><span>${item.yearMonth} · ${item.dateLabel}</span>`;
    document.getElementById("modal-title").textContent = item.title;
    document.getElementById("modal-summary").textContent = item.summary;
    document.getElementById("modal-brics-list").innerHTML = renderSourceStack(item.bricsSources);
    document.getElementById("modal-west-list").innerHTML = renderSourceStack(item.westernSources);

    document.getElementById("modal-convergences").innerHTML = (item.convergences || [])
      .map((c) => `<li>${c}</li>`)
      .join("");
    document.getElementById("modal-divergences").innerHTML = (item.divergences || [])
      .map((d) => `<li>${d}</li>`)
      .join("");

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function render() {
    const items = (window.BRIEFS_DATA || []).filter((item) => {
      const matchMonth = activeMonth === "all" || item.yearMonth === activeMonth;
      const matchTheme =
        activeTheme === "all" || (item.themes && item.themes.includes(activeTheme));
      return matchMonth && matchTheme;
    });

    if (items.length === 0) {
      postsContainer.innerHTML = `<div class="empty-state">${t("empty")}</div>`;
      return;
    }

    postsContainer.innerHTML = items
      .map(
        (item) => `
      <article class="post-card clickable" data-id="${item.id}" tabindex="0" role="button">
        <div class="post-header">
          <span>${item.yearMonth} · ${item.week || item.episode}</span>
          <span>${item.dateLabel}</span>
        </div>
        <h2>${item.title}</h2>
        <p class="post-summary">${item.summary}</p>
        <div class="click-hint">${t("clickHint")}</div>
      </article>
    `
      )
      .join("");

    document.querySelectorAll(".post-card.clickable").forEach((card) => {
      const id = card.getAttribute("data-id");
      const item = (window.BRIEFS_DATA || []).find((b) => b.id === id);
      if (!item) return;
      card.addEventListener("click", () => openModal(item));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(item);
        }
      });
    });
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

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      langButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeLang = btn.getAttribute("data-lang");
      applyTranslations();
      render();
    });
  });

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
  });

  populateMonths();
  applyTranslations();
  render();
})();
