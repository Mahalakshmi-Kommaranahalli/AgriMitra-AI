# Dataset Attribution & Data Sources

The **AgriMitra AI** platform incorporates authentic agricultural market datasets and commodity price benchmarks provided by the following public and government repositories:

---

### 1. AGMARKNET (Agricultural Marketing Information Network)
- **Source Authority:** Directorate of Marketing & Inspection (DMI), Ministry of Agriculture and Farmers Welfare, Government of India.
- **Portal:** [https://agmarknet.gov.in](https://agmarknet.gov.in)
- **Data Attributes Used:** Daily APMC wholesale market arrivals, minimum price, maximum price, and modal price (₹/Quintal) across 2,800+ APMC mandis nationwide.
- **Commodities Analyzed:** Sharbati Wheat, Basmati/Sona Masoori Paddy, Nashik Red Onion, Table Tomato, Raw Cotton (Shankar-6), Yellow Soybean, Black Mustard, and Sugarcane.
- **License / Terms:** Open Government Data (OGD) Platform India - National Data Sharing and Accessibility Policy (NDSAP).

---

### 2. Open Government Data (OGD) Platform India
- **Source Authority:** Government of India (`data.gov.in`)
- **Portal:** [https://data.gov.in](https://data.gov.in)
- **Data Attributes Used:** Historical Mandi Arrivals and Prices from 2020 through 2026.
- **Usage:** Used as historical ground truth training data for the LSTM-ARIMA Hybrid Crop Price Forecasting Engine.

---

### 3. NCDEX (National Commodity and Derivatives Exchange)
- **Portal:** [https://www.ncdex.com](https://www.ncdex.com)
- **Usage:** Real-time spot commodity ticker feeds and derivative price discovery indices displayed on the rolling live stock ticker.

---

### 4. Language Corpus & Phonetics
- **Constitution of India (Eighth Schedule):** All 22 Scheduled Indian Languages: Assamese, Bengali, Bodo, Dogri, Gujarati, Hindi, Kannada, Kashmiri, Konkani, Maithili, Malayalam, Manipuri, Marathi, Nepali, Odia, Punjabi, Sanskrit, Santali, Sindhi, Tamil, Telugu, and Urdu.
- **Speech Synthesis:** Web Speech API standard phonetic profiles (`kn-IN`, `hi-IN`, `en-IN`, `te-IN`, `ta-IN`, `mr-IN`, etc.).
