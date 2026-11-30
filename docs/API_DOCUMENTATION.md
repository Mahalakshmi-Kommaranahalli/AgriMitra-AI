# AgriMitra AI - REST API Documentation

**Base URL:** `http://localhost:5000/api`  
**Authentication:** Bearer Token (JWT) in `Authorization: Bearer <token>` (mock enabled for dev).

---

## 1. System Health
### `GET /health`
Returns the operational health and supported capabilities of the AgriMitra AI trading floor.
- **Response `200 OK`**:
```json
{
  "status": "ONLINE",
  "platform": "AgriMitra AI",
  "version": "2.0.0",
  "architecture": "Farmer-to-Market Direct Trading Floor",
  "languagesSupported": 22,
  "timestamp": "2026-11-30T09:05:00.000Z"
}
```

---

## 2. Authentication & Digital Identity
### `POST /auth/send-otp`
Sends a one-time verification password to the farmer or buyer's mobile number.
- **Request Body:**
```json
{
  "phone": "9876543210"
}
```
- **Response `200 OK`**:
```json
{
  "success": true,
  "message": "OTP sent successfully to +91 9876543210",
  "simulatedOtp": "1234"
}
```

### `POST /auth/verify-otp`
Verifies OTP and issues session profile (100% free registration for farmers with 200 welcome reward points).
- **Request Body:**
```json
{
  "phone": "9876543210",
  "otp": "1234",
  "role": "FARMER",
  "name": "Rameshwar Patil",
  "location": "Bhopal, MP",
  "language": "kn"
}
```
- **Response `200 OK`**:
```json
{
  "success": true,
  "profile": {
    "id": "FARMER-001",
    "name": "Rameshwar Patil",
    "rewardPoints": 200,
    "verified": true
  },
  "token": "mock-jwt-farmer-token"
}
```

---

## 3. Crop Produce Listings
### `GET /listings`
Retrieves available agricultural lots filtered by crop, quality grade, and location.
- **Query Parameters:**
  - `crop`: `WHEAT`, `PADDY`, `ONION`, `ALL`
  - `grade`: `Grade A`, `Grade B`, `Grade C`, `ALL`
  - `location`: string (e.g. `Bhopal`)
- **Response `200 OK`**: Returns array of listings with active order book depth.

### `POST /listings`
Allows farmers to list harvested produce with zero registration fee.
- **Request Body:**
```json
{
  "farmerId": "FARMER-001",
  "cropId": "WHEAT",
  "cropName": "Sharbati Premium Wheat",
  "variety": "Sharbati Gold",
  "quantity": 120,
  "qualityGrade": "Grade A",
  "minPrice": 2850,
  "expectedPrice": 3200,
  "location": "Bhopal, MP"
}
```
- **Response `201 Created`**: Returns new listing record and credits 50 farmer reward points.

---

## 4. Stock-Market Style Live Bidding Room
### `POST /bids/place`
Buyers compete by submitting bids above the current highest bid.
- **Request Body:**
```json
{
  "listingId": "LIST-101",
  "buyerId": "BUYER-ITC",
  "amountPerQuintal": 3120
}
```
- **Response `200 OK`**: Returns updated order book and outbids previous lower bids.

### `POST /bids/:bidId/accept`
Farmer accepts the winning bid, closing the auction and triggering instant wallet settlement.
- **Request Body:**
```json
{
  "listingId": "LIST-101"
}
```
- **Response `200 OK`**:
```json
{
  "success": true,
  "message": "Trade closed and settled successfully! 0% intermediary commission.",
  "transaction": {
    "id": "TXN-8801",
    "totalAmount": 374400,
    "invoiceNumber": "INV-AGRI-2026-9921",
    "status": "SETTLED"
  },
  "pointsAwarded": 374
}
```

---

## 5. Buyer Prepaid Wallet
### `GET /wallet/:buyerId`
Fetches available balance and transaction history.
### `POST /wallet/topup`
Simulates instant digital wallet funding via UPI / NetBanking / Debit Card.
- **Request Body:**
```json
{
  "buyerId": "BUYER-001",
  "amount": 50000,
  "paymentMethod": "UPI"
}
```

---

## 6. Farmer Loyalty Rewards Store
### `GET /rewards/products`
Lists corporate-sponsored equipment and fertilizers with point discount thresholds.
### `POST /rewards/redeem`
Redeems loyalty points to obtain discounted farming tools and machinery.

---

## 7. Multilingual Conversational AI & Mandi Analytics
### `POST /ai/chat`
Processes conversational queries across 22 Indian regional languages.
- **Request Body:**
```json
{
  "query": "ಗೋಧಿಯ ಇಂದಿನ ಮಂಡಿ ದರ ಎಷ್ಟು?",
  "language": "kn"
}
```
### `GET /mandi/forecast/:cropId`
Generates 7-day future price prediction trajectory with confidence interval.

---

## 8. Smart Logistics & Transport Booking
### `GET /logistics/providers`
Retrieves verified agricultural transport providers, rating, and available fleets.
- **Response `200 OK`**:
```json
{
  "success": true,
  "data": [
    {
      "id": "PROV-01",
      "name": "Kisan Express Agro Logistics",
      "rating": 4.9,
      "fleet": 38,
      "hub": "Bhopal / Indore, MP"
    }
  ]
}
```

### `POST /logistics/estimate`
Calculates distance, duration, fuel index, highway tolls, and total freight charge.
- **Request Body:**
```json
{
  "pickup": "Bhopal Rural, MP",
  "destination": "Indore Mega Mandi, MP",
  "vehicleType": "MEDIUM_TRUCK"
}
```
- **Response `200 OK`**:
```json
{
  "success": true,
  "distanceKm": 195,
  "estDurationHours": 4.5,
  "freightCharge": 6260,
  "tollCharges": 280,
  "transitInsurance": 156,
  "totalCost": 6696
}
```

### `POST /logistics/book`
Confirms transport booking and dispatches vehicle with security loading OTP.

### `GET /logistics/track/:bookingId`
Retrieves real-time shipment status, GPS location, and driver contact.
