const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function paint() {
  if (reduceMotion) return;

  document.querySelectorAll("[data-parallax]").forEach((layer) => {
    const speed = Number(layer.dataset.parallax) || 0.25;
    const parent = layer.parentElement;
    const rect = parent.getBoundingClientRect();
    const view = window.innerHeight;
    const raw = (view - rect.top) / (view + rect.height);
    const progress = Math.min(1, Math.max(0, raw));
    const travel = Math.min(parent.offsetHeight, view) * speed * 0.45;
    const shift = (progress - 0.5) * travel;
    layer.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
  });
}

let frame = 0;
window.addEventListener(
  "scroll",
  () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(paint);
  },
  { passive: true }
);
paint();

/* FAQ: show the first 5 questions; "Show more" reveals the rest.
   Without JavaScript every question stays visible. */
const faqMore = document.querySelector(".faq-more");
const faqExtras = document.querySelectorAll(".faq-item[data-extra]");

if (faqMore && faqExtras.length) {
  const setExpanded = (open) => {
    faqExtras.forEach((item) => {
      item.hidden = !open;
    });
    faqMore.setAttribute("aria-expanded", String(open));
    faqMore.textContent = open
      ? "Show fewer questions"
      : `Show ${faqExtras.length} more questions`;
  };

  faqMore.hidden = false;
  setExpanded(false);

  faqMore.addEventListener("click", (event) => {
    const open = faqMore.getAttribute("aria-expanded") !== "true";
    setExpanded(open);
    // Keyboard users (event.detail is 0): move focus to the first newly shown
    // question. Mouse/touch users keep their place, with no focus outline.
    if (open && event.detail === 0) faqExtras[0].querySelector("summary").focus();
  });
}
