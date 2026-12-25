/*! ----------------------------------------------------------------
   Dear Raihana Mam — Motion
   Scroll-progress hairline + section reveal (respects prefers-reduced-motion)
   ------------------------------------------------------------------ */
(function () {
  const progress = document.querySelector(".scroll-progress");
  const observerTargets = document.querySelectorAll("section.reveal, .reveal-target");

  function onScroll() {
    if (!progress) return;
    const winHeight = document.documentElement.clientHeight;
    const docHeight = document.documentElement.scrollHeight - winHeight;
    const scrolled = window.scrollY || document.documentElement.scrollTop;
    const pct = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;
    progress.style.width = Math.min(100, Math.max(0, pct)) + "%";
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasIO = "IntersectionObserver" in window;

  if (prefersReduced || !hasIO) {
    observerTargets.forEach((el) => {
      el.classList.add("is-visible");
    });
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );

    observerTargets.forEach((el, idx) => {
      el.classList.add("reveal-target");
      if (idx === 0) {
        // Hero is immediately visible on load
        el.classList.add("is-visible");
      } else {
        io.observe(el);
      }
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  window.DearRaihanaMotion = { onScroll };
})();
