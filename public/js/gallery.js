
const filterButtons = document.querySelectorAll(".filter-button");
const galleryCards = document.querySelectorAll(".gallery-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    // Update active filter button
    filterButtons.forEach((item) => {
      const isActive = item === button;

      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    // Show only matching gallery images
    galleryCards.forEach((card) => {
      const cardCategory = card.dataset.category;

      const matches =
        selectedCategory === "All" ||
        cardCategory === selectedCategory;

      card.hidden = !matches;
    });
  });
});
