document.addEventListener("DOMContentLoaded", () => {
  /* === 1. CATEGORY FILTERING === */
  const tabs = document.querySelectorAll(".tab-btn");
  const projects = document.querySelectorAll(".project-card");

  if (tabs.length && projects.length) {
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((btn) => btn.classList.remove("active"));
        tab.classList.add("active");

        const category = tab.dataset.category;

        projects.forEach((project) => {
          const matches = category === "all" || project.dataset.category === category;
          if (matches) {
            project.classList.remove("hidden");
            project.style.animation = "none";
            void project.offsetWidth; // restart animation cleanly
            project.style.animation = "fadeUp 0.45s ease forwards";
          } else {
            project.classList.add("hidden");
          }
        });
      });
    });
  }

  /* === 2. ACCESSIBLE LIGHTBOX (IMAGES & VIDEOS) === */
  const expandables = document.querySelectorAll(".expandable, .project-showcase img, .project-showcase video");

  expandables.forEach((el) => {
    el.style.cursor = "zoom-in";

    el.addEventListener("click", (e) => {
      e.preventDefault();

      const lightbox = document.createElement("div");
      lightbox.className = "lightbox";
      lightbox.setAttribute("role", "dialog");
      lightbox.setAttribute("aria-modal", "true");

      const closeBtn = document.createElement("button");
      closeBtn.className = "lightbox-close";
      closeBtn.innerHTML = "&times;";
      closeBtn.setAttribute("aria-label", "Close preview");

      const isVideo = el.tagName === "VIDEO" || el.dataset.type === "video";
      let fullContent;

      if (isVideo) {
        fullContent = document.createElement("video");
        fullContent.src = el.currentSrc || el.src;
        fullContent.controls = true;
        fullContent.autoplay = true;
      } else {
        fullContent = document.createElement("img");
        fullContent.src = el.currentSrc || el.src;
        fullContent.alt = el.alt || "Expanded project preview";
      }

      // Prevent clicking the video controls or image from closing the modal
      fullContent.addEventListener("click", (event) => event.stopPropagation());

      const closeLightbox = () => {
        if (document.body.contains(lightbox)) {
          document.body.removeChild(lightbox);
          document.body.style.overflow = "";
          document.removeEventListener("keydown", handleKeyDown);
        }
      };

      const handleKeyDown = (event) => {
        if (event.key === "Escape") closeLightbox();
      };

      closeBtn.addEventListener("click", closeLightbox);
      lightbox.addEventListener("click", closeLightbox);
      document.addEventListener("keydown", handleKeyDown);

      lightbox.appendChild(closeBtn);
      lightbox.appendChild(fullContent);
      document.body.appendChild(lightbox);
      document.body.style.overflow = "hidden";
    });
  });

  /* === 3. ACTIVE NAV LINK ON SCROLL (FOR index.html) === */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll('.navbar a[href^="#"], .navbar a[href^="index.html#"]');

  if (sections.length && navLinks.length) {
    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY + 180;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach((link) => {
            link.classList
