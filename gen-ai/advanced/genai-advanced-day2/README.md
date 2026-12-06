# Advanced AI/LLM – Day 2: MCP Fundamentals & Practical Development

> **Course:** Advanced AI/LLM Development (Node.js)  
> **Main Project:** Company MCP Server (HR Operations)  
> **Technology Stack:** Node.js 20+, JavaScript ES Modules, Official MCP TypeScript SDK **v2** (`@modelcontextprotocol/server`, `@modelcontextprotocol/client`), Zod (`zod/v4`), Sample HR Data  
> **Total Slides:** 30 Slides  

---

## 📋 Session Overview

Day 2 introduces **Model Context Protocol (MCP)** and guides students through building a complete **Company MCP Server** for HR operations using the current official **TypeScript SDK v2** packages. Students learn how AI hosts, MCP clients, and MCP servers communicate over STDIO/JSON-RPC, how to register Zod-validated **Tools**, read-only **Resources**, and reusable **Prompts**, and how to test capabilities using **MCP Inspector**.

---

## 🗂️ Exact 30-Slide Structure

### Section 1 – MCP Fundamentals (Slides 1 – 13)
1. **Learning Objectives**
2. **What Is MCP?** (Model Context Protocol overview)
3. **Why Do We Need MCP?** (Solving custom N×M integrations)
4. **MCP Architecture** (Host / AI App → MCP Client → MCP Server → Tools / Resources / Prompts)
5. **What Is an MCP Server?**
6. **MCP Tools** (`search_policy`, `get_employee`, `get_leave_balance`, `search_department`)
7. **MCP Resources** (`company://policies/leave`)
8. **MCP Prompts** (`employee_summary`)
9. **Tools vs Resources vs Prompts**
10. **MCP Communication and Transport** (JSON-RPC, STDIO vs Streamable HTTP, `console.error` rule)
11. **MCP vs APIs**
12. **MCP vs Function Calling**
13. **MCP vs RAG**

### Section 2 – Practical Company MCP Server (Slides 14 – 30)
14. **Project Introduction**
15. **MCP SDK Installation** (v2 `@modelcontextprotocol/server` vs legacy v1 `@modelcontextprotocol/sdk`)
16. **Create the MCP Project** (`company-mcp-server/` structure & `"type": "module"`)
17. **Create Sample Company Data** (`src/data/companyData.js`)
18. **Create the MCP Server** (`src/server.js` initialization)
19. **Tool 1: search_policy()**
20. **Tool 2: get_employee()**
21. **Tool 3: get_leave_balance()**
22. **Tool 4: search_department()**
23. **Expose a Company Policy Resource** (`company://policies/leave`)
24. **Expose an HR Prompt** (`employee_summary`)
25. **Start the MCP Server** (`serveStdio(() => server)` + `console.error`)
26. **Test Using MCP Inspector** (`npx @modelcontextprotocol/inspector node src/server.js` + Live Tool Simulator)
27. **How the AI Agent Uses MCP** (End-to-end tool call flow)
28. **Complete Company MCP Architecture** (Including React Frontend → Express Backend → AI Agent → MCP Client → STDIO Server)
29. **MCP vs API vs RAG vs Function Calling**
30. **Final Project and Discussion** (Checklist & 12 classroom questions)

---

## 🛠️ SDK v2 Quick Reference

```bash
npm install @modelcontextprotocol/server zod
npx @modelcontextprotocol/inspector node src/server.js
```

> **Note:** Never use `console.log()` in a STDIO MCP server because `stdout` carries MCP protocol messages. Always use `console.error()` for server logs.

---

## 🚀 How to View the Presentation

Open `index.html` directly in your browser, or run a local HTTP server:

```bash
python -m http.server 8000
```

### ⌨️ Keyboard Shortcuts
- `→` / `Space` / `PageDown`: Next Slide
- `←` / `PageUp`: Previous Slide
- `Home` / `End`: Jump to Slide 1 / Slide 30
- `T`: Toggle Table of Contents Drawer
- `F`: Toggle Fullscreen Mode
- `?`: Open Help Shortcuts Modal
