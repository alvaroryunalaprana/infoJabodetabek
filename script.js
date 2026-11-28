if (typeof AOS !== "undefined") {
  AOS.init();
}

function goToRandomPage() {
  const pages = [
    "jakarta.html",
    "bogor.html",
    "depok.html",
    "tangerang.html",
    "bekasi.html",
  ];
  const randomIndex = Math.floor(Math.random() * pages.length);
  window.location.href = pages[randomIndex];
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initLocationSearch();
});

function initMobileNav() {
  const headerBar = document.querySelector(".header");
  const nav = headerBar ? headerBar.querySelector("nav") : null;
  if (!headerBar || !nav) return;

  let toggleBtn = headerBar.querySelector(".nav-toggle");
  if (!toggleBtn) {
    toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "nav-toggle";
    toggleBtn.setAttribute("aria-label", "Toggle navigation menu");
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.innerHTML =
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
    headerBar.insertBefore(toggleBtn, nav);
  }

  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      closeMenu();
    }
  });
}

function initLocationSearch() {
  const searchInput = document.getElementById("location-search");
  const itemContainers = Array.from(document.querySelectorAll(".items"));
  const cards = Array.from(document.querySelectorAll(".items .item"));
  if (!searchInput || cards.length === 0) return;

  const clearBtn = document.getElementById("search-clear");
  const resetBtn = document.getElementById("search-reset");
  const emptyState = document.getElementById("search-empty");
  const queryTextEl = document.getElementById("search-query-text");
  const metaEl = document.getElementById("search-meta");

  const updateFilter = () => {
    const rawQuery = searchInput.value.trim();
    const query = rawQuery.toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const nameEl = card.querySelector("h3");
      const cityEl = card.querySelector("p");
      const name = nameEl ? nameEl.textContent.toLowerCase() : "";
      const city = cityEl ? cityEl.textContent.toLowerCase() : "";
      const matches = !query || name.includes(query) || city.includes(query);

      card.hidden = !matches;
      if (matches) {
        visibleCount += 1;
      }
    });

    itemContainers.forEach((container) => {
      const hasVisibleCard = Boolean(
        container.querySelector(".item:not([hidden])")
      );
      container.hidden = !hasVisibleCard;
    });

    if (clearBtn) {
      clearBtn.hidden = rawQuery.length === 0;
    }

    if (metaEl) {
      if (rawQuery.length === 0) {
        metaEl.textContent = `Showing ${cards.length} location${
          cards.length === 1 ? "" : "s"
        }`;
      } else {
        metaEl.textContent = `Showing ${visibleCount} of ${cards.length} location${
          cards.length === 1 ? "" : "s"
        }`;
      }
    }

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }

    if (queryTextEl) {
      queryTextEl.textContent = rawQuery;
    }
  };

  const resetSearch = () => {
    searchInput.value = "";
    updateFilter();
    searchInput.focus();
  };

  searchInput.addEventListener("input", updateFilter);
  if (clearBtn) {
    clearBtn.addEventListener("click", resetSearch);
  }
  if (resetBtn) {
    resetBtn.addEventListener("click", resetSearch);
  }

  updateFilter();
}
