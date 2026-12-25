/*! ----------------------------------------------------------------
   Dear Raihana Mam — Main Navigation, Drawer & Print
   ------------------------------------------------------------------ */
(function () {
  const sections = document.querySelectorAll("section[id]");
  const drawer = document.querySelector(".site-drawer");
  const drawerOpenBtn = document.querySelector(".mobile-menu-btn");
  const drawerCloseBtn = document.querySelector(".drawer-close");
  const drawerBackdrop = document.querySelector(".drawer-backdrop");
  const printBtns = document.querySelectorAll(".print-btn");
  const headerLinks = document.querySelectorAll(".nav-links a");
  const drawerLinks = document.querySelectorAll(".drawer-nav a");

  // ---- Active section indicator ----
  if ("IntersectionObserver" in window && sections.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.getAttribute("id"));
          }
        });
      },
      { root: null, rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((sec) => io.observe(sec));
  }

  function setActive(id) {
    const updateList = (links) => {
      links.forEach((a) => {
        const match = a.getAttribute("href") === "#" + id;
        if (match) {
          a.setAttribute("aria-current", "page");
        } else {
          a.removeAttribute("aria-current");
        }
      });
    };
    updateList(headerLinks);
    updateList(drawerLinks);
  }

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        closeDrawer(false);
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (history.replaceState) {
          history.replaceState(null, "", "#" + id);
        }
      }
    });
  });

  // ---- Mobile drawer ----
  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add("open");
    drawer.removeAttribute("inert");
    if (drawerBackdrop) drawerBackdrop.classList.add("visible");
    if (drawerOpenBtn) drawerOpenBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    const firstFocus = drawer.querySelector("button, a[href]");
    if (firstFocus) firstFocus.focus();
  }

  function closeDrawer(restoreFocus = true) {
    if (!drawer || !drawer.classList.contains("open")) return;
    drawer.classList.remove("open");
    drawer.setAttribute("inert", "");
    if (drawerBackdrop) drawerBackdrop.classList.remove("visible");
    if (drawerOpenBtn) drawerOpenBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (restoreFocus && drawerOpenBtn) drawerOpenBtn.focus();
  }

  if (drawerOpenBtn) drawerOpenBtn.addEventListener("click", openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener("click", () => closeDrawer(true));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => closeDrawer(true));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer && drawer.classList.contains("open")) {
      closeDrawer(true);
    }
  });

  // ---- Print / PDF action (all print buttons) ----
  printBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      closeDrawer(false);
      window.print();
    });
  });

  window.DearRaihanaMain = { openDrawer, closeDrawer };
})();
