/**
 * Node.js GenAI – Day 4
 * Project 2: RAG-Powered Chatbot with ChromaDB (Company Knowledge Assistant)
 * Interactive Presentation Engine & Chunking Sandbox
 * Total Slides: 25
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- Presentation State ---
  const totalSlides = 25;
  let currentSlide = 1;

  // DOM Elements
  const slides = document.querySelectorAll('.slide');
  const slideCounter = document.getElementById('slideCounter');
  const progressBar = document.getElementById('progressBar');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const slideSelect = document.getElementById('slideSelect');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const tocBtn = document.getElementById('tocBtn');
  const tocClose = document.getElementById('tocClose');
  const tocOverlay = document.getElementById('tocOverlay');
  const tocDrawer = document.getElementById('tocDrawer');
  const tocList = document.getElementById('tocList');
  const helpBtn = document.getElementById('helpBtn');
  const helpClose = document.getElementById('helpClose');
  const helpModal = document.getElementById('helpModal');
  const toastNotice = document.getElementById('toastNotice');

  // Exact 25 Slide Titles in Sequence
  const slideTitles = [
    "Today's Learning Objectives",
    "What Are We Building? – Company Knowledge Assistant",
    "What Is RAG?",
    "RAG Application Architecture",
    "What Is ChromaDB?",
    "ChromaDB Installation and Setup",
    "Connect Node.js with ChromaDB",
    "What Is Document Ingestion?",
    "What Is Document Chunking?",
    "Practical – Create a Chunking Function",
    "What Are Embeddings?",
    "Practical – Store Documents in ChromaDB",
    "Document Upload Using Express",
    "What Is Document Search?",
    "Practical – Search Documents in ChromaDB",
    "What Happens After Retrieval?",
    "Practical – Generate an Answer Using Groq",
    "What Is Chat History?",
    "Multiple Questions in One Conversation",
    "What Are Source References?",
    "Practical – Complete RAG Chat Service",
    "Create the Chat API Using Express",
    "React Frontend – Connecting the Chat API",
    "Error Handling in a RAG Application",
    "Complete Project Structure and Final Flow"
  ];

  // Initialize Dropdown & Table of Contents
  function initializeNavigation() {
    if (slideSelect) {
      slideSelect.innerHTML = '';
      slideTitles.forEach((title, index) => {
        const option = document.createElement('option');
        option.value = index + 1;
        option.textContent = `${index + 1}. ${title}`;
        slideSelect.appendChild(option);
      });
    }

    if (tocList) {
      tocList.innerHTML = '';
      slideTitles.forEach((title, index) => {
        const li = document.createElement('li');
        li.className = 'toc-item';
        if (index === 0) li.classList.add('active');
        li.dataset.slide = index + 1;

        const numSpan = document.createElement('span');
        numSpan.className = 'toc-num';
        numSpan.textContent = String(index + 1).padStart(2, '0');

        const titleSpan = document.createElement('span');
        titleSpan.textContent = title;

        li.appendChild(numSpan);
        li.appendChild(titleSpan);

        li.addEventListener('click', () => {
          goToSlide(index + 1);
          closeTOC();
        });

        tocList.appendChild(li);
      });
    }
  }

  // Slide Display Controller
  function updateSlideDisplay() {
    slides.forEach((slide, index) => {
      if (index + 1 === currentSlide) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    if (slideCounter) {
      slideCounter.textContent = `${currentSlide} / ${totalSlides}`;
    }

    if (progressBar) {
      const pct = (currentSlide / totalSlides) * 100;
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }

    if (slideSelect) {
      slideSelect.value = currentSlide;
    }

    if (prevBtn) {
      prevBtn.disabled = currentSlide === 1;
    }
    if (nextBtn) {
      nextBtn.disabled = currentSlide === totalSlides;
    }

    // Update TOC highlight
    if (tocList) {
      const tocItems = tocList.querySelectorAll('.toc-item');
      tocItems.forEach((item, index) => {
        if (index + 1 === currentSlide) {
          item.classList.add('active');
          item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          item.classList.remove('active');
        }
      });
    }

    // Scroll active slide body to top
    const activeSlide = document.getElementById(`slide-${currentSlide}`);
    if (activeSlide) {
      const slideBody = activeSlide.querySelector('.slide-body');
      if (slideBody) {
        slideBody.scrollTop = 0;
      }
    }
  }

  function goToSlide(n) {
    if (n >= 1 && n <= totalSlides) {
      currentSlide = n;
      updateSlideDisplay();
    }
  }

  function nextSlide() {
    if (currentSlide < totalSlides) {
      currentSlide++;
      updateSlideDisplay();
    }
  }

  function prevSlide() {
    if (currentSlide > 1) {
      currentSlide--;
      updateSlideDisplay();
    }
  }

  // Navigation Event Listeners
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);

  if (slideSelect) {
    slideSelect.addEventListener('change', (e) => {
      goToSlide(parseInt(e.target.value, 10));
    });
  }

  // Keyboard Navigation
  document.addEventListener('keydown', (e) => {
    // Ignore key shortcuts if focus is inside an input, textarea, or select
    if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      return;
    }

    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
        e.preventDefault();
        nextSlide();
        break;
      case ' ':
        e.preventDefault();
        if (e.shiftKey) {
          prevSlide();
        } else {
          nextSlide();
        }
        break;
      case 'ArrowLeft':
      case 'PageUp':
        e.preventDefault();
        prevSlide();
        break;
      case 'Home':
        e.preventDefault();
        goToSlide(1);
        break;
      case 'End':
        e.preventDefault();
        goToSlide(totalSlides);
        break;
      case 'f':
      case 'F':
        e.preventDefault();
        toggleFullscreen();
        break;
      case 't':
      case 'T':
        e.preventDefault();
        toggleTOC();
        break;
      case '?':
        e.preventDefault();
        toggleHelpModal();
        break;
      case 'Escape':
        closeTOC();
        closeHelpModal();
        break;
    }
  });

  // Fullscreen Controller
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }

  if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleFullscreen);

  // Table of Contents Drawer
  function openTOC() {
    if (tocDrawer) tocDrawer.classList.add('active');
    if (tocOverlay) tocOverlay.classList.add('active');
  }

  function closeTOC() {
    if (tocDrawer) tocDrawer.classList.remove('active');
    if (tocOverlay) tocOverlay.classList.remove('active');
  }

  function toggleTOC() {
    if (tocDrawer && tocDrawer.classList.contains('active')) {
      closeTOC();
    } else {
      openTOC();
    }
  }

  if (tocBtn) tocBtn.addEventListener('click', toggleTOC);
  if (tocClose) tocClose.addEventListener('click', closeTOC);
  if (tocOverlay) tocOverlay.addEventListener('click', closeTOC);

  // Help Modal
  function openHelpModal() {
    if (helpModal) helpModal.classList.add('active');
  }

  function closeHelpModal() {
    if (helpModal) helpModal.classList.remove('active');
  }

  function toggleHelpModal() {
    if (helpModal && helpModal.classList.contains('active')) {
      closeHelpModal();
    } else {
      openHelpModal();
    }
  }

  if (helpBtn) helpBtn.addEventListener('click', openHelpModal);
  if (helpClose) helpClose.addEventListener('click', closeHelpModal);
  if (helpModal) {
    helpModal.addEventListener('click', (e) => {
      if (e.target === helpModal) closeHelpModal();
    });
  }

  // Toast Notice Function
  let toastTimer = null;
  window.showToast = function (msg) {
    if (!toastNotice) return;
    toastNotice.textContent = msg;
    toastNotice.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotice.classList.remove('show');
    }, 2200);
  };

  // Global Copy Code Handler
  window.copyCode = function (button) {
    const codePanel = button.closest('.code-panel');
    if (!codePanel) return;
    const codeElem = codePanel.querySelector('code');
    if (!codeElem) return;

    const textToCopy = codeElem.innerText || codeElem.textContent;
    navigator.clipboard.writeText(textToCopy).then(() => {
      const originalHTML = button.innerHTML;
      button.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
        Copied!
      `;
      button.style.borderColor = '#10B981';
      button.style.color = '#10B981';

      window.showToast('Code copied to clipboard!');

      setTimeout(() => {
        button.innerHTML = originalHTML;
        button.style.borderColor = '';
        button.style.color = '';
      }, 2000);
    }).catch((err) => {
      console.error('Failed to copy code:', err);
      window.showToast('Copy failed, please select manually.');
    });
  };

  // =========================================================================
  // LIVE SANDBOX: Word Chunking Simulator (Slide 10)
  // =========================================================================
  const btnTestChunker = document.getElementById('btnTestChunker');
  const chunkTestInput = document.getElementById('chunkTestInput');
  const chunkTestOutput = document.getElementById('chunkTestOutput');

  function splitIntoChunksDemo(text, size = 5, overlap = 2) {
    const words = text.trim().split(/\s+/).filter(Boolean);
    const chunks = [];
    for (let i = 0; i < words.length; i += size - overlap) {
      const chunk = words.slice(i, i + size).join(' ');
      if (chunk.trim()) {
        chunks.push(chunk);
      }
      if (i + size >= words.length) break;
    }
    return chunks;
  }

  function runChunkerDemo() {
    if (!chunkTestInput || !chunkTestOutput) return;
    const raw = chunkTestInput.value;
    if (!raw.trim()) {
      chunkTestOutput.innerHTML = '<span style="color: #DC2626;">Please enter sample text to split.</span>';
      return;
    }

    const chunks = splitIntoChunksDemo(raw, 5, 2);
    chunkTestOutput.innerHTML = '';
    chunks.forEach((c, idx) => {
      const row = document.createElement('div');
      const strong = document.createElement('strong');
      strong.style.color = 'var(--primary-blue)';
      strong.textContent = `Chunk ${idx + 1}: `;
      const span = document.createElement('span');
      span.textContent = `"${c}"`;
      row.appendChild(strong);
      row.appendChild(span);
      chunkTestOutput.appendChild(row);
    });
  }

  if (btnTestChunker) {
    btnTestChunker.addEventListener('click', runChunkerDemo);
  }

  // Initialize Everything
  initializeNavigation();
  updateSlideDisplay();
  runChunkerDemo();
});
