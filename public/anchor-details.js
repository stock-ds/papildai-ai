function openDetailsForHash(hash) {
  const id = decodeURIComponent(String(hash || "").replace(/^#/, ""));
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  let node = target;
  while (node) {
    if (node.tagName === "DETAILS") node.open = true;
    node = node.parentElement;
  }
}

document.addEventListener("click", (event) => {
  const target = event.target;
  const link = target instanceof Element ? target.closest("a[href^='#']") : null;
  if (!link) return;
  openDetailsForHash(link.getAttribute("href"));
});

window.addEventListener("hashchange", () => openDetailsForHash(location.hash));
openDetailsForHash(location.hash);
