/*! ----------------------------------------------------------------
   Dear Raihana Mam — Gallery & Accessible Lightbox
   ------------------------------------------------------------------ */
(function () {
  const DATA = window.DATA || {};
  const items = (DATA.gallery && DATA.gallery.items) || [];
  const grid = document.querySelector(".gallery");

  const monogramSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="400" viewBox="0 0 320 400">' +
    '<rect width="320" height="400" fill="#FCE8ED" rx="12"/>' +
    '<text x="160" y="210" font-family="Georgia,serif" font-size="44" fill="#831B43" text-anchor="middle">♥</text>' +
    "</svg>";

  function escapeHtml(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function buildGallery() {
    if (!grid || !items.length) return;
    grid.innerHTML = items
      .map(
        (item, index) => `
      <figure class="gallery-card" data-id="${escapeHtml(item.id)}">
        <button class="gallery-trigger" type="button" data-index="${index}" aria-label="বিস্তারিত দেখুন — ${escapeHtml(item.captionBn || item.captionEn || "")}">
          <div class="gallery-media">
            <img
              src="${escapeHtml(item.src)}"
              alt="${escapeHtml(item.altBn || item.altEn || "")}"
              width="320"
              height="400"
              loading="lazy"
              decoding="async"
              onerror="this.onerror=null;this.src='data:image/svg+xml;utf8,${encodeURIComponent(monogramSvg)}';"
            />
          </div>
          <figcaption class="gallery-caption">
            <span class="title">${escapeHtml(item.captionBn || "")}</span>
            <span class="date">${escapeHtml(item.captionEn || "")}</span>
          </figcaption>
        </button>
      </figure>
    `
      )
      .join("");

    grid.querySelectorAll(".gallery-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-index")) || 0;
        openLightbox(idx);
      });
    });
  }

  // ---- Lightbox ----
  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = document.querySelector(".lightbox__img");
  const lightboxCaption = document.querySelector(".lightbox__caption");
  const lightboxMeta = document.querySelector(".lightbox__meta");
  const lightboxClose = document.querySelector(".lightbox__close");
  const lightboxPrev = document.querySelector(".lightbox__prev");
  const lightboxNext = document.querySelector(".lightbox__next");

  let currentIndex = 0;
  let previouslyFocused = null;
  let touchStartX = 0;

  function openLightbox(index) {
    if (!lightbox || !items.length) return;
    currentIndex = ((index % items.length) + items.length) % items.length;
    renderLightbox(items[currentIndex]);

    previouslyFocused = document.activeElement;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (previouslyFocused && typeof previouslyFocused.focus === "function") {
      previouslyFocused.focus();
    }
    previouslyFocused = null;
  }

  function renderLightbox(item) {
    if (!item) return;
    const alt = item.altBn || item.altEn || "";
    const caption = item.captionBn || item.captionEn || "";
    const meta = item.captionEn || "";
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = alt;
      lightboxImg.onerror = function () {
        this.onerror = null;
        this.src = "data:image/svg+xml;utf8," + encodeURIComponent(monogramSvg);
      };
    }
    if (lightboxCaption) lightboxCaption.textContent = caption;
    if (lightboxMeta) lightboxMeta.textContent = meta;
    if (lightboxPrev) lightboxPrev.style.display = items.length > 1 ? "inline-flex" : "none";
    if (lightboxNext) lightboxNext.style.display = items.length > 1 ? "inline-flex" : "none";
  }

  function changeImage(delta) {
    if (!items.length) return;
    currentIndex = (currentIndex + delta + items.length) % items.length;
    renderLightbox(items[currentIndex]);
  }

  if (lightbox) {
    lightbox.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        changeImage(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        changeImage(1);
      } else if (e.key === "Tab") {
        const focusable = Array.from(
          lightbox.querySelectorAll('button:not([style*="display: none"])')
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener("touchstart", (e) => {
      if (e.changedTouches && e.changedTouches.length) {
        touchStartX = e.changedTouches[0].clientX;
      }
    }, { passive: true });

    lightbox.addEventListener("touchend", (e) => {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 48) {
        changeImage(dx > 0 ? -1 : 1);
      }
    }, { passive: true });
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", (e) => { e.stopPropagation(); changeImage(-1); });
  if (lightboxNext) lightboxNext.addEventListener("click", (e) => { e.stopPropagation(); changeImage(1); });

  buildGallery();

  window.DearRaihanaGallery = { openLightbox, closeLightbox, changeImage };
})();
