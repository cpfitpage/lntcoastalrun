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
