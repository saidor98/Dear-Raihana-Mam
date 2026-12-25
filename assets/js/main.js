/*! ----------------------------------------------------------------
   Dear Raihana Mam — Main
   - Active-section indicator (IntersectionObserver)
   - Mobile drawer open/close + inert/focus management
   - Print/PDF action
   - Smooth anchor navigation
   ------------------------------------------------------------------ */
(function () {
  const DATA = window.DATA || {};
  // ---- Reveal all section content on page load ----
  const revealTargets = document.querySelectorAll(".reveal-target");
  revealTargets.forEach((target) => {
    target.classList.add("is-visible");
  });
  const navLinks = document.querySelectorAll(".nav-links a, .drawer-nav a");
  const sections = document.querySelectorAll("section[id]");
  const drawer = document.querySelector(".site-drawer");
  const drawerOpenBtn = document.querySelector(".mobile-menu-btn");
  const drawerCloseBtn = document.querySelector(".drawer-close");
  const drawerBackdrop = document.querySelector(".drawer-backdrop");
  const printBtn = document.querySelector(".print-btn");
  const headerLinks = document.querySelectorAll(".nav-links a");

  // ---- Active section indicator ----
  const observerOptions = { root: null, rootMargin: "-28% 0px -60% 0px", threshold: 0 };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        setActive(id);
      }
    });
  }, observerOptions);

  sections.forEach((sec) => io.observe(sec));

  function setActive(id) {
    // update header nav
    headerLinks.forEach((a) => {
      const match = a.getAttribute("href") === "#" + id;
      a.setAttribute("aria-current", match ? "page" : null);
      if (match) a.classList.add("is-active"); else a.classList.remove("is-active");
    });
    // update drawer nav
    document.querySelectorAll(".drawer-nav a").forEach((a) => {
      const match = a.getAttribute("href") === "#" + id;
      a.setAttribute("aria-current", match ? "page" : null);
    });
  }

  // ---- Smooth scroll for anchors ----
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        closeDrawer();
        // update URL without jump
        history.pushState(null, "", "#" + id);
      }
    });
  });

  // ---- Mobile drawer ----
  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add("open");
    drawer.removeAttribute("inert");
    if (drawerBackdrop) drawerBackdrop.classList.add("visible");
    document.body.style.overflow = "hidden";
    const firstFocus = drawer.querySelector('[href], button');
    if (firstFocus) firstFocus.focus();
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("open");
    drawer.setAttribute("inert", "");
    if (drawerBackdrop) drawerBackdrop.classList.remove("visible");
    document.body.style.overflow = "";
    if (drawerOpenBtn) drawerOpenBtn.focus();
  }

  if (drawerOpenBtn) drawerOpenBtn.addEventListener("click", openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener("click", closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);

  // Escape closes drawer
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer && drawer.classList.contains("open")) {
      closeDrawer();
    }
  });

  // ---- Print / PDF action ----
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // Expose
  window.DearRaihanaMain = { openDrawer, closeDrawer };
})();
