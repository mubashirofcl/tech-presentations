# JavaScript – Day 4: Practical Revision (Questions & Answers)

> **Course:** HACA Full-Stack & Generative AI Program  
> **Level:** Beginner to Intermediate  
> **Topic:** Practical Problem-Solving Revision (Arrays, Objects, Loops & Methods)  
> **Prerequisites:** Days 1, 2 & 3 (JavaScript Fundamentals, Arrays, Objects, Loops, Functions & DOM)  
> **Format:** Classroom Slide Deck with 20 Practical Questions, Complete Solutions & Explanations  
> **Total Slides:** Exactly 20 Slides  

---

## 📋 Overview & Learning Objectives

**JavaScript Day 4** is a dedicated, hands-on practical revision session. Instead of introducing heavy new syntax, students reinforce their computational thinking and problem-solving intuition across 20 progressively challenging questions covering:
- Array manipulations, filtering, mapping, and aggregations
- Object creation, property mutations, keys/values extraction, and spread syntax
- Loop mechanics (`for`, `for...of`, `for...in`) and accumulator patterns
- Mixed real-world challenges combining destructuring, immutability, and data transformation

Every question slide includes:
1. **Clear Problem Statement:** Plain English, beginner-friendly instructions.
2. **Complete Working Solution:** Idiomatic, clean modern ES6+ code.
3. **Console Output:** The exact printed terminal output.
4. **Step-by-Step Logic Explanation:** Clear breakdown of why the solution works.
5. **Concept Tested:** The underlying JavaScript engine mechanism being evaluated.

---

## 🗂️ Complete 20-Slide Curriculum & Question Matrix

| Slide | Section | Question Title | Concept Tested | Expected Output |
|:---:|:---|:---|:---|:---|
| **1** | **Intro** | **Day 4: JavaScript Practical Revision** | Overview & Learning Roadmap | — |
| **2** | Section 1 | **Q1: Find the Largest Number** | `for` loop & comparison logic | `89` |
| **3** | Section 1 | **Q2: Find Even Numbers** | `filter()` & modulus operator (`%`) | `[10, 20, 30]` |
| **4** | Section 1 | **Q3: Calculate the Total** | `reduce()` & accumulator pattern | `800` |
| **5** | Section 1 | **Q4: Convert Names to Uppercase** | `map()` & string transformation | `["RAHUL", "ARUN", "MAYA"]` |
| **6** | Section 1 | **Q5: Find a Specific Student** | `includes()` & search boolean | `true` |
| **7** | Section 1 | **Q6: Remove Duplicate Numbers** | `Set` data structure & spread (`...`) | `[10, 20, 30, 40]` |
| **8** | Section 2 | **Q7: Access Object Properties** | Object literals & dot notation | `Mubashir \n MERN Stack` |
| **9** | Section 2 | **Q8: Update Object Properties** | Property mutation & dynamic assignment | `{ name: "Rahul", age: 22, city: "Calicut" }` |
| **10** | Section 2 | **Q9: Get Object Keys and Values** | `Object.keys()`, `values()`, `entries()` | `["name", "age", "course"] ...` |
| **11** | Section 2 | **Q10: Access Nested Objects** | Chained dot notation | `Wayanad \n India` |
| **12** | Section 2 | **Q11: Update an Object Using Spread** | Object spread syntax (`...`) & immutability | `21 \n 22` |
| **13** | Section 3 | **Q12: Print Numbers from 1 to 10** | Standard `for` loop & counter increment | `1` to `10` |
| **14** | Section 3 | **Q13: Calculate the Sum of an Array** | `for...of` loop & running total | `100` |
| **15** | Section 3 | **Q14: Count Even and Odd Numbers** | `for...of` loop, modulus & counters | `Even: 3 \n Odd: 3` |
| **16** | Section 3 | **Q15: Print Object Properties** | `for...in` loop & dynamic bracket access | `name Arun \n role Developer ...` |
| **17** | Section 3 | **Q16: Find the Highest Marks** | `for...of` loop & peak finding | `Highest Marks: 95` |
| **18** | Section 4 | **Q17: Filter Active Users** | Array of objects & `filter()` | `[{ name: "Rahul", active: true }, ...]` |
| **19** | Section 4 | **Q18: Calculate Total Marks** | Array of objects & `reduce()` | `255` |
| **20** | Section 4 | **Q19 & Q20: Mini Challenges & Revision** | `map()` + Destructuring & Spread Update | `["Rahul", "Maya", "Arun"]` & `{ Laptop, 45000 }` |

---

## 🎨 Design & Classroom Presentation Theme

- **Canvas Background:** `#F3F8FF` (Crisp light blue gradient)
- **Slide Card Surface:** `#FFFFFF` (Pure white with subtle `#E2E8F0` border and soft elevation)
- **Typography:** Deep Navy headings (`#172554`), readable body text (`#475569`), and JetBrains Mono for code.
- **Code Panels:** `#0F172A` (Dark slate with one-click copy buttons and syntax coloring).
- **Console Output Terminals:** `#090D16` with neon green monospace output text (`#4ADE80`).

---

## 🚀 How to Run the Presentation

The presentation runs natively in any modern web browser without requiring node build tools or heavy dependencies.

### Option 1: Double-Click or Open File
Simply double-click `index.html` or drag it into Chrome, Edge, or Firefox.

### Option 2: Live Server (VS Code)
1. Open the folder in Visual Studio Code.
2. Right-click `index.html` and click **"Open with Live Server"**.

### Option 3: Python Local HTTP Server
Run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000/index.html`.

---

## ⌨️ Navigation & Keyboard Shortcuts

| Shortcut Key | Action |
|:---|:---|
| `&rarr;` or `Space` | Advance to Next Slide |
| `&larr;` | Return to Previous Slide |
| `Home` | Jump to Slide 1 (Introduction) |
| `End` | Jump to Slide 20 (Final Challenges & Checklist) |
| `T` | Toggle Table of Contents Drawer (20 Slides) |
| `F` | Toggle Fullscreen Presentation Mode |
| `?` | Toggle Help & Shortcuts Modal |
| `Esc` | Close Table of Contents or Modal |

---

## 📁 Repository Structure

```
javascript-basics-day-4/
├── index.html       # Complete 20-slide Question & Answer presentation
├── style.css        # Light blue & white theme, QA two-column layout & code panels
├── script.js        # 20-slide navigation engine, keyboard listeners & copy toast
└── README.md        # Comprehensive curriculum documentation & question matrix
```
