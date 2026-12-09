/**
 * Advanced AI/LLM – Day 4
 * Multi-Agent Systems, Guardrails & Evaluation (AI Company Assistant)
 * Interactive Presentation Engine & Classroom Sandboxes
 * Total Slides: 36
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- Presentation State ---
  const totalSlides = 36;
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

  // Exact 36 Slide Titles in Sequence
  const slideTitles = [
    "Learning Objectives",
    "What Is a Multi-Agent System?",
    "Why Do We Need Multiple Agents?",
    "Types of Agents in Our Project",
    "Supervisor Architecture",
    "Practical: Create a Simple Supervisor",
    "What Is an Agent Handoff?",
    "Practical: Agent Handoff",
    "What Is Shared State?",
    "Sequential vs Parallel Agents",
    "What Are Agents-as-Tools?",
    "What Are Guardrails?",
    "Types of Guardrails",
    "Input Validation with Zod",
    "Output Validation",
    "Tool Validation with Zod",
    "What Is Prompt Injection?",
    "Basic Prompt Injection Protection",
    "Sensitive Information Protection",
    "Human Approval",
    "What Is AI Evaluation?",
    "Important Evaluation Metrics",
    "Correctness vs Relevance vs Faithfulness",
    "Retrieval Quality and Hallucination",
    "Tool Success, Latency and Token Usage",
    "What Is Promptfoo?",
    "Practical: Create a Simple Promptfoo Evaluation",
    "Other Evaluation Platforms",
    "Project Overview",
    "Project Architecture",
    "Project Folder Structure",
    "Install Dependencies",
    "Practical: Define Graph State",
    "Practical: Create Specialist Agents",
    "Practical: Create the Supervisor and Routing",
    "Execute, Evaluate and Recap"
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
  // LIVE SANDBOX 1: Zod Tool Argument Validation Simulator (Slide 16)
  // =========================================================================
  const toolA = document.getElementById('toolA');
  const toolB = document.getElementById('toolB');
  const toolOp = document.getElementById('toolOp');
  const btnTestTool = document.getElementById('btnTestTool');
  const toolOutput = document.getElementById('toolOutput');

  function runToolValidatorDemo() {
    if (!toolA || !toolB || !toolOp || !toolOutput) return;
    const a = Number(toolA.value);
    const b = Number(toolB.value);
    const op = toolOp.value;

    if (isNaN(a) || isNaN(b) || !['add', 'subtract'].includes(op)) {
      toolOutput.innerHTML = `<span style="color:#DC2626; font-weight:700;">Error: Invalid tool arguments rejected by Zod schema!</span>`;
      return;
    }

    const ans = op === 'add' ? a + b : a - b;
    toolOutput.innerHTML = `<span style="color:#059669; font-weight:700;">Valid Args &rarr; Executed: ${ans}</span>`;
  }

  if (btnTestTool) {
    btnTestTool.addEventListener('click', runToolValidatorDemo);
  }
  if (toolOp) {
    toolOp.addEventListener('change', runToolValidatorDemo);
  }

  // =========================================================================
  // LIVE SANDBOX 2: Multi-Agent Supervisor Graph Simulator (Slide 36)
  // =========================================================================
  const multiAgentInput = document.getElementById('multiAgentInput');
  const btnRunMultiAgent = document.getElementById('btnRunMultiAgent');
  const multiAgentOutput = document.getElementById('multiAgentOutput');

  function runMultiAgentDemo() {
    if (!multiAgentInput || !multiAgentOutput) return;
    const t0 = performance.now();
    const q = multiAgentInput.value.trim();

    if (!q || q.length < 3) {
      multiAgentOutput.innerHTML = `<span style="color:#DC2626;">Guardrail Blocked: Question must be at least 3 characters.</span>`;
      return;
    }

    const lower = q.toLowerCase();
    let selectedAgent = 'research';
    let answer = `Research Agent received: ${q}`;

    if (lower.includes('policy')) {
      selectedAgent = 'rag';
      answer = `RAG Agent searched company documents for: ${q}`;
    } else if (lower.includes('calculate')) {
      selectedAgent = 'tool';
      answer = 'Tool Agent selected for calculation.';
    }

    const elapsed = Math.max(1, Math.round(performance.now() - t0));
    multiAgentOutput.innerHTML = `
      <div><strong style="color:var(--primary-blue);">Selected Agent:</strong> ${selectedAgent} &bull; <strong style="color:#059669;">Status:</strong> completed (${elapsed} ms)</div>
      <div><strong>Answer:</strong> ${answer}</div>
    `;
  }

  if (btnRunMultiAgent) {
    btnRunMultiAgent.addEventListener('click', runMultiAgentDemo);
  }

  // Initialize Everything
  initializeNavigation();
  updateSlideDisplay();
  runToolValidatorDemo();
  runMultiAgentDemo();
});
