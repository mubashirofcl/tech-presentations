# Intermediate AI/LLM – Day 3: Embeddings, Vector Databases & Complete RAG Implementation

A professional, classroom-ready interactive presentation designed for teaching intermediate AI/LLM development using Node.js, MongoDB Atlas Vector Search, Transformers.js, and the Groq SDK.

- **Presentation Folder:** `c:\Users\ADMIN\OneDrive\Desktop\HACA\Presentation\gen-ai\intermediate\genai-intermediate-day3`
- **Total Slides:** Exactly 30 slides across 3 comprehensive sections
- **Technology Stack:** Node.js, JavaScript (CommonJS `require()` / `module.exports`), MongoDB Atlas Vector Search, `@xenova/transformers`, Groq SDK, HTML5, CSS3
- **Theme:** Clean Light Blue & White Classroom Theme (`#F3F8FF` background, `#FFFFFF` cards, `#172554` navy headings, `#2563EB` blue accent, `#0F172A` code panel)

---

## 🎯 Curriculum Outline (30 Slides)

### Section 1 – Embeddings (Slides 1–12)
1. **Introduction to Embeddings:** Connecting from Day 2 document chunks to semantic retrieval. Why keyword search fails and roadmap of today's 6 core topics.
2. **What is an Embedding?:** Numerical representation of text in multi-dimensional space. Simplified 5-dim vector vs hundreds/thousands in reality. Why computers need numbers for geometry.
3. **Text &rarr; Vector:** The neural pipeline (Text &rarr; Embedding Model &rarr; Vector &rarr; Vector DB). Comparing sentences: similar meanings sit close together; different meanings point far away.
4. **Semantic Similarity:** Measuring conceptual meaning vs literal word matching. Real-world examples (Leave days vs vacation; password reset vs changing credentials).
5. **Embedding Dimensions:** Understanding vector length. 4-dim vs 8-dim vs production models (`all-MiniLM-L6-v2`: 384, `text-embedding-3-small`: 1536, `text-embedding-3-large`: 3072). The 3 golden compatibility rules.
6. **Dense Vectors:** Continuous non-zero coordinates vs sparse keyword bags (BM25). Why dense vectors excel in capturing subtle semantic relationships.
7. **Embedding Models:** Provider cloud APIs (OpenAI, Cohere) vs self-hosted local models (`@xenova/transformers`). Cost, latency, and privacy trade-offs.
8. **Practical: Provider Embeddings API:** CommonJS script using `openai` and `text-embedding-3-small` (1536 dimensions) with `.env` and terminal output.
9. **Practical: Local Embeddings Using @xenova/transformers:** Generating 384-dimensional vectors locally with zero API keys using `pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2")`.
10. **What is Cosine Similarity?:** Measuring the angle $\theta$ between vectors in high-dimensional space. Direction vs length. General score interpretation table (1.0, 0.0, -1.0).
11. **Cosine Similarity Formula:** The dot product divided by the product of magnitudes. Step-by-step 2D geometric examples for identical and orthogonal vectors.
12. **Practical: Implement Cosine Similarity in JavaScript:** Pure JavaScript function with dimension validation, single-pass loop, zero-magnitude guard, and **Live Vector Calculator Sandbox**.

### Section 2 – Vector Databases (Slides 13–23)
13. **What is a Vector Database?:** Specialized storage for multi-dimensional vectors. Unified record schema (content, embedding, metadata). Core CRUD capabilities.
14. **Why Do We Need Vector Databases?:** The "10,000 Chunks" scaling bottleneck. Why linear scans fail and how Approximate Nearest Neighbor (ANN) index graphs achieve sub-5ms lookups.
15. **Vector Database Operations:** The 5 core operations: Collection, Insert, Upsert, Query, and Metadata Filtering.
16. **Overview of Vector Database Technologies:** Comparing ChromaDB, FAISS, Qdrant, Pinecone, Weaviate, and MongoDB Atlas Vector Search.
17. **MongoDB Atlas Vector Search:** Why it fits MERN developers. Storing app data, auth, text chunks, and 384-dim embeddings inside familiar MongoDB collections.
18. **MongoDB Atlas Vector Search Index:** Exact JSON definition (`rag_vector_index`, `embedding` path, 384 dimensions, cosine similarity) and configuring it in the Atlas UI.
19. **Practical: Connect Node.js to MongoDB Atlas:** CommonJS connection script using the native `mongodb` driver (`MongoClient`, connection pooling, `.env`).
20. **Practical: Store Embeddings Using Upsert:** Idempotent document storage with `updateOne()` and `{ upsert: true }` to prevent duplicate chunks.
21. **Practical: Query Similar Vectors:** Executing `$vectorSearch` in the MongoDB aggregation pipeline. Why it must be the first stage, candidate pools (`numCandidates: 50`), and score projection.
22. **Retrieval: Top-K and Similarity Threshold:** Balancing result quantity (`limit: 5`) vs semantic relevance (`score >= 0.65`) + **Live Top-K & Threshold Simulator**.
23. **Metadata Filtering:** Combining semantic meaning with strict business attributes (`filter: { "metadata.department": "HR" }`) for RBAC security and scoped search.

### Section 3 – Complete RAG Implementation (Slides 24–30)
24. **Complete RAG Architecture:** Full dual-pipeline architecture: Ingestion (Offline) vs Question Answering (Online) across the 6 core components.
25. **What is a Retriever?:** Modular responsibility breakdown (query &rarr; embedding &rarr; search &rarr; threshold &rarr; return chunks). Why retrievers never generate text.
26. **Context Construction:** Assembling retrieved chunks into a clean, structured context string with document separators and citation anchors.
27. **Prompt + Context:** Engineering grounded system instructions and augmented user prompt templates (*"Answer ONLY using the provided context"*).
28. **Including Sources in AI Responses:** Building trust with verifiable file and page citations. The cardinal rule: sources are programmatic metadata, never LLM hallucinations!
29. **Practical: Complete RAG Question Answering Flow:** End-to-end `askQuestion()` implementation in Node.js connecting `@xenova/transformers`, MongoDB Atlas `$vectorSearch`, and the Groq SDK (`openai/gpt-oss-120b`) + **Live RAG Simulator**.
30. **Mini Project: Build a Document-Based RAG Assistant:** Production-grade MERN project file tree (`rag-assistant/`), 13 required features checklist, and final learning outcome summary.

---

## 🧪 Interactive Simulators Built Into the Presentation

1. **Live Vector Calculator Sandbox (Slide 12):**
   - Enter comma-separated vector numbers or click presets (Identical 1.0, Orthogonal 0.0, Similar 0.99).
   - Live computation of dot product, magnitudes, and exact cosine similarity score with dimensional validation.
2. **Live Top-K & Threshold Retrieval Simulator (Slide 22):**
   - Interactive slider adjusting the similarity threshold between 0.40 and 0.90.
   - Dynamically highlights which candidate chunks pass into the prompt context vs which are rejected.
3. **Live RAG Question Answering Assistant Simulator (Slide 29):**
   - Type custom questions or choose sample presets ("Leave Days", "Password Reset", "Out-of-Bounds Question").
   - Simulates the entire RAG pipeline: query embedding &rarr; Atlas vector search &rarr; threshold check &rarr; Groq generation &rarr; verifiable source citations.
4. **Copy-Code Buttons:**
   - Every code block features a 1-click copy button with animated visual confirmation and toast alerts.

---

## ⌨️ Navigation Controls & Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `→` or `Space` / `PageDown` | Next slide |
| `←` or `PageUp` | Previous slide |
| `Home` / `End` | First slide (Slide 1) / Last slide (Slide 30) |
| `F` | Toggle Fullscreen |
| `T` | Toggle Table of Contents drawer (30 slides) |
| `?` | Toggle Keyboard Shortcuts help modal |
| `Esc` | Close drawers or modals |

---

## 🚀 How to Run

1. Open `index.html` directly in any web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari).
2. Alternatively, serve via VS Code Live Server or Node.js `npx serve`.
3. No build tools, Webpack, or bundlers required—pure vanilla HTML5, CSS3, and JavaScript!
