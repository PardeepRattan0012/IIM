# AI Investment Research Agent (Aura Decision)

An autonomous, multi-agent Investment Research platform that analyzes any company, scrapes financial metrics/news, builds SWOT quadrants, and delivers a high-conviction "INVEST" or "PASS" verdict.

Designed with a premium dark-themed SaaS interface, this application moves away from standard chatbot models to provide a Bloomberg-style analytical dashboard.

---

## 1. Overview & Core Features
- **Company Search & Profiling**: Instantly retrieves and aggregates sector, market cap, and core financial statistics for any asset.
- **Autonomous Multi-Agent Workflow**: Leverages LangChain to execute a structured analysis pipeline:
  1. **Market Explorer**: Extracts financials (Market Cap, P/E, revenue, operating margins).
  2. **SWOT & Sentiment Scanner**: Evaluates qualitative strengths/weaknesses and performs sentiment analysis on recent news.
  3. **Investment Committee Agent**: Reviews evidence, drafts a thesis, compiles risks, and makes the final decision.
- **Dynamic Charting**: Visually renders YoY revenue and net income trends using interactive charts.
- **Sentiment Index Meter**: Displays a custom circular index score representing overall market perception (Bullish vs. Bearish).
- **Identified Risk Register**: Lists potential operational, market, and regulatory risk factors along with custom-hedged mitigations.
- **History Ledger**: Caches previous research records using local storage for instant side-by-side switching.
- **PDF Report Exporter**: A dedicated stylesheet formatting the entire dashboard into a clean, printable report.
- **High-Fidelity Mock Mode**: Works immediately out-of-the-box without requiring API keys, falling back to dynamic, realistic market data.

---

## 2. How to Run & Setup

### Prerequisites
- **Node.js**: v18.0.0 or higher (v24.13.0 recommended)
- **NPM**: v9.0.0 or higher

### Installation
1. Extract the project ZIP folder.
2. Open your terminal in the project directory and run:
   ```bash
   npm install
   ```

### Configure API Keys (Required for Live Mode only)
1. Copy the `.env.example` file to create a `.env.local` file:
   ```bash
   cp .env.example .env.local
   ```
2. Open `.env.local` and input your keys:
   - `GEMINI_API_KEY`: Google Gemini API key (recommended default).
   - `TAVILY_API_KEY`: Tavily Search API key (required to query web indices live).
   - `OPENAI_API_KEY`: (Optional) OpenAI API key.

*Note: If no keys are provided, the application will run in **Demo (Mock) Mode**, allowing full testing of the interactive dashboard for any company.*

### Run the App
To start the local development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 3. How It Works (Approach & Architecture)

```
[User Input] ──> [Next.js API Route /api/research]
                        │
         ┌──────────────┴──────────────┐
         ▼                             ▼
   [Mock Mode]                 [Live Agent Mode]
(Dynamic Database)                     │
                                       ▼ (LangChain.js)
                             [Stage 1: Market Explorer] (Tavily Search)
                                       │
                                       ▼
                             [Stage 2: SWOT & Sentiment] (Tavily Search)
                                       │
                                       ▼
                             [Stage 3: Investment Committee] (Gemini/OpenAI)
                                       │
                                       ▼
                             [Structured JSON Output]
                                       │
                                       ▼
                             [Dashboard Visualizer]
```

### The Agent State Machine:
1. **Gathering Phase (Tools)**: The agent issues structured queries via **Tavily Search API** to fetch the company's business model, latest Q3/Q4 earnings announcements, and news controversies.
2. **Analysis Phase (LLM)**: The retrieved data is aggregated and structured by the **Investment Committee Model** (using `gemini-1.5-flash` or `gpt-4o-mini` with Zod schemas to ensure strict data validation).
3. **Verdict Formulation**: The final agent weighs upside potential against key risk severity before returning a formatted JSON response containing the verdict, SWOT, metrics, and step-by-step logs.

---

## 4. Key Decisions & Trade-Offs

- **No Chat Bubbles (UI/UX)**: Typical AI applications present standard chat lines. We opted for a structured SaaS dashboard. This conveys a high-end, bespoke enterprise feeling ("doesn't look like AI") and allows immediate comparative reading.
- **Server-Sent Event Simulation**: Instead of fragile WebSockets that break on serverless hosting, the frontend simulates real-time agent execution milestones for 1.5 seconds while waiting for the API. When the API returns, the actual logs are appended, providing a seamless loading state.
- **API Independence (Mock Mode)**: Setting up LLM and search credentials can be friction-heavy for code reviewers. By implementing a high-fidelity mock generator that dynamically templates logical data for any custom query, the app is instantly testable.
- **Tavily Search Integration**: Selected Tavily over custom scrapers as it filters financial noise and provides clean text snippets, reducing token overhead and preventing rate limits.

---

## 5. Example Runs

### Example 1: NVIDIA Corporation (Verdict: INVEST, Confidence: 88%)
- **Strengths**: 90%+ share in AI hardware; CUDA ecosystem moat; gross margins at 78%.
- **Weaknesses**: Customer concentration (top 4 cloud hyperscalers make up 40% of revenue); Taiwan geopolitical risk.
- **Sentiment**: 82% Bullish. Positive reaction to Blackwell architecture orders.

### Example 2: Tesla, Inc. (Verdict: PASS, Confidence: 55%)
- **Thesis**: Aging vehicle lineup and price cutting has compressed automotive gross margins from 28% to 17%. The valuation (PE ~55) is priced as an AI/robotics company, but the core revenue remains heavily tied to cyclical hardware manufacturing.
- **Sentiment**: Mixed/Bearish (-10 Index). Wall street concerns about delivery slowdowns.

### Example 3: Zomato Limited (Verdict: INVEST, Confidence: 78%)
- **Thesis**: Duopoly market share in India's food delivery. Blinkit quick commerce growth is outperforming competitors and achieving positive PAT (Profit After Tax) scaling unit economics.

---

## 6. Future Improvements (Given More Time)
1. **Competitor Comparison Grid**: Allow side-by-side agent analysis comparing ratios (e.g., Nvidia vs. AMD, Zomato vs. Swiggy).
2. **CSV Financial Export**: Allow exporting raw historical balance sheet data sheets directly to Excel format.
3. **Advanced Graph Nodes**: Implement LangGraph.js nodes to handle looped validation where the Investment Committee requests additional search cycles if the first search yields insufficient financial statistics.

---

## 7. Bonus Points: LLM chat session transcript/logs
We have included the chronological transcript of the pair-programming and design iterations with the coding agent in **[LLM_Chat_Session_Transcript.md](./LLM_Chat_Session_Transcript.md)**.
