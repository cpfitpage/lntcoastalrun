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

/* Footer: keep the copyright year current (2026 is the no-JS fallback). */
document.querySelectorAll(".footer-year").forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
