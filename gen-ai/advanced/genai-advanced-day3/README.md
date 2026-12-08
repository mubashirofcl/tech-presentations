# Advanced AI/LLM – Day 3: LangChain.js & LangGraph.js Fundamentals

> **Course:** Advanced AI/LLM Development (MERN Stack / Node.js)  
> **Project 1:** LangChain.js-based PDF RAG Application (`langchain-rag-app/`)  
> **Project 2:** LangGraph.js Router Workflow (`StateGraph` + Conditional Edges)  
> **Tech Stack:** Node.js, JavaScript ES Modules, LangChain.js, LangGraph.js, ChromaDB, OpenAI Embeddings, Groq LLM, Express.js  
> **Total Slides:** 48 Slides  

---

## 📋 Session Overview

Day 3 introduces **LangChain.js** and **LangGraph.js** using pure JavaScript ES Modules. Students first learn LangChain's reusable RAG abstractions (`PDFLoader`, `RecursiveCharacterTextSplitter`, `OpenAIEmbeddings`, `Chroma`, `asRetriever`, `ChatGroq`) to build a complete **Company PDF RAG Application**, then learn **LangGraph.js** (`StateGraph`, `Annotation`, `START`, `END`, conditional routing, and `MemorySaver`) to orchestrate stateful multi-branch AI workflows.

---

## 🗂️ Exact 48-Slide Syllabus

### Section 1 – LangChain.js Fundamentals (Slides 1 – 18)
1. Learning Objectives
2. What Is LangChain.js?
3. Why Do We Need LangChain.js?
4. Main LangChain Components
5. What Is a Document Loader? (`PDFLoader`)
6. Practical: Inspect Loaded Documents (`pageContent` & `metadata`)
7. What Is a Text Splitter?
8. Practical: `RecursiveCharacterTextSplitter`
9. What Are Embeddings?
10. Practical: Create an Embedding Model (`OpenAIEmbeddings` / `text-embedding-3-small`)
11. What Is a Vector Store?
12. Practical: Connect LangChain with ChromaDB
13. Store Document Chunks (`addDocuments`)
14. What Is a Retriever?
15. Practical: Create a Retriever (`asRetriever({ k: 3 })`)
16. What Is an LLM Integration? (`ChatGroq` / `llama-3.3-70b-versatile`)
17. Practical: Generate a RAG Answer
18. Complete LangChain RAG Architecture

### Section 2 – Project 1: PDF RAG Application (Slides 19 – 27)
19. Project Introduction (`company-policy.pdf`)
20. Project Folder Structure (`langchain-rag-app/`)
21. Install Project Dependencies & `.env` (`OPENAI_API_KEY`, `GROQ_API_KEY`)
22. Practical: Document Ingestion Service (`services/ingestionService.js`)
23. Practical: Vector Store Configuration (`config/vectorStore.js`)
24. Practical: Retrieval Service (`services/retrievalService.js`)
25. Practical: LLM Answer Service (`services/llmService.js`)
26. Practical: Connect the Services (`routes/chatRoutes.js`)
27. Complete Project Flow

### Section 3 – LangGraph.js Fundamentals (Slides 28 – 44)
28. What Is LangGraph.js?
29. Why Do We Need LangGraph.js?
30. What Is Graph Architecture?
31. What Is State?
32. What Are Nodes?
33. What Are Edges?
34. What Are Conditional Edges?
35. What Are `START` and `END`?
36. State Transitions
37. What Is Checkpointing?
38. Practical: Install LangGraph.js (`@langchain/langgraph`)
39. Practical: Define Graph State (`Annotation.Root`)
40. Practical: Create Graph Nodes (`routerNode`, `ragNode`, `toolNode`, `generalNode`)
41. Practical: Create Conditional Routing (`routeDecision`)
42. Practical: Build the Router Graph (`StateGraph` + `.compile()`)
43. Practical: Execute the Graph (`graph.invoke()` + Live Graph Simulator)
44. Persistence with `MemorySaver` (`configurable.thread_id`)

### Section 4 – Project 2: LangGraph Router (Slides 45 – 48)
45. Project Introduction
46. Complete Router Graph Architecture
47. Connect LangGraph with LangChain RAG
48. Final Recap and Discussion

---

## 🛠️ Quick Setup Reference

```bash
# 1. Start ChromaDB separately
chroma run --host localhost --port 8000 --path ./chroma_data

# 2. Install Project Dependencies (ES Modules: "type": "module")
npm install express cors dotenv @langchain/core @langchain/community @langchain/textsplitters @langchain/openai @langchain/groq @langchain/langgraph chromadb pdf-parse
```

---

## 🚀 Viewing the Presentation

Open `index.html` directly in your browser or run:
```bash
python -m http.server 8000
```

### ⌨️ Keyboard Shortcuts
- `→` / `Space` / `PageDown`: Next Slide
- `←` / `PageUp`: Previous Slide
- `Home` / `End`: Slide 1 / Slide 48
- `T`: Toggle Table of Contents (48 Slides)
- `F`: Fullscreen Mode
- `?`: Help Modal
