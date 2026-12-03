/**
 * Advanced AI/LLM – Day 1
 * Advanced RAG & Agentic RAG (Company Knowledge Assistant Upgrade)
 * Interactive Presentation Engine & Classroom Sandboxes
 * Total Slides: 30
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- Presentation State ---
  const totalSlides = 30;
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

  // Exact 30 Slide Titles in Sequence
  const slideTitles = [
    "Learning Objectives",
    "What Is Advanced RAG?",
    "Traditional RAG vs Advanced RAG",
    "Metadata Filtering",
    "Query Rewriting",
    "Multi-Query Retrieval",
    "Combining Multi-Query Results",
    "Hybrid Search",
    "Practical: Simple Hybrid Search",
    "Reranking",
    "Practical: Simple Reranking",
    "Context Compression",
    "Practical: Context Compression Using an LLM",
    "Conversational RAG",
    "Practical: Conversational Query Rewriting",
    "Retrieval Failures",
    "Handling Retrieval Failures",
    "What Is Agentic RAG?",
    "Traditional RAG vs Agentic RAG",
    "Agent Decision Process",
    "Practical: Create an Agent Router",
    "Practical: AI-Based Agent Decision",
    "Practical: Create a Calculator Tool",
    "Practical: Execute the Agent's Decision",
    "Complete Agentic RAG Architecture",
    "Advanced RAG vs Agentic RAG",
    "Practical Project: Advanced Company Knowledge Assistant",
    "Project Folder Structure",
    "How Everything Works Together",
    "Recap and Discussion"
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
  // LIVE SANDBOX 1: Simple Keyword-Overlap Reranker (Slide 11)
  // =========================================================================
  const btnTestRerank = document.getElementById('btnTestRerank');
  const rerankInput = document.getElementById('rerankInput');
  const rerankOutput = document.getElementById('rerankOutput');

  const sampleCompanyDocs = [
    { source: "holiday-calendar.txt", content: "Public company holiday calendar for 2026." },
    { source: "leave-policy.txt", content: "Annual leave policy gives full-time staff 20 days off." },
    { source: "payroll.txt", content: "Employee salary policy and direct deposit schedule." },
    { source: "sick-leave.txt", content: "Sick leave policy provides 10 paid medical days." }
  ];

  function runRerankDemo() {
    if (!rerankInput || !rerankOutput) return;
    const query = rerankInput.value.trim();
    if (!query) {
      rerankOutput.innerHTML = '<span style="color:#DC2626;">Enter a search query first.</span>';
      return;
    }

    const keywords = query.toLowerCase().split(/\s+/).filter(Boolean);
    const ranked = sampleCompanyDocs
      .map(doc => {
        const lower = doc.content.toLowerCase();
        const score = keywords.filter(w => lower.includes(w)).length;
        return { ...doc, score };
      })
      .sort((a, b) => b.score - a.score);

    rerankOutput.innerHTML = '';
    ranked.forEach((doc, idx) => {
      const row = document.createElement('div');
      row.innerHTML = `<strong style="color:var(--primary-blue);">#${idx + 1} [score: ${doc.score}]</strong> ${doc.source}: "${doc.content}"`;
      rerankOutput.appendChild(row);
    });
  }

  if (btnTestRerank) {
    btnTestRerank.addEventListener('click', runRerankDemo);
  }

  // =========================================================================
  // LIVE SANDBOX 2: Rule-Based Agent Router (Slide 21)
  // =========================================================================
  const btnTestRouter = document.getElementById('btnTestRouter');
  const routerInput = document.getElementById('routerInput');
  const routerOutput = document.getElementById('routerOutput');

  function chooseActionDemo(question) {
    const text = question.toLowerCase();
    if (text.includes('company') || text.includes('policy') || text.includes('leave')) {
      return 'search_documents';
    }
    if (text.includes('calculate') || text.includes('multiply')) {
      return 'calculator';
    }
    return 'direct_answer';
  }

  function runRouterDemo() {
    if (!routerInput || !routerOutput) return;
    const q = routerInput.value.trim();
    if (!q) {
      routerOutput.innerHTML = '<span style="color:#DC2626;">Enter a question to test routing.</span>';
      return;
    }
    const action = chooseActionDemo(q);
    routerOutput.innerHTML = `Selected Action: <strong style="color:var(--primary-blue);">${action}</strong>`;
  }

  if (btnTestRouter) {
    btnTestRouter.addEventListener('click', runRouterDemo);
  }

  // Initialize Everything
  initializeNavigation();
  updateSlideDisplay();
  runRerankDemo();
  runRouterDemo();
});
