/**
 * JavaScript – Day 4
 * Practical Revision: Questions & Answers (20 Slides)
 * Presentation Controller & Navigation Engine
 */

document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // 1. Slide Navigation Engine
  // =========================================================================
  const slides = Array.from(document.querySelectorAll(".slide"));
  const totalSlides = slides.length;
  let currentSlide = 1;

  const slideIndicator = document.getElementById("slide-indicator");
  const progressBar = document.getElementById("progress-bar");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const slideSelect = document.getElementById("slide-select");

  // 20 Slide Titles for Table of Contents and Dropdown
  const slideTitles = [
    "Introduction & Overview",
    "Q1: Find the Largest Number",
    "Q2: Find Even Numbers",
    "Q3: Calculate the Total",
    "Q4: Convert Names to Uppercase",
    "Q5: Find a Specific Student",
    "Q6: Remove Duplicate Numbers",
    "Q7: Access Object Properties",
    "Q8: Update Object Properties",
    "Q9: Get Object Keys and Values",
    "Q10: Access Nested Objects",
    "Q11: Update an Object Using Spread",
    "Q12: Print Numbers from 1 to 10",
    "Q13: Calculate the Sum of an Array",
    "Q14: Count Even and Odd Numbers",
    "Q15: Print Object Properties",
    "Q16: Find the Highest Marks",
    "Q17: Filter Active Users",
    "Q18: Calculate Total Marks",
    "Q19 & Q20: Mini Challenges & Revision"
  ];

  // Populate Slide Dropdown Select
  if (slideSelect) {
    slideSelect.innerHTML = "";
    slideTitles.forEach((title, idx) => {
      const option = document.createElement("option");
      option.value = idx + 1;
      option.textContent = `${idx + 1}. ${title}`;
      slideSelect.appendChild(option);
    });

    slideSelect.addEventListener("change", (e) => {
      const targetSlide = parseInt(e.target.value, 10);
      if (!isNaN(targetSlide)) {
        goToSlide(targetSlide);
      }
    });
  }

  // Populate Table of Contents Drawer
  const tocList = document.getElementById("toc-list");
  if (tocList) {
    tocList.innerHTML = "";
    slideTitles.forEach((title, idx) => {
      const li = document.createElement("li");
      li.className = `toc-item ${idx === 0 ? "active" : ""}`;
      li.dataset.slide = idx + 1;

      const num = document.createElement("span");
      num.className = "toc-num";
      num.textContent = `${idx + 1 < 10 ? "0" : ""}${idx + 1}`;

      const text = document.createElement("span");
      text.className = "toc-title-text";
      text.textContent = title;

      li.appendChild(num);
      li.appendChild(text);

      li.addEventListener("click", () => {
        goToSlide(idx + 1);
        closeToc();
      });

      tocList.appendChild(li);
    });
  }

  function updateTocActive(index) {
    if (!tocList) return;
    const items = tocList.querySelectorAll(".toc-item");
    items.forEach((item, idx) => {
      if (idx + 1 === index) {
        item.classList.add("active");
        item.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        item.classList.remove("active");
      }
    });
  }

  function goToSlide(index) {
    if (index < 1 || index > totalSlides) return;

    // Deactivate old slide
    slides.forEach((slide) => slide.classList.remove("active"));

    // Activate new slide
    const targetSlide = document.getElementById(`slide-${index}`);
    if (targetSlide) {
      targetSlide.classList.add("active");
      currentSlide = index;

      // Scroll viewport back to top
      const viewport = document.getElementById("slide-viewport");
      if (viewport) viewport.scrollTop = 0;
    }

    // Update Counter & Progress Bar
    if (slideIndicator) {
      slideIndicator.textContent = `${currentSlide} / ${totalSlides}`;
    }

    if (progressBar) {
      const percent = (currentSlide / totalSlides) * 100;
      progressBar.style.width = `${percent.toFixed(2)}%`;
    }

    // Update Dropdown
    if (slideSelect) {
      slideSelect.value = currentSlide;
    }

    // Update Button Disabled State
    if (btnPrev) btnPrev.disabled = currentSlide === 1;
    if (btnNext) btnNext.disabled = currentSlide === totalSlides;

    // Update TOC highlight
    updateTocActive(currentSlide);
  }

  // Previous / Next Buttons
  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      if (currentSlide > 1) goToSlide(currentSlide - 1);
    });
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => {
      if (currentSlide < totalSlides) goToSlide(currentSlide + 1);
    });
  }

  // =========================================================================
  // 2. Keyboard Navigation
  // =========================================================================
  document.addEventListener("keydown", (e) => {
    // If user is focused on an input or textarea, ignore slide keys
    const activeEl = document.activeElement;
    if (activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA" || activeEl.isContentEditable)) {
      return;
    }

    switch (e.key) {
      case "ArrowRight":
      case "PageDown":
        if (currentSlide < totalSlides) {
          e.preventDefault();
          goToSlide(currentSlide + 1);
        }
        break;

      case " ":
        // Spacebar advances slide unless Shift is held
        e.preventDefault();
        if (e.shiftKey) {
          if (currentSlide > 1) goToSlide(currentSlide - 1);
        } else {
          if (currentSlide < totalSlides) goToSlide(currentSlide + 1);
        }
        break;

      case "ArrowLeft":
      case "PageUp":
        if (currentSlide > 1) {
          e.preventDefault();
          goToSlide(currentSlide - 1);
        }
        break;

      case "Home":
        e.preventDefault();
        goToSlide(1);
        break;

      case "End":
        e.preventDefault();
        goToSlide(totalSlides);
        break;

      case "t":
      case "T":
        e.preventDefault();
        toggleToc();
        break;

      case "f":
      case "F":
        e.preventDefault();
        toggleFullscreen();
        break;

      case "?":
        e.preventDefault();
        toggleHelpModal();
        break;

      case "Escape":
        closeToc();
        closeHelpModal();
        break;
    }
  });

  // =========================================================================
  // 3. Table of Contents & Overlays
  // =========================================================================
  const tocDrawer = document.getElementById("toc-drawer");
  const tocOverlay = document.getElementById("toc-overlay");
  const btnToc = document.getElementById("btn-toc");
  const tocClose = document.getElementById("toc-close");

  function openToc() {
    if (tocDrawer) tocDrawer.classList.add("active");
    if (tocOverlay) tocOverlay.classList.add("active");
  }

  function closeToc() {
    if (tocDrawer) tocDrawer.classList.remove("active");
    if (tocOverlay) tocOverlay.classList.remove("active");
  }

  function toggleToc() {
    if (tocDrawer && tocDrawer.classList.contains("active")) {
      closeToc();
    } else {
      openToc();
    }
  }

  if (btnToc) btnToc.addEventListener("click", toggleToc);
  if (tocClose) tocClose.addEventListener("click", closeToc);
  if (tocOverlay) tocOverlay.addEventListener("click", closeToc);

  // Help & Shortcuts Modal
  const modalShortcuts = document.getElementById("modal-shortcuts");
  const btnShortcuts = document.getElementById("btn-shortcuts");
  const modalClose = document.getElementById("modal-close");

  function openHelpModal() {
    if (modalShortcuts) modalShortcuts.classList.add("active");
  }

  function closeHelpModal() {
    if (modalShortcuts) modalShortcuts.classList.remove("active");
  }

  function toggleHelpModal() {
    if (modalShortcuts && modalShortcuts.classList.contains("active")) {
      closeHelpModal();
    } else {
      openHelpModal();
    }
  }

  if (btnShortcuts) btnShortcuts.addEventListener("click", toggleHelpModal);
  if (modalClose) modalClose.addEventListener("click", closeHelpModal);
  if (modalShortcuts) {
    modalShortcuts.addEventListener("click", (e) => {
      if (e.target === modalShortcuts) closeHelpModal();
    });
  }

  // Fullscreen Toggle
  const btnFullscreen = document.getElementById("btn-fullscreen");
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn(`Fullscreen request failed: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }

  if (btnFullscreen) {
    btnFullscreen.addEventListener("click", toggleFullscreen);
  }

  // =========================================================================
  // 4. Code Block Copy Utility with Toast
  // =========================================================================
  const copyToast = document.getElementById("copy-toast");
  let toastTimer = null;

  function showToast(message) {
    if (!copyToast) return;
    copyToast.textContent = message;
    copyToast.classList.add("active");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      copyToast.classList.remove("active");
    }, 2000);
  }

  document.querySelectorAll(".btn-copy").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        const textToCopy = targetEl.textContent;
        navigator.clipboard.writeText(textToCopy).then(() => {
          const originalText = btn.innerHTML;
          btn.innerHTML = "&check; Copied!";
          btn.style.borderColor = "var(--accent-green)";
          btn.style.color = "var(--accent-green)";
          showToast("Code copied to clipboard!");

          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.borderColor = "";
            btn.style.color = "";
          }, 1800);
        }).catch((err) => {
          console.error("Failed to copy code:", err);
          showToast("Copy failed, please select manually.");
        });
      }
    });
  });

  // Initialize to Slide 1
  goToSlide(1);
});
