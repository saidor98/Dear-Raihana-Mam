/*! ----------------------------------------------------------------
   Dear Raihana Mam — Motion
   Scroll-progress hairline + section reveal (gated by
   prefers-reduced-motion: reduce).
   ------------------------------------------------------------------ */
(function () {
  const progress = document.querySelector(".scroll-progress");
  const observerTargets = document.querySelectorAll(
    "[data-reveal], section.reveal, .reveal"
  );

  // ---- Scroll progress hairline ----
  function onScroll() {
    if (!progress) return;
    const winHeight = document.documentElement.clientHeight;
    const docHeight = document.documentElement.scrollHeight - winHeight;
    const scrolled = window.scrollY || document.documentElement.scrollTop;
    const pct = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;
    progress.style.width = Math.min(100, Math.max(0, pct)) + "%";
  }

  // ---- Reveal observer ----
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const ioOptions = {
    root: null,
    rootMargin: "0px 0px -10% 0px",
    threshold: 0.12,
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, ioOptions);

  observerTargets.forEach((el) => {
    if (prefersReduced) {
      el.classList.add("is-visible");
      el.style.transition = "none";
      el.style.opacity = "1";
      el.style.transform = "none";
    } else {
      el.classList.add("reveal-target");
      io.observe(el);
    }
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  // Expose for tests / external control
  window.DearRaihanaMotion = { onScroll };
})();
