/**
 * Intermediate AI/LLM – Day 3
 * Embeddings, Vector Databases & Complete RAG Implementation
 * Interactive Presentation Engine & Simulation Sandboxes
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

  // Exact 30 Slide Titles
  const slideTitles = [
    "Introduction to Embeddings",
    "What is an Embedding?",
    "Text → Vector",
    "Semantic Similarity",
    "Embedding Dimensions",
    "Dense Vectors",
    "Embedding Models",
    "Practical: Provider Embeddings API",
    "Practical: Local Embeddings Using @xenova/transformers",
    "What is Cosine Similarity?",
    "Cosine Similarity Formula",
    "Practical: Implement Cosine Similarity in JavaScript",
    "What is a Vector Database?",
    "Why Do We Need Vector Databases?",
    "Vector Database Operations",
    "Overview of Vector Database Technologies",
    "MongoDB Atlas Vector Search",
    "MongoDB Atlas Vector Search Index",
    "Practical: Connect Node.js to MongoDB Atlas",
    "Practical: Store Embeddings Using Upsert",
    "Practical: Query Similar Vectors",
    "Retrieval: Top-K and Similarity Threshold",
    "Metadata Filtering",
    "Complete RAG Architecture",
    "What is a Retriever?",
    "Context Construction",
    "Prompt + Context",
    "Including Sources in AI Responses",
    "Practical: Complete RAG Question Answering Flow",
    "Mini Project: Build a Document-Based RAG Assistant"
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
      progressBar.style.width = `${pct}%`;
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
    // Ignore key shortcuts if focus is inside an input or textarea
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      return;
    }

    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
        e.preventDefault();
        nextSlide();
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
      document.documentElement.requestFullscreen().catch(err => {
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
  window.showToast = function(msg) {
    if (!toastNotice) return;
    toastNotice.textContent = msg;
    toastNotice.classList.add('show');
    setTimeout(() => {
      toastNotice.classList.remove('show');
    }, 2200);
  };

  // Global Copy Code Handler
  window.copyCode = function(button) {
    const codePanel = button.closest('.code-panel');
    if (!codePanel) return;
    const codeElem = codePanel.querySelector('code');
    if (!codeElem) return;

    const textToCopy = codeElem.innerText;
    navigator.clipboard.writeText(textToCopy).then(() => {
      const originalText = button.innerHTML;
      button.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
        Copied!
      `;
      button.style.borderColor = '#10B981';
      button.style.color = '#10B981';

      window.showToast('Code copied to clipboard!');

      setTimeout(() => {
        button.innerHTML = originalText;
        button.style.borderColor = '';
        button.style.color = '';
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy: ', err);
    });
  };

  // =========================================================================
  // SIMULATOR 1: COSINE SIMILARITY CALCULATOR (Slide 12)
  // =========================================================================
  const simVectorA = document.getElementById('simVectorA');
  const simVectorB = document.getElementById('simVectorB');
  const simVectorOutput = document.getElementById('simVectorOutput');

  window.setVectorPreset = function(arrA, arrB) {
    if (simVectorA) simVectorA.value = arrA.join(', ');
    if (simVectorB) simVectorB.value = arrB.join(', ');
    calculateVectorSimilarity();
  };

  function calculateVectorSimilarity() {
    if (!simVectorA || !simVectorB || !simVectorOutput) return;

    try {
      const a = simVectorA.value.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
      const b = simVectorB.value.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));

      if (a.length === 0 || b.length === 0) {
        simVectorOutput.innerHTML = '<span style="color: #DC2626;">Please enter numbers for both vectors.</span>';
        return;
      }

      if (a.length !== b.length) {
        simVectorOutput.innerHTML = `<span style="color: #DC2626;">Dimensions mismatch! Vector A has ${a.length} values, Vector B has ${b.length} values.</span>`;
        return;
      }

      let dotProduct = 0;
      let magA = 0;
      let magB = 0;

      for (let i = 0; i < a.length; i++) {
        dotProduct += a[i] * b[i];
        magA += a[i] ** 2;
        magB += b[i] ** 2;
      }

      const denominator = Math.sqrt(magA) * Math.sqrt(magB);
      let score = denominator === 0 ? 0 : dotProduct / denominator;
      score = Math.max(-1, Math.min(1, score)); // clamp

      let badgeColor = '#059669';
      let meaning = 'High similarity (Very close direction)';
      if (score < 0.3 && score > -0.3) {
        badgeColor = '#D97706';
        meaning = 'Orthogonal / Unrelated (Near 90° angle)';
      } else if (score <= -0.3) {
        badgeColor = '#DC2626';
        meaning = 'Opposing direction';
      }

      simVectorOutput.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <strong style="color: ${badgeColor}; font-size: 0.85rem;">Cosine Similarity: ${score.toFixed(4)}</strong>
          <span class="badge" style="background: var(--light-blue-bg); color: var(--primary-blue);">${a.length} Dimensions</span>
        </div>
        <div style="font-size: 0.70rem; color: #475569; margin-top: 3px;">
          Dot Product: ${dotProduct.toFixed(4)} | ||A||: ${Math.sqrt(magA).toFixed(4)} | ||B||: ${Math.sqrt(magB).toFixed(4)}
        </div>
        <div style="font-size: 0.70rem; font-weight: 600; color: ${badgeColor}; margin-top: 2px;">
          Interpretation: ${meaning}
        </div>
      `;
    } catch (err) {
      simVectorOutput.innerHTML = `<span style="color: #DC2626;">Error: ${err.message}</span>`;
    }
  }

  if (simVectorA) simVectorA.addEventListener('input', calculateVectorSimilarity);
  if (simVectorB) simVectorB.addEventListener('input', calculateVectorSimilarity);

  // =========================================================================
  // SIMULATOR 2: TOP-K & THRESHOLD RETRIEVAL (Slide 22)
  // =========================================================================
  const simSliderThreshold = document.getElementById('simSliderThreshold');
  const lblThresholdVal = document.getElementById('lblThresholdVal');
  const simRetrievedList = document.getElementById('simRetrievedList');

  const mockCandidateChunks = [
    { chunkId: "chk_042", text: "Employees receive 20 annual leave days each calendar year.", score: 0.94, doc: "hr-policy.pdf" },
    { chunkId: "chk_043", text: "Leave requests must be submitted 2 weeks in advance to HR portal.", score: 0.82, doc: "hr-policy.pdf" },
    { chunkId: "chk_018", text: "Unused sick leave accrues monthly up to 15 business days total.", score: 0.73, doc: "benefits.pdf" },
    { chunkId: "chk_105", text: "Company holiday calendar observes 11 national federal public days.", score: 0.58, doc: "company-holidays.pdf" },
    { chunkId: "chk_089", text: "Office parking passes must be renewed annually at security desk.", score: 0.35, doc: "facilities.pdf" }
  ];

  function updateThresholdSimulation() {
    if (!simSliderThreshold || !lblThresholdVal || !simRetrievedList) return;
    const threshold = parseFloat(simSliderThreshold.value);
    lblThresholdVal.textContent = threshold.toFixed(2);

    simRetrievedList.innerHTML = '';
    let acceptedCount = 0;

    mockCandidateChunks.forEach((chunk, i) => {
      const isAccepted = chunk.score >= threshold;
      if (isAccepted) acceptedCount++;

      const div = document.createElement('div');
      div.style.padding = '5px 8px';
      div.style.borderRadius = '6px';
      div.style.border = '1px solid ' + (isAccepted ? '#A7F3D0' : '#E2E8F0');
      div.style.background = isAccepted ? '#ECFDF5' : '#F8FAFC';
      div.style.opacity = isAccepted ? '1' : '0.45';
      div.style.fontSize = '0.70rem';
      div.style.display = 'flex';
      div.style.justifyContent = 'space-between';
      div.style.alignItems = 'center';

      div.innerHTML = `
        <div style="flex: 1; padding-right: 8px;">
          <strong style="color: ${isAccepted ? '#065F46' : '#64748B'};">${chunk.chunkId} (${chunk.doc}):</strong>
          <span style="color: ${isAccepted ? '#1E293B' : '#94A3B8'}; text-decoration: ${isAccepted ? 'none' : 'line-through'};">
            ${chunk.text}
          </span>
        </div>
        <span class="badge" style="background: ${isAccepted ? '#059669' : '#94A3B8'}; color: #FFF; font-family: var(--font-mono); font-size: 0.65rem;">
          Score: ${chunk.score.toFixed(2)} ${isAccepted ? '✓' : '✗'}
        </span>
      `;
      simRetrievedList.appendChild(div);
    });
  }

  if (simSliderThreshold) {
    simSliderThreshold.addEventListener('input', updateThresholdSimulation);
  }

  // =========================================================================
  // SIMULATOR 3: COMPLETE RAG QA PIPELINE (Slide 29)
  // =========================================================================
  const simRagQuestion = document.getElementById('simRagQuestion');
  const btnRunRag = document.getElementById('btnRunRag');
  const simRagOutput = document.getElementById('simRagOutput');

  window.setRagSample = function(q) {
    if (simRagQuestion) {
      simRagQuestion.value = q;
      runRagSimulation();
    }
  };

  const ragScenarios = {
    leave: {
      match: /leave|vacation|days|off/i,
      topChunk: "Employees receive 20 annual leave days each calendar year. Applications are made via HR portal.",
      score: 0.94,
      file: "hr-policy.pdf",
      page: 5,
      answer: "Employees receive 20 annual leave days each calendar year. You can apply for leave directly through the company HR portal."
    },
    password: {
      match: /password|reset|login|credentials/i,
      topChunk: "Users can change their account credentials and security keys from the security settings page.",
      score: 0.91,
      file: "it-security.pdf",
      page: 12,
      answer: "You can reset your account password and update credentials by navigating to the Security Settings page in your account dashboard."
    }
  };

  function runRagSimulation() {
    if (!simRagQuestion || !simRagOutput) return;
    const query = simRagQuestion.value.trim();
    if (!query) {
      simRagOutput.innerHTML = '<span style="color: #DC2626;">Please enter a question.</span>';
      return;
    }

    simRagOutput.innerHTML = `
      <div style="color: var(--primary-blue);">
        1. Generating 384-dim query vector locally with <code>@xenova/transformers</code>...
      </div>
    `;

    setTimeout(() => {
      let scenario = null;
      if (ragScenarios.leave.match.test(query)) {
        scenario = ragScenarios.leave;
      } else if (ragScenarios.password.match.test(query)) {
        scenario = ragScenarios.password;
      }

      if (!scenario) {
        simRagOutput.innerHTML = `
          <div style="font-size: 0.70rem; color: #D97706; margin-bottom: 4px;">
            Atlas Vector Search returned top score: <strong>0.38</strong> (Below 0.65 threshold).
          </div>
          <div style="background: #FFFBEB; border: 1px solid #FDE68A; padding: 6px 10px; border-radius: 6px; color: #92400E; font-size: 0.72rem;">
            <strong>AI Response:</strong> "I could not find relevant information in the provided company documents."<br>
            <span style="font-size: 0.68rem; color: #78350F;">Sources: [] (Zero hallucinations!)</span>
          </div>
        `;
        return;
      }

      simRagOutput.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #E2E8F0; padding-bottom: 4px; margin-bottom: 4px;">
          <span style="font-size: 0.70rem; color: #059669; font-weight: 700;">
            ✓ Atlas Vector Match (${(scenario.score * 100).toFixed(0)}% Similarity) &bull; Groq Llama-3-70b
          </span>
          <span class="badge badge-concept" style="font-size: 0.65rem;">Score: ${scenario.score}</span>
        </div>
        <div style="font-size: 0.73rem; color: #1E293B; line-height: 1.4;">
          <strong>Answer:</strong> ${scenario.answer}
        </div>
        <div style="margin-top: 4px; font-size: 0.68rem; color: #0284C7; background: #F0F9FF; padding: 3px 6px; border-radius: 4px; border: 1px solid #BAE6FD; display: inline-block;">
          📎 <strong>Verified Sources:</strong> ${scenario.file} (Page ${scenario.page})
        </div>
      `;
    }, 300);
  }

  if (btnRunRag) btnRunRag.addEventListener('click', runRagSimulation);

  // Initialize navigation & default simulator states
  initializeNavigation();
  updateSlideDisplay();
  calculateVectorSimilarity();
  updateThresholdSimulation();
});
