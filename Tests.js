// صفحة التحاليل: عرض + بحث + فلترة بالأقسام
// البيانات جاية من tests-data.js
(() => {
  const grid = document.getElementById("catalog-grid");
  const search = document.getElementById("catalog-search");
  const filters = document.getElementById("catalog-filters");
  const count = document.getElementById("catalog-count");
  const empty = document.getElementById("catalog-empty");

  const ALL = "الكل";
  let activeGroup = ALL;

  // تبسيط النص العربي عشان البحث يلاقي (أ/ا، ة/ه، ى/ي، التشكيل)
  function normalize(text) {
    return text
      .toLowerCase()
      .replace(/[ً-ْـ]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .trim();
  }

  function renderFilters() {
    const groups = [ALL, ...new Set(TESTS.map((t) => t.group))];

    filters.innerHTML = groups
      .map(
        (g) => `
      <button type="button" class="filter-btn" data-group="${g}" aria-pressed="${g === activeGroup}">
        ${g}
      </button>`,
      )
      .join("");
  }

  function testCard(t) {
    return `
      <article class="test-card">
        <div class="test-card__top">
          <div class="test-card__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 3s-7 8-7 12a7 7 0 0 0 14 0c0-4-7-12-7-12Z" />
              <path d="M9 15h6M12 12v6" />
            </svg>
          </div>
          <span class="test-card__category">${t.group}</span>
        </div>

        <h3>${t.name}</h3>
        <span class="test-card__english">${t.en || ""}</span>

        <a href="booking.html?test=${t.id}" class="test-card__button">
          احجز التحليل
          <span aria-hidden="true">←</span>
        </a>
      </article>`;
  }

  function renderTests() {
    const q = normalize(search.value);

    const results = TESTS.filter(
      (t) =>
        (activeGroup === ALL || t.group === activeGroup) &&
        normalize(`${t.name} ${t.en || ""} ${t.group}`).includes(q),
    );

    grid.innerHTML = results.map(testCard).join("");
    count.textContent = `عدد التحاليل: ${results.length}`;
    empty.hidden = results.length > 0;
  }

  search.addEventListener("input", renderTests);

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    activeGroup = btn.dataset.group;
    filters
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.setAttribute("aria-pressed", b === btn));
    renderTests();
  });

  renderFilters();
  renderTests();
})();
