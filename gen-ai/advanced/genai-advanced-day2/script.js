/**
 * Advanced AI/LLM – Day 2
 * MCP Fundamentals & Practical Development (Company MCP Server)
 * Interactive Presentation Engine & MCP Inspector Simulator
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
    "Learning Objectives",
    "What Is MCP?",
    "Why Do We Need MCP?",
    "MCP Architecture",
    "What Is an MCP Server?",
    "MCP Tools",
    "MCP Resources",
    "MCP Prompts",
    "Tools vs Resources vs Prompts",
    "MCP Communication and Transport",
    "MCP vs APIs",
    "MCP vs Function Calling",
    "MCP vs RAG",
    "Project Introduction",
    "MCP SDK Installation",
    "Create the MCP Project",
    "Create Sample Company Data",
    "Create the MCP Server",
    "Tool 1: search_policy()",
    "Tool 2: get_employee()",
    "Tool 3: get_leave_balance()",
    "Tool 4: search_department()",
    "Expose a Company Policy Resource",
    "Expose an HR Prompt",
    "Start the MCP Server",
    "Test Using MCP Inspector",
    "How the AI Agent Uses MCP",
    "Complete Company MCP Architecture",
    "MCP vs API vs RAG vs Function Calling",
    "Final Project and Discussion"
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
  // LIVE SANDBOX: Company MCP Server Tool Simulator (Slide 26)
  // =========================================================================
  const mcpEmployees = [
    { id: "EMP101", name: "Arun", department: "Engineering", leaveBalance: 12 },
    { id: "EMP102", name: "Meera", department: "HR", leaveBalance: 8 }
  ];

  const mcpPolicies = [
    { title: "Annual Leave Policy", content: "Employees receive 20 annual leave days." },
    { title: "Work From Home Policy", content: "Employees can work from home with manager approval." }
  ];

  const mcpDepartments = [
    { name: "Engineering", manager: "Rahul", employees: 25 },
    { name: "HR", manager: "Anjali", employees: 8 }
  ];

  const mcpToolSelect = document.getElementById('mcpToolSelect');
  const mcpToolArg = document.getElementById('mcpToolArg');
  const btnRunMcpTool = document.getElementById('btnRunMcpTool');
  const mcpToolOutput = document.getElementById('mcpToolOutput');

  if (mcpToolSelect && mcpToolArg) {
    mcpToolSelect.addEventListener('change', () => {
      const tool = mcpToolSelect.value;
      if (tool === 'get_leave_balance' || tool === 'get_employee') {
        mcpToolArg.value = 'EMP101';
      } else if (tool === 'search_policy') {
        mcpToolArg.value = 'leave';
      } else if (tool === 'search_department') {
        mcpToolArg.value = 'Engineering';
      }
      runMcpToolDemo();
    });
  }

  function runMcpToolDemo() {
    if (!mcpToolSelect || !mcpToolArg || !mcpToolOutput) return;
    const tool = mcpToolSelect.value;
    const arg = mcpToolArg.value.trim();

    if (!arg) {
      mcpToolOutput.innerHTML = '<span style="color:#DC2626;">Please enter a valid string argument (Zod validation).</span>';
      return;
    }

    let textResult = '';
    if (tool === 'get_leave_balance') {
      const emp = mcpEmployees.find(e => e.id === arg);
      textResult = emp ? `${emp.name} has ${emp.leaveBalance} leave days remaining.` : 'Employee not found';
    } else if (tool === 'get_employee') {
      const emp = mcpEmployees.find(e => e.id === arg);
      textResult = emp ? JSON.stringify(emp) : 'Employee not found';
    } else if (tool === 'search_policy') {
      const res = mcpPolicies.filter(p => p.title.toLowerCase().includes(arg.toLowerCase()));
      textResult = JSON.stringify(res);
    } else if (tool === 'search_department') {
      const dept = mcpDepartments.find(d => d.name.toLowerCase() === arg.toLowerCase());
      textResult = dept ? JSON.stringify(dept) : 'Department not found';
    }

    mcpToolOutput.innerHTML = '';
    const line1 = document.createElement('div');
    line1.innerHTML = `<strong style="color:var(--primary-blue);">MCP Response (content[0].text):</strong>`;
    const line2 = document.createElement('div');
    line2.style.color = '#059669';
    line2.textContent = textResult;
    mcpToolOutput.append(line1, line2);
  }

  if (btnRunMcpTool) {
    btnRunMcpTool.addEventListener('click', runMcpToolDemo);
  }

  // Initialize Everything
  initializeNavigation();
  updateSlideDisplay();
  runMcpToolDemo();
});
