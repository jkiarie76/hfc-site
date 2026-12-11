
  const filterButtons = document.querySelectorAll<HTMLButtonElement>(
    ".filter-button"
  );
  const newsCards = document.querySelectorAll<HTMLElement>(".news-card");
  const emptyState = document.querySelector<HTMLElement>("#empty-state");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      let visibleCount = 0;

      newsCards.forEach((card) => {
        const matches =
          selectedFilter === "All News" ||
          card.dataset.category === selectedFilter;

        card.hidden = !matches;

        if (matches) visibleCount++;
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    });
  });
