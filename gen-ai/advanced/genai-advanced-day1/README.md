# Advanced AI/LLM – Day 1: Advanced RAG & Agentic RAG

> **Course:** Advanced AI/LLM Development (Node.js)  
> **Main Project:** Upgrade the Company Knowledge Assistant  
> **Technology Stack:** Node.js (ES Modules), Express.js, ChromaDB, Groq LLM (`groq-sdk`), React  
> **Total Slides:** 30 Slides  

---

## 📋 Session Overview

**Advanced AI/LLM – Day 1** builds directly on the basic **Company Knowledge Assistant** RAG project from the intermediate module. Students learn how to make retrieval smarter, cleaner, and more reliable using **Advanced RAG** techniques, and then introduce **Agentic RAG** so an application can dynamically choose between direct answers, document retrieval, and approved backend tool execution.

---

## 🗂️ Exact 30-Slide Structure

### Section 1 – Advanced RAG (Slides 1 – 17)
1. **Learning Objectives**
2. **What Is Advanced RAG?**
3. **Traditional RAG vs Advanced RAG**
4. **Metadata Filtering** (`where: { department: "HR" }`)
5. **Query Rewriting** (`rewriteQuery()`)
6. **Multi-Query Retrieval** (`Promise.all()`)
7. **Combining Multi-Query Results** (Deduplication using `Map`)
8. **Hybrid Search** (Vector + Keyword concept)
9. **Practical: Simple Hybrid Search** (`collection.query()` + `whereDocument: { $contains }`)
10. **Reranking**
11. **Practical: Simple Reranking** (Classroom keyword-overlap demo + Live Sandbox + Cross-Encoder note)
12. **Context Compression**
13. **Practical: Context Compression Using an LLM** (`compressContext()`)
14. **Conversational RAG**
15. **Practical: Conversational Query Rewriting** (`rewriteWithHistory()` + validation note)
16. **Retrieval Failures**
17. **Handling Retrieval Failures** (Empty checks, threshold note & reliability checklist)

### Section 2 – Agentic RAG & Upgraded Project (Slides 18 – 30)
18. **What Is Agentic RAG?**
19. **Traditional RAG vs Agentic RAG**
20. **Agent Decision Process** (Direct Answer / Search Documents / Call a Tool)
21. **Practical: Create an Agent Router** (`chooseAction()` rule-based demo + Live Sandbox)
22. **Practical: AI-Based Agent Decision** (`decideAction()` + allowlist validation)
23. **Practical: Create a Calculator Tool** (`calculateTotal()` backend function)
24. **Practical: Execute the Agent's Decision** (`runAgent()`)
25. **Complete Agentic RAG Architecture** (Full branching diagram)
26. **Advanced RAG vs Agentic RAG**
27. **Practical Project: Advanced Company Knowledge Assistant** (13 features)
28. **Project Folder Structure** (`company-knowledge-assistant/`)
29. **How Everything Works Together** (Advanced RAG & Agentic RAG complete flows)
30. **Recap and Discussion** (12 discussion questions & final takeaway)

---

## 🚀 How to Run the Presentation

Open `index.html` directly in your browser, or serve locally via HTTP:

```bash
python -m http.server 8000
```

### ⌨️ Keyboard Shortcuts
- `→` / `Space` / `PageDown`: Next Slide
- `←` / `PageUp`: Previous Slide
- `Home` / `End`: Jump to Slide 1 / Slide 30
- `T`: Toggle Table of Contents Drawer
- `F`: Toggle Fullscreen Mode
- `?`: Show Keyboard Shortcuts Help Modal
