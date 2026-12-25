/*! ----------------------------------------------------------------
   Dear Raihana Mam — Gallery
   Responsive gallery + accessible lightbox:
   - Esc, arrow keys, focus trap
   - Caption + date/context
   - onerror -> SVG monogram fallback so missing images never break layout
   ------------------------------------------------------------------ */
(function () {
  const DATA = window.DATA || {};
  const items = (DATA.gallery && DATA.gallery.items) || [];
  const grid = document.querySelector(".gallery");
  const monogramSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="250" viewBox="0 0 200 250" aria-hidden="true" focusable="false">' +
    '<rect width="200" height="250" fill="rgba(184,142,26,0.10)" stroke="rgba(184,142,26,0.35)" stroke-width="2" rx="12"/>' +
    '<text x="100" y="130" font-family="Georgia, serif" font-size="34" fill="rgba(184,142,26,0.45)" text-anchor="middle" letter-spacing="12">Z</text>' +
    '<text x="100" y="172" font-family="Georgia, serif" font-size="16" fill="rgba(184,142,26,0.35)" text-anchor="middle">অর্থহীন ছবি</text>' +
    "</svg>";

  // ---- Build gallery ----
  function buildGallery() {
    if (!grid || !items.length) return;
    grid.innerHTML = items
      .map(
        (item) => `
      <figure data-id="${escapeHtml(item.id)}" role="group" aria-label="${escapeHtml(
          item.altBn || item.altEn || ""
        )}">
        <img
          src="${escapeHtml(item.src)}"
          alt="${escapeHtml(item.altBn || item.altEn || "")}"
          width="320"
          height="400"
          loading="lazy"
          decoding="async"
          class="${item.orientation || ""}"
          onerror="this.onerror=null;this.src='data:image/svg+xml;utf8,${encodeURIComponent(monogramSvg)}';this.alt='${escapeHtml(
          item.altBn || item.altEn || ""
        )} (illustration)';"
        />
        <figcaption>
          <span class="title">${escapeHtml(item.captionBn || item.captionEn || "")}</span>
          <span class="date">${escapeHtml(item.captionEn || item.captionBn || "")}</span>
        </figcaption>
        <button class="lightbox-trigger" type="button" aria-label="বিস্তারিত দেখুন — View ${escapeHtml(
          item.captionEn || item.captionBn || ""
        )}">
          <span class="sr-only">বিস্তারিত দেখুন</span>
          <span class="visually-hidden" aria-hidden="true">&#8594;</span>
        </button>
      </figure>
    `
      )
      .join("");

    grid.querySelectorAll(".lightbox-trigger").forEach((btn, i) => {
      btn.addEventListener("click", () => openLightbox(i));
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

  function trapFocus(element) {
    const focusable = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    element.addEventListener("keydown", function handleTab(e) {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === first || document.activeElement === element) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function openLightbox(index) {
    if (!lightbox || !items.length) return;
    currentIndex = index % items.length;
    const item = items[currentIndex];
    renderLightbox(item);

    previouslyFocused = document.activeElement;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    // focus trap + initial focus
    trapFocus(lightbox);
    lightboxClose.focus();

    window.addEventListener("keydown", onKeydown);
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    window.removeEventListener("keydown", onKeydown);
    if (previouslyFocused) previouslyFocused.focus();
    previouslyFocused = null;
  }

  function renderLightbox(item) {
    if (!item) return;
    const alt = item.altBn || item.altEn || "";
    const caption = item.captionBn || item.captionEn || "";
    const meta = item.captionEn || item.captionBn || "";
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = alt;
      lightboxImg.onerror = function () {
        this.onerror = null;
        this.src = "data:image/svg+xml;utf8," + encodeURIComponent(monogramSvg);
        this.alt = alt + " (illustration)";
      };
    }
    if (lightboxCaption) lightboxCaption.textContent = caption;
    if (lightboxMeta) lightboxMeta.textContent = meta;
    if (lightboxPrev) lightboxPrev.style.display = items.length > 1 ? "flex" : "none";
    if (lightboxNext) lightboxNext.style.display = items.length > 1 ? "flex" : "none";
  }

  function changeImage(delta) {
    currentIndex = (currentIndex + delta + items.length) % items.length;
    renderLightbox(items[currentIndex]);
  }

  function onKeydown(e) {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeLightbox();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      changeImage(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      changeImage(1);
    }
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", (e) => { e.stopPropagation(); changeImage(-1); });
  if (lightboxNext) lightboxNext.addEventListener("click", (e) => { e.stopPropagation(); changeImage(1); });

  // Close on backdrop click
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  buildGallery();

  // Expose
  window.DearRaihanaGallery = { openLightbox, closeLightbox, changeImage };
})();

function escapeHtml(str) {
  if (str == null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function srOnly() {
  // placeholder kept for markup consistency
}
