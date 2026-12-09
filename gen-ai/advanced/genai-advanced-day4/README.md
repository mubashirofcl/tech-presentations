# Advanced AI/LLM – Day 4: Multi-Agent Systems, Guardrails & Evaluation

> **Course:** Advanced AI/LLM Development (Node.js)  
> **Main Practical Project:** AI Company Assistant using LangGraph.js  
> **Tech Stack:** Node.js (ES Modules), LangGraph.js (`@langchain/langgraph`), `@langchain/core`, Zod, Promptfoo, `dotenv`  
> **Total Slides:** 36 Slides  

---

## 📋 Session Overview

Day 4 teaches students how to design coordinated **multi-agent systems**, wrap them in defensive **guardrails** (input validation, output validation, tool validation, prompt injection defense, PII masking, human approval), objectively **evaluate** accuracy, faithfulness, latency, and token cost, and build a supervisor-routed **AI Company Assistant** in **LangGraph.js**.

---

## 🗂️ Exact 36-Slide Syllabus

### Section 1 – Multi-Agent Systems (Slides 1 – 11)
1. Learning Objectives
2. What Is a Multi-Agent System?
3. Why Do We Need Multiple Agents?
4. Types of Agents in Our Project (`Supervisor`, `RAG Agent`, `Research Agent`, `Tool Agent`)
5. Supervisor Architecture
6. Practical: Create a Simple Supervisor (`supervisor.js` rule-based router)
7. What Is an Agent Handoff?
8. Practical: Agent Handoff (`agents[selectedAgent](question)`)
9. What Is Shared State?
10. Sequential vs Parallel Agents
11. What Are Agents-as-Tools?

### Section 2 – Guardrails (Slides 12 – 20)
12. What Are Guardrails?
13. Types of Guardrails
14. Input Validation with Zod (`safeParse()`)
15. Output Validation (Schema structure vs factual truth)
16. Tool Validation with Zod (+ Live Zod Tool Validator Sandbox)
17. What Is Prompt Injection?
18. Basic Prompt Injection Protection (Backend controls > prompts alone)
19. Sensitive Information Protection (`hideEmail()` PII masking)
20. Human Approval (`executeAction(approved)`)

### Section 3 – Evaluation (Slides 21 – 28)
21. What Is AI Evaluation?
22. Important Evaluation Metrics
23. Correctness vs Relevance vs Faithfulness
24. Retrieval Quality and Hallucination
25. Tool Success, Latency and Token Usage
26. What Is Promptfoo? (`npx promptfoo@latest init` / `eval`)
27. Practical: Create a Simple Promptfoo Evaluation (`promptfooconfig.yaml`)
28. Other Evaluation Platforms (Promptfoo, LangSmith, Langfuse)

### Section 4 – Practical Project: Multi-Agent Company Assistant (Slides 29 – 36)
29. Project Overview
30. Project Architecture (Supervisor, Conditional Routing, Guardrails & Evaluation)
31. Project Folder Structure (`multi-agent-assistant/`)
32. Install Dependencies (`@langchain/langgraph`, `@langchain/core`, `zod`, `dotenv`)
33. Practical: Define Graph State (`AssistantState` with `Annotation.Root`)
34. Practical: Create Specialist Agents (`ragAgent`, `researchAgent`, `toolAgent`)
35. Practical: Create the Supervisor and Routing (`StateGraph`, `START`, `END`, `addConditionalEdges`)
36. Execute, Evaluate and Recap (+ Live Multi-Agent Graph Simulator & 6 Discussion Questions)

---

## 🚀 Viewing the Presentation

Open `index.html` directly in any modern browser, or start a local HTTP server:

```bash
python -m http.server 8000
```

### ⌨️ Keyboard Shortcuts
- `→` / `Space` / `PageDown`: Next Slide
- `←` / `PageUp`: Previous Slide
- `Home` / `End`: Jump to Slide 1 / Slide 36
- `T`: Toggle Table of Contents Drawer
- `F`: Toggle Fullscreen Mode
- `?`: Open Help Shortcuts Modal
