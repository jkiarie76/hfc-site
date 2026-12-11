  const filterButtons = document.querySelectorAll<HTMLButtonElement>(".filter-button");
  const galleryCards = document.querySelectorAll<HTMLElement>(".gallery-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      galleryCards.forEach((card) => {
        const matches =
          selectedCategory === "All" ||
          card.dataset.category === selectedCategory;

        card.hidden = !matches;
      });
    });
  });