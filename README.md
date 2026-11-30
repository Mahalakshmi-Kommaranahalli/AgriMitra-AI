<p align="center">
  <img src="public/agrimitra-logo.jpg" width="220" alt="AgriMitra AI Logo" style="border-radius: 50%; box-shadow: 0 10px 25px rgba(0,0,0,0.15);" />
</p>

<h1 align="center">🌾 AgriMitra AI</h1>
<h3 align="center">An Intelligent Farmer-to-Market Direct Trading & Stock-Market Style Bidding Platform</h3>

<p align="center">
  <strong>Direct Farmer-to-Buyer Marketplace • 0% Intermediary Commission • Live Order Book Bidding • Multilingual Regional Voice Assistant (22 Indian Languages) • Buyer Prepaid Wallet • Farmer Loyalty Reward Credits</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwind-css&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white" alt="Node" />
  <img src="https://img.shields.io/badge/Python-FastAPI-009688?logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/Database-PostgreSQL%20%2F%20Neon-336791?logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Languages-22%20Scheduled%20Indian-22c55e" alt="22 Indian Languages" />
  <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License" />
</p>

---

## 📌 1. Problem Background & Motivation

Indian farmers frequently depend on layers of commission agents (arhtiyas), middlemen, and informal traders to liquidate their agricultural produce. These intermediaries introduce artificial price spreads between what retail consumers pay and what hardworking farmers actually receive at the farm gate.

Farmers across India face persistent structural challenges:
- **Middlemen Exploitation:** 10%–25% of agricultural value is lost to unauthorized commission charges.
- **Price Asymmetry:** Lack of access to real-time wholesale price discovery and demand signals across regional APMC mandis.
- **Language & Literacy Barriers:** Existing platforms cater primarily to English speakers, excluding rural farmers with limited digital literacy.
- **Lack of Competitive Bidding:** In traditional mandis, local buyer cartels suppress bids; farmers are forced to accept single take-it-or-leave-it offers.
- **High Equipment Costs:** Farmers pay full retail price for essential tools, fertilizers, and smart farming equipment.

---

## 💡 2. The AgriMitra AI Solution

**AgriMitra AI** is an intelligent, stock-market-style agricultural trading ecosystem that connects farmers directly with corporate millers, institutional processors, wholesale exporters, and bulk buyers.

### Core Modules:
1. **Farmer Digital Profile (100% Free):** Mobile number + OTP instant registration with zero platform fees, language preference, and welcome loyalty bonus points.
2. **Direct Produce Marketplace:** Verified farmers list harvested crops (Wheat, Paddy, Tomato, Onion, Cotton, Soybean, Mustard, Sugarcane) with quality grades, moisture levels, harvest dates, and reserve prices.
3. **Stock Market-Style Live Bidding:** Live order book depth ladder where verified institutional buyers (ITC, Cargill, Adani, Reliance Retail) submit competitive bids in real time.
4. **Instant Bid Acceptance & Trade Settlement:** Farmers compare buyer profiles and bids; accepting a bid closes the lot and generates an official GST-exempt settlement invoice.
5. **Voice-First AI Assistant & Spoken Guide (Low-Literacy Friendly):** Dedicated Kisan Voice Assistant for farmers with limited smartphone or reading experience. Speaks step-by-step in native regional languages (English, Kannada, Hindi, Telugu, Tamil, and all 22 scheduled languages), guides where to click, executes voice commands, and offers an interactive 5-step audio tour.
6. **Farmer Loyalty Credits & Reward Points:** Farmers earn loyalty points on every listing and trade, redeemable for discounts on tractors, irrigation systems, and fertilizers.
7. **Agricultural Equipment Store:** Integrated marketplace offering manufacturer-backed discounts on Mahindra Tractors, Jain Drip Irrigation, IFFCO Nano Fertilizers, and AgriBot Drones.
8. **APMC Mandi Intelligence & Price Forecasting:** Real-time commodity stock ticker and hybrid ML price prediction curves trained on Agmarknet datasets.
9. **Buyer Prepaid Digital Wallet:** Secure escrow wallet ensuring buyers have proven liquidity before bidding, with sandbox top-up (UPI / NetBanking / Cards) and transaction history.
10. **Smart Logistics & Transport Booking:** Direct farm-to-mandi freight booking with route distance calculator, transparent per-km rate comparison, instant vehicle booking (Mini Truck, Tata 407, Heavy Multi-Axle, Cold Reefer), and live GPS shipment tracking with driver loading OTP.
11. **Admin Governance & Escrow Audit:** Centralized monitoring of active auction lots, escrow liquidity, settled contracts, and dispute management.

---

### 🎙️ 2.1 Voice-First AI Assistant for Farmers (Low Digital Literacy Support)

AgriMitra AI recognizes that many rural farmers in India have limited education or smartphone literacy. The platform is engineered to be **voice-first**:
- **Voice-Guided Navigation:** Explains every section of the platform in simple spoken terms. A prominent **"🔊 Explain This Page"** button gives spoken instructions on what to do and where to click.
- **Kisan Spoken Voice Bar:** Prominently placed at the top of the screen with a large high-contrast microphone button and real-time audio wave animation.
- **Interactive 5-Step Audio Tour:** Walks beginner farmers through:
  1. *100% Free Registration* (No charges, OTP verification)
  2. *List Your Crop Harvest* (Quantity, floor price, crop type)
  3. *Watch Live Bids Compete* (Real-time price competition by ITC, Adani, Cargill)
  4. *Accept Best Bid & Get Paid* (Immediate payout from prepaid buyer wallet, 0% commission)
  5. *Book Farm-Gate Pickup Truck* (Bolero pickup or Tata 407 with GPS tracking)
- **Voice Commands:** Spoken instructions automatically trigger app actions (e.g. saying *"List my crop"* or *"ಹೊಸ ಬೆಳೆ ಸೇರಿಸಿ"* opens the listing form; saying *"Take me to bidding"* or *"ಲೈವ್ ಬಿಡ್ಡಿಂಗ್"* navigates to the live auction hall).
- **Phonetic Speech Normalization & Error Guidance:** Employs smart phonetic normalizers to correct common speech-to-text misrecognitions and provides friendly spoken guidance whenever mistakes or background noise occur.

---

## 🏛️ 3. System Architecture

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

## 📁 4. Repository Structure

```
AgriMitra-AI/
├── public/                     # Static assets (emblem logo, favicon)
│   ├── agrimitra-logo.jpg
│   └── favicon.ico
├── src/                        # Complete Frontend Application
│   ├── components/
│   │   ├── ai/                 # Voice-First Assistant, Kisan Voice Bar & Audio Tour Modal
│   │   │   ├── AIAssistantWidget.jsx
│   │   │   ├── KisanVoiceGuideBar.jsx
│   │   │   └── VoiceTutorialModal.jsx
│   │   ├── auth/               # Mobile OTP digital registration modal
│   │   ├── bidding/            # Stock-market live bidding room & order book
│   │   ├── buyer/              # Buyer prepaid digital wallet interface
│   │   ├── common/             # Settlement tax receipts & modals
│   │   ├── farmer/             # Produce listing creator modal
│   │   ├── layout/             # Header, stock ticker, navigation bar
│   │   ├── market/             # APMC mandi comparison & AI price dashboard
│   │   ├── marketplace/        # Produce marketplace feed & filters
│   │   └── rewards/            # Farm equipment & loyalty credit store
│   ├── context/                # Global React state (AppContext) & multi-tab sync
│   ├── languages/              # 22 Scheduled Indian languages & translation dictionary
│   ├── services/               # Mandi feeds, bidding simulation, AI voice engine
│   ├── App.jsx                 # Root UI coordinator
│   ├── index.css               # Agricultural emerald/harvest design system
│   └── main.jsx
├── backend/                    # Complete Backend Source Code
│   ├── server.js               # Express.js REST API server
│   ├── package.json            # Backend Node.js dependencies
│   └── ai_engine/              # AI/ML Engine & Multi-Agent Workflows
│       ├── models/
│       │   ├── crop_price_predictor.py    # 7-day price forecasting ML model
│       │   ├── multilingual_nlp_agent.py  # 22-language intent & slot classifier
│       │   └── arbitrage_recommender.py   # Spatial price arbitrage algorithm
│       └── agent_workflows/
│           └── bidding_agent_workflow.py  # Autonomous corporate buyer bidding agents
├── database/                   # Database Schemas & Data
│   ├── schema.sql              # PostgreSQL / Neon DDL schema & constraints
│   └── seeds.sql               # Production seeds (mandis, crops, buyers, equipment)
├── prisma/                     # Modern ORM Schema
│   └── schema.prisma
├── data/                       # Datasets & Sources
│   ├── agmarknet_mandi_prices_2024_2026.csv
│   └── DATASET_ATTRIBUTION.md
├── docs/                       # Documentation & Screenshots
│   ├── API_DOCUMENTATION.md    # REST API specification
│   ├── ARCHITECTURE.md         # Architecture documentation
│   └── screenshots/            # UI screenshots & brand assets
│       └── agrimitra-logo.jpg
├── .env.example                # Environment variable configuration template
├── .gitignore                  # Git ignore rules
├── package.json                # Root package configuration
├── requirements.txt            # Python AI/ML dependencies
├── tailwind.config.js          # Tailwind CSS theme config
└── vite.config.js              # Vite bundler configuration
```

---

## ⚡ 5. Setup & Running Locally

### Prerequisites:
- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher)
- **Python** (v3.9 or higher, optional for standalone ML scripts)
- **Git**

### Step 1: Clone the Repository
```bash
git clone https://github.com/Mahalakshmi-Kommaranahalli/AgriMitra-AI.git
cd AgriMitra-AI
```

### Step 2: Install Frontend Dependencies
```bash
npm install
```

### Step 3: Install Backend Dependencies
```bash
cd backend
npm install
cd ..
```

### Step 4: Install Python AI/ML Dependencies (Optional)
```bash
pip install -r requirements.txt
```

### Step 5: Start the Full Stack Application
In your terminal, start the frontend development server:
```bash
npm run dev
```
Open **`http://localhost:5173`** in your browser.

To run the backend REST API:
```bash
cd backend
npm start
```
The REST API will be active at **`http://localhost:5000/api/health`**.

---

## 🌐 6. Multilingual & Voice Support (22 Languages)

AgriMitra AI is architected from the ground up for rural digital inclusion:
- **Primary / Default Language:** English (`en`)
- **2nd Priority Regional Language:** Kannada (`kn` - ಕನ್ನಡ)
- **All 22 Scheduled Indian Languages:**
  `Hindi`, `Telugu`, `Tamil`, `Marathi`, `Bengali`, `Gujarati`, `Malayalam`, `Punjabi`, `Urdu`, `Odia`, `Assamese`, `Maithili`, `Santali`, `Kashmiri`, `Nepali`, `Konkani`, `Sindhi`, `Dogri`, `Manipuri`, `Bodo`, and `Sanskrit`.
- **Integrated Voice Assistant:** Speak queries directly via microphone and receive synthesized spoken responses in regional dialects.

---

## 📊 7. Dataset Sources & Attribution

All market data, commodity prices, and APMC arrivals are attributed to:
- **AGMARKNET Portal** – Directorate of Marketing & Inspection, Ministry of Agriculture & Farmers Welfare, Govt. of India ([agmarknet.gov.in](https://agmarknet.gov.in))
- **Open Government Data (OGD) Platform India** – ([data.gov.in](https://data.gov.in))
- **NCDEX Spot & Derivatives** – National Commodity & Derivatives Exchange ([ncdex.com](https://www.ncdex.com))

For detailed citations and licensing, refer to [`data/DATASET_ATTRIBUTION.md`](data/DATASET_ATTRIBUTION.md).

---

## 📄 8. License

This project is licensed under the **MIT License**.

<p align="center">
  <strong>AgriMitra AI — Empowering Farmers, Enriching Lives 🌱</strong>
</p>
