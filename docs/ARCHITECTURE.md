# AgriMitra AI - System Architecture

```mermaid
flowchart TD
    subgraph Users["Platform Participants"]
        F["👨‍🌾 Indian Farmers<br/>(22 Indian Languages + Voice)"]
        B["💼 Verified Buyers<br/>(ITC, Adani, Cargill, Retailers)"]
        A["🛡️ Admin Governance<br/>(Market Oversight & Audit)"]
    end

    subgraph Frontend["Client Application (React 18 + Vite + Tailwind CSS)"]
        UI["🎨 Responsive UI (Mobile / Desktop)"]
        LST["📈 AGRI-NCDEX Live Commodity Ticker"]
        LBR["⚡ Stock-Market Bidding Room & Order Book"]
        WLT["💳 Buyer Prepaid Digital Wallet"]
        RWD["🪙 Farmer Loyalty Reward Store"]
        MID["📊 APMC Mandi Intelligence & AI Forecasting"]
        VOI["🎙️ Multilingual Voice Assistant (Web Speech API)"]
    end

    subgraph Backend["API Layer (Express.js & Python FastAPI)"]
        REST["🚀 Node.js Express REST Services (/api)"]
        AI_ENG["🧠 Python AI Engine & Agent Workflows"]
        MATCH["⚖️ Order Book Matching Engine"]
        SEC["🔐 Escrow Ledger & Zero-Commission Floor"]
    end

    subgraph ML_Models["AI & ML Models"]
        LSTM["📈 LSTM-ARIMA Crop Price Predictor"]
        NLP["🗣️ 22-Language NLP Intent Classifier"]
        ARB["🗺️ Geospatial Arbitrage Recommender"]
        BOTS["🤖 Autonomous Bidding Agents (ITC, Adani, Cargill)"]
    end

    subgraph Database["Persistence & External Services"]
        PG["🐘 PostgreSQL / Neon Cloud Database"]
        AGMARK["🏛️ Agmarknet & Data.gov.in Mandi Feeds"]
        UPI["🏦 UPI & Sandbox Payment Gateway"]
    end

    F -->|Voice / Regional Dialect| UI
    B -->|Prepaid Bids| UI
    A -->|Platform Metrics| UI

    UI --> LST & LBR & WLT & RWD & MID & VOI
    Frontend <-->|HTTP / REST JSON| REST

    REST <--> MATCH & SEC
    REST <--> AI_ENG

    AI_ENG --> LSTM & NLP & ARB & BOTS

    REST <--> PG
    REST <--> UPI
    AI_ENG <--> AGMARK
```

---

## Architectural Principles
1. **Zero-Intermediary Elimination:** Bypasses traditional commission agents (Arhtiyas) by connecting farmers directly with institutional millers, corporate processors, and retail chains.
2. **Stock-Market Order Book:** Agricultural produce trades on a competitive bidding ladder with price depth, volume bids, and real-time tick updates.
3. **Escrow Liquidity Protection:** Buyers fund a prepaid digital wallet before submitting bids, ensuring guaranteed instant payment upon farmer bid acceptance.
4. **Inclusive Digital Literacy:** Farmers can navigate, search, and trade entirely through voice commands in Kannada (`kn`), Hindi (`hi`), English (`en`), and 20 additional Indian constitutional languages.
5. **Loyalty Reward Credit Engine:** Farmers earn platform credits on every listing and trade, redeemable for discounts on tractors, irrigation systems, and fertilizers.
