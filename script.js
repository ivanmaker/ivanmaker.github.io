document.querySelectorAll("[data-year]").forEach((target) => {
  target.textContent = new Date().getFullYear();
});

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (menuButton && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const collection = document.querySelector(".collection-disclosure");
const collectionLabel = collection?.querySelector(".collection-action-label");
if (collection && collectionLabel) {
  collection.addEventListener("toggle", () => {
    collectionLabel.textContent = collection.open ? "Close collection" : "Open collection";
  });
}

// The source site supplies these images. Keep the card readable if one is absent
// in a local preview or the deployed asset path changes.
document.querySelectorAll(".project-media img").forEach((img) => {
  const showFallback = () => { img.hidden = true; };
  img.addEventListener("error", showFallback, { once: true });
  if (img.complete && img.naturalWidth === 0) showFallback();
});
