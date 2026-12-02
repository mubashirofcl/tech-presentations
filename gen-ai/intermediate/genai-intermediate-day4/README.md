# Node.js GenAI – Day 4: RAG-Powered Chatbot with ChromaDB

> **Course:** Intermediate AI/LLM Development  
> **Project:** Project 2 – Company Knowledge Assistant  
> **Tech Stack:** React, Node.js, Express (ES Modules), ChromaDB, `@chroma-core/default-embed`, Multer, Groq SDK (`openai/gpt-oss-120b`)  
> **Total Slides:** 25 Slides  

---

## 📋 Session Overview

Day 4 teaches students how to build a complete, beginner-friendly **RAG-Powered Company Knowledge Assistant** from document upload to grounded AI responses with real citations. Rather than isolating ChromaDB theory, the session walks step-by-step through how **React**, **Express**, **text chunking**, **ChromaDB default embeddings**, **vector search**, **chat history**, and the **Groq LLM** work together in one modular application.

---

## 🗂️ Exact 25-Slide Syllabus

| Slide | Title | Key Focus |
|:---:|:---|:---|
| **1** | Today's Learning Objectives | Session goals & Project 2 technology stack |
| **2** | What Are We Building? – Company Knowledge Assistant | Company document use cases & employee questions |
| **3** | What Is RAG? | Retrieval vs. Generation & Without vs. With RAG |
| **4** | RAG Application Architecture | Diagram A end-to-end flow & component responsibilities |
| **5** | What Is ChromaDB? | Document, ID, embedding, metadata, client & collection |
| **6** | ChromaDB Installation and Setup | `pip install chromadb` & `chroma run --host localhost --port 8000 --path ./chroma_data` |
| **7** | Connect Node.js with ChromaDB | `config/chroma.js` with `ChromaClient` & `DefaultEmbeddingFunction` |
| **8** | What Is Document Ingestion? | Diagram B document ingestion pipeline |
| **9** | What Is Document Chunking? | Why split documents, chunk size & chunk overlap |
| **10** | Practical – Create a Chunking Function | `services/chunkService.js` + Interactive Live Chunking Sandbox |
| **11** | What Are Embeddings? | Vector representations & semantic meaning comparison |
| **12** | Practical – Store Documents in ChromaDB | `services/documentService.js` with `collection.add()` |
| **13** | Document Upload Using Express | `routes/documentRoutes.js` with Multer memory storage (`.txt`) |
| **14** | What Is Document Search? | Semantic search & Top-K (`nResults: 3`) retrieval |
| **15** | Practical – Search Documents in ChromaDB | `services/retrievalService.js` with `collection.query()` |
| **16** | What Happens After Retrieval? | Diagram C question answering & context construction |
| **17** | Practical – Generate an Answer Using Groq | `services/llmService.js` (`openai/gpt-oss-120b`, `temperature: 0.2`) |
| **18** | What Is Chat History? | Diagram D chat history + retrieved context flow |
| **19** | Multiple Questions in One Conversation | Multi-turn RAG cycle & history vs. retrieval distinction |
| **20** | What Are Source References? | Grounded citations from ChromaDB metadata |
| **21** | Practical – Complete RAG Chat Service | `services/ragService.js` (`chatWithDocuments`) |
| **22** | Create the Chat API Using Express | `routes/chatRoutes.js` (`POST /api/chat`) + request/response JSON |
| **23** | React Frontend – Connecting the Chat API | `ChatWindow.jsx` Fetch call & state history updates |
| **24** | Error Handling in a RAG Application | Validation, DB outage, LLM failures & Express error middleware |
| **25** | Complete Project Structure and Final Flow | Full `company-knowledge-assistant/` directory tree & final flows |

---

## 🛠️ Important Teaching Notes & Commands

### 1. Start the Local ChromaDB Server
```bash
pip install chromadb
chroma run --host localhost --port 8000 --path ./chroma_data
```

### 2. Install Backend Node.js Packages (`"type": "module"`)
```bash
npm install express cors dotenv multer groq-sdk chromadb @chroma-core/default-embed
```

---

## 🚀 Running the Presentation

Open `index.html` directly in any modern browser, or use VS Code **Live Server** / Python HTTP server:

```bash
python -m http.server 8000
```

### ⌨️ Keyboard Shortcuts
- `→` / `Space`: Next Slide
- `←`: Previous Slide
- `Home` / `End`: First / Last Slide
- `T`: Toggle Table of Contents
- `F`: Toggle Fullscreen Mode
- `?`: Open Help Modal
