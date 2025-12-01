# 🧠 AI‑Enhanced Regulatory Document Explorer

A React + Vite + Tailwind CSS web app built for the **Otonoco AI Coding Challenge**.  
It demonstrates how a modern frontend can integrate real regulatory data with an AI‑powered search experience using **Google Gemini**.

---

## 🌐 Overview

The **Regulatory Explorer** fetches real‑world data from the **SEC EDGAR API** and allows users to browse and analyze company filings.  
It integrates with **Gemini AI** to understand natural‑language queries — turning plain English into structured search filters for SEC document types.

Example queries:
- “Show me annual reports”
- “Find recent company events”
- “Quarterly financial filings”

The AI interprets these queries, identifies relevant filing types (e.g. `10‑K`, `8‑K`, `10‑Q`), and filters the displayed documents accordingly.

---

## ⚙️ Features Implemented

### 🔍 Regulatory Data Interface
- Fetches live submissions from the SEC’s public EDGAR API.
- Uses a clean modular service (`secApi.js`) to request and transform data.
- Displays filings with title, type, agency, and filing date.
- Includes a responsive UI for both desktop and mobile views.

### 🤖 AI Integration (Gemini)
- Natural‑language search powered by **Google Gemini** via `@google/generative-ai`.
- Converts plain user queries into JSON instructions containing:
  - Relevant filing types (e.g., `10‑K`, `8‑K`, etc.)
  - Keywords for filtering
  - An explanation of the AI’s understanding (“AI Insight”)
- Results update dynamically, providing a more intuitive search experience.

### 📑 User Experience
- Local bookmark system (`useBookmarks`) using `localStorage`.
- Basic filtering: all documents / by type / bookmarked.
- Loading spinners and clear error states.
- Organized card‑based document layout and sticky detail view.
- Fully styled with **Tailwind CSS v4**.

---

## 🧱 Architecture

**Key architectural choices**
- **React hooks** for clean state separation (`useDocuments`, `useBookmarks`).
- **Service layer** abstraction for cleaner API calls.
- **Tailwind v4** for modern utility‑first styling.
- **Vite** build tool for ultra‑fast dev experience.

---

## 💡 Design Decisions

| Challenge Area | Implementation |
|----------------|----------------|
| Regulatory Data | Chose **SEC EDGAR API** (stable, open, JSON‑ready). |
| AI Provider | Used **Google Gemini (Flash 2.5)** for low latency + free key. |
| AI Purpose | Intent detection and query understanding (AI‑Search). |
| Frontend | Chose React + Tailwind for fast UI iteration. |
| Scope | Focused on the 2 main requirements — Data Interface + AI search. |

---

## 🧠 How AI Works Here

When the user types a free‑form query like:

> “Show me annual financial filings”

The app:
1. Sends that query to Gemini.
2. Gemini interprets it and responds with JSON like:
   ```json
   {
     "filingTypes": ["10‑K"],
     "keywords": ["annual", "report"],
     "explanation": "Annual comprehensive reports"
   }

3. The frontend filters the loaded SEC filings based on those AI suggestions.

4. Displays the reasoning under AI Insight.

This shows how AI can bridge the gap between human language and structured data filtering in regulatory contexts.

🪄 Setup Instructions

1. Clone and Install

	git clone https://github.com/Fakhri05/regulatory-explorer.git
	cd regulatory-explorer
	npm install

2. Configure Environment Key


Create .env in the project root:


	VITE_GEMINI_API_KEY=your_api_key_here

3. Run the App

	npm run dev

Open: http://localhost:5173

🔍 Current Scope & Limitations

- Only fetches filings for Apple Inc. (CIK 0000320193) for demonstration.

- AI filters data within this dataset instead of fetching multiple companies.

- AI logic interprets filing types/intent, not full semantic document analysis.
