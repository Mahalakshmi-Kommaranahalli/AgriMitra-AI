/**
 * AgriMitra AI - Enterprise Backend Server
 * Express REST API powering the Direct Farmer-to-Market Trading & Bidding Platform
 */

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// ---------------------------------------------------------
// IN-MEMORY SIMULATION STORE (Mirrors PostgreSQL Database)
// ---------------------------------------------------------

let farmers = [
  {
    id: 'FARMER-001',
    name: 'Rameshwar Patil',
    phone: '+91 9876543210',
    location: 'Bhopal, Madhya Pradesh',
    language: 'kn',
    rewardPoints: 450,
    rating: 4.9,
    verified: true
  }
];

let buyers = [
  {
    id: 'BUYER-001',
    name: 'Suresh Singhania',
    company: 'Agri Agro Logistics Ltd',
    phone: '+91 9822334455',
    gstin: '23AAACI1234F1Z5',
    walletBalance: 145000,
    rating: 4.8,
    verified: true
  }
];

let listings = [
  {
    id: 'LIST-101',
    farmerId: 'FARMER-001',
    farmerName: 'Rameshwar Patil',
    phone: '+91 9876543210',
    location: 'Bhopal, MP',
    cropId: 'WHEAT',
    cropName: 'Sharbati Premium Wheat',
    variety: 'Sharbati Gold Grade-A',
    quantity: 120, // Quintals
    qualityGrade: 'Grade A',
    moisturePercentage: 10.5,
    harvestDate: '2026-11-20',
    minPrice: 2850,
    expectedPrice: 3200,
    currentHighestBid: 3120,
    status: 'ACTIVE',
    listedAt: '2026-11-28T09:00:00Z',
    expiryHoursRemaining: 18,
    images: ['https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80'],
    bids: [
      {
        id: 'BID-901',
        buyerId: 'BUYER-ITC',
        buyerName: 'ITC Choupal Sagar',
        buyerRating: 4.9,
        verifiedBuyer: true,
        amountPerQuintal: 3120,
        totalAmount: 374400,
        timestamp: '10 mins ago',
        status: 'LEADING'
      },
      {
        id: 'BID-902',
        buyerId: 'BUYER-ADANI',
        buyerName: 'Adani Agri Logistics',
        buyerRating: 4.8,
        verifiedBuyer: true,
        amountPerQuintal: 3080,
        totalAmount: 369600,
        timestamp: '25 mins ago',
        status: 'OUTBID'
      }
    ]
  },
  {
    id: 'LIST-102',
    farmerId: 'FARMER-002',
    farmerName: 'Basavaraj Patil',
    phone: '+91 9845112233',
    location: 'Dharwad, Karnataka',
    cropId: 'PADDY',
    cropName: 'Sona Masoori Paddy',
    variety: 'BPT 5204 (Sona Masoori)',
    quantity: 200,
    qualityGrade: 'Grade A',
    moisturePercentage: 11.2,
    harvestDate: '2026-11-22',
    minPrice: 2400,
    expectedPrice: 2750,
    currentHighestBid: 2680,
    status: 'ACTIVE',
    listedAt: '2026-11-29T08:30:00Z',
    expiryHoursRemaining: 24,
    images: ['https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80'],
    bids: [
      {
        id: 'BID-903',
        buyerId: 'BUYER-CARGILL',
        buyerName: 'Cargill India Foods',
        buyerRating: 4.7,
        verifiedBuyer: true,
        amountPerQuintal: 2680,
        totalAmount: 536000,
        timestamp: '5 mins ago',
        status: 'LEADING'
      }
    ]
  }
];

let transactions = [
  {
    id: 'TXN-8801',
    listingId: 'LIST-099',
    cropName: 'Nashik Red Onion',
    quantity: 80,
    unitPrice: 2750,
    totalAmount: 220000,
    farmerName: 'Rameshwar Patil',
    farmerPhone: '+91 9876543210',
    buyerName: 'Reliance Retail Fresh',
    buyerPhone: '+91 9811223344',
    settledAt: '2026-11-28 14:35',
    status: 'SETTLED',
    pointsEarned: 220,
    invoiceNumber: 'INV-AGRI-2026-0088'
  }
];

let walletLedger = [
  {
    id: 'WL-101',
    buyerId: 'BUYER-001',
    type: 'CREDIT',
    amount: 50000,
    description: 'Sandbox Instant Top-up (UPI: s***@okhdfcbank)',
    timestamp: '2026-11-30 11:20',
    balanceAfter: 145000,
    status: 'SUCCESS'
  }
];

let storeProducts = [
  {
    id: 'EQ-01',
    name: 'Mahindra OJA 3140 4WD Smart Tractor',
    category: 'Tractors & Machinery',
    brand: 'Mahindra Farm Equipment',
    mrp: 645000,
    platformOfferPrice: 615000,
    maxPointsRedeemable: 1500,
    pointValueRupees: 10,
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    deliveryDays: '4-7 Days'
  },
  {
    id: 'EQ-02',
    name: 'Jain Precision Drip Irrigation Kit (1 Acre)',
    category: 'Irrigation & Pipes',
    brand: 'Jain Irrigation Systems Ltd',
    mrp: 38000,
    platformOfferPrice: 32500,
    maxPointsRedeemable: 800,
    pointValueRupees: 10,
    image: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    deliveryDays: '3-5 Days'
  },
  {
    id: 'EQ-03',
    name: 'IFFCO Nano Urea Plus & DAP Combo (Pack of 12)',
    category: 'Fertilizers & Nutrients',
    brand: 'IFFCO Official',
    mrp: 3600,
    platformOfferPrice: 3100,
    maxPointsRedeemable: 300,
    pointValueRupees: 10,
    image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    deliveryDays: '2-4 Days'
  }
];

let storeOrders = [];

// ---------------------------------------------------------
// REST API ROUTES
// ---------------------------------------------------------

// Health & System Info
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    platform: 'AgriMitra AI',
    version: '2.0.0',
    architecture: 'Farmer-to-Market Direct Trading Floor',
    languagesSupported: 22,
    timestamp: new Date().toISOString()
  });
});

// 1. Auth & OTP
app.post('/api/auth/send-otp', (req, res) => {
  const { phone } = req.body;
  if (!phone || phone.length < 10) {
    return res.status(400).json({ error: 'Valid 10-digit Indian mobile number is required' });
  }
  res.json({
    success: true,
    message: `OTP sent successfully to +91 ${phone}`,
    simulatedOtp: '1234'
  });
});

app.post('/api/auth/verify-otp', (req, res) => {
  const { phone, otp, role, name, location, company, gstin, language } = req.body;
  if (otp !== '1234') {
    return res.status(400).json({ error: 'Invalid OTP code' });
  }

  if (role === 'FARMER') {
    const existing = farmers.find(f => f.phone.includes(phone));
    if (existing) {
      return res.json({ success: true, profile: existing, token: 'mock-jwt-farmer-token' });
    }
    const newFarmer = {
      id: `FARMER-${Date.now().toString().slice(-4)}`,
      name: name || 'Kisan Bandhu',
      phone: `+91 ${phone}`,
      location: location || 'Karnataka, India',
      language: language || 'en',
      rewardPoints: 200, // 200 points welcome bonus for free registration
      rating: 5.0,
      verified: true
    };
    farmers.push(newFarmer);
    return res.json({ success: true, profile: newFarmer, token: 'mock-jwt-farmer-token' });
  } else {
    const existing = buyers.find(b => b.phone.includes(phone));
    if (existing) {
      return res.json({ success: true, profile: existing, token: 'mock-jwt-buyer-token' });
    }
    const newBuyer = {
      id: `BUYER-${Date.now().toString().slice(-4)}`,
      name: name || 'Commercial Procurements',
      company: company || 'Agri Agro Mills',
      phone: `+91 ${phone}`,
      gstin: gstin || '29AABCB1234F1Z9',
      walletBalance: 100000,
      rating: 5.0,
      verified: true
    };
    buyers.push(newBuyer);
    return res.json({ success: true, profile: newBuyer, token: 'mock-jwt-buyer-token' });
  }
});

// 2. Crop Produce Listings
app.get('/api/listings', (req, res) => {
  const { crop, grade, location } = req.query;
  let result = listings;

  if (crop && crop !== 'ALL') {
    result = result.filter(item => item.cropId.toLowerCase() === crop.toLowerCase());
  }
  if (grade && grade !== 'ALL') {
    result = result.filter(item => item.qualityGrade === grade);
  }
  if (location) {
    result = result.filter(item => item.location.toLowerCase().includes(location.toLowerCase()));
  }

  res.json({ success: true, count: result.length, data: result });
});

app.get('/api/listings/:id', (req, res) => {
  const item = listings.find(l => l.id === req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'Listing not found' });
  }
  res.json({ success: true, data: item });
});

app.post('/api/listings', (req, res) => {
  const { 
    farmerId, 
    cropId, 
    cropName, 
    variety, 
    quantity, 
    qualityGrade, 
    minPrice, 
    expectedPrice, 
    location,
    images 
  } = req.body;

  if (!cropName || !quantity || !minPrice) {
    return res.status(400).json({ error: 'Missing mandatory listing fields' });
  }

  const newListing = {
    id: `LIST-${Date.now().toString().slice(-4)}`,
    farmerId: farmerId || 'FARMER-001',
    farmerName: 'Rameshwar Patil',
    phone: '+91 9876543210',
    location: location || 'Bhopal, MP',
    cropId: cropId || 'WHEAT',
    cropName,
    variety: variety || 'Standard High Yield',
    quantity: Number(quantity),
    qualityGrade: qualityGrade || 'Grade A',
    moisturePercentage: 10.8,
    harvestDate: new Date().toISOString().split('T')[0],
    minPrice: Number(minPrice),
    expectedPrice: Number(expectedPrice || minPrice * 1.1),
    currentHighestBid: Number(minPrice),
    status: 'ACTIVE',
    listedAt: new Date().toISOString(),
    expiryHoursRemaining: 24,
    images: images && images.length ? images : ['https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80'],
    bids: []
  };

  // Award farmer 50 points for listing
  const farmer = farmers.find(f => f.id === newListing.farmerId);
  if (farmer) farmer.rewardPoints += 50;

  listings.unshift(newListing);
  res.status(201).json({ success: true, data: newListing, pointsAwarded: 50 });
});

// 3. Live Stock Bidding
app.post('/api/bids/place', (req, res) => {
  const { listingId, buyerId, amountPerQuintal } = req.body;
  const listing = listings.find(l => l.id === listingId);

  if (!listing) return res.status(404).json({ error: 'Listing lot not found' });
  if (amountPerQuintal <= listing.currentHighestBid) {
    return res.status(400).json({ error: `Bid must be strictly higher than current ₹${listing.currentHighestBid}` });
  }

  const buyer = buyers.find(b => b.id === (buyerId || 'BUYER-001')) || buyers[0];
  const totalAmount = amountPerQuintal * listing.quantity;

  if (buyer.walletBalance < totalAmount) {
    return res.status(400).json({ 
      error: `Insufficient wallet balance (₹${buyer.walletBalance}). Required: ₹${totalAmount}. Please top-up wallet.` 
    });
  }

  // Update existing bids to OUTBID
  listing.bids.forEach(b => b.status = 'OUTBID');

  const newBid = {
    id: `BID-${Date.now().toString().slice(-4)}`,
    buyerId: buyer.id,
    buyerName: buyer.company || buyer.name,
    buyerRating: buyer.rating,
    verifiedBuyer: true,
    amountPerQuintal: Number(amountPerQuintal),
    totalAmount,
    timestamp: 'Just now',
    status: 'LEADING'
  };

  listing.currentHighestBid = Number(amountPerQuintal);
  listing.bids.unshift(newBid);

  res.json({ success: true, bid: newBid, listing });
});

app.post('/api/bids/:bidId/accept', (req, res) => {
  const { listingId } = req.body;
  const listing = listings.find(l => l.id === listingId);
  if (!listing) return res.status(404).json({ error: 'Listing not found' });

  const bid = listing.bids.find(b => b.id === req.params.bidId);
  if (!bid) return res.status(404).json({ error: 'Bid not found' });

  // Close listing
  listing.status = 'SOLD';
  bid.status = 'ACCEPTED';

  // Deduct Buyer Wallet
  const buyer = buyers.find(b => b.id === bid.buyerId) || buyers[0];
  buyer.walletBalance -= bid.totalAmount;

  walletLedger.unshift({
    id: `WL-${Date.now().toString().slice(-4)}`,
    buyerId: buyer.id,
    type: 'DEBIT',
    amount: bid.totalAmount,
    description: `Settlement for Lot #${listing.id} (${listing.cropName})`,
    timestamp: new Date().toLocaleString(),
    balanceAfter: buyer.walletBalance,
    status: 'SUCCESS'
  });

  // Credit Farmer Reward Points (1 point per ₹1,000 transacted)
  const pointsEarned = Math.round(bid.totalAmount / 1000);
  const farmer = farmers.find(f => f.id === listing.farmerId) || farmers[0];
  farmer.rewardPoints += pointsEarned;

  // Record Transaction
  const newTxn = {
    id: `TXN-${Date.now().toString().slice(-4)}`,
    listingId: listing.id,
    cropName: listing.cropName,
    quantity: listing.quantity,
    unitPrice: bid.amountPerQuintal,
    totalAmount: bid.totalAmount,
    farmerName: listing.farmerName,
    farmerPhone: listing.phone,
    buyerName: bid.buyerName,
    buyerPhone: buyer.phone,
    settledAt: new Date().toLocaleString(),
    status: 'SETTLED',
    pointsEarned,
    invoiceNumber: `INV-AGRI-2026-${Date.now().toString().slice(-4)}`
  };

  transactions.unshift(newTxn);

  res.json({
    success: true,
    message: 'Trade closed and settled successfully! 0% intermediary commission.',
    transaction: newTxn,
    pointsAwarded: pointsEarned,
    newWalletBalance: buyer.walletBalance
  });
});

// 4. Buyer Prepaid Wallet
app.get('/api/wallet/:buyerId', (req, res) => {
  const buyer = buyers.find(b => b.id === req.params.buyerId) || buyers[0];
  const history = walletLedger.filter(w => w.buyerId === buyer.id);
  res.json({
    success: true,
    balance: buyer.walletBalance,
    history
  });
});

app.post('/api/wallet/topup', (req, res) => {
  const { buyerId, amount, paymentMethod } = req.body;
  if (!amount || amount <= 0) return res.status(400).json({ error: 'Valid top-up amount required' });

  const buyer = buyers.find(b => b.id === (buyerId || 'BUYER-001')) || buyers[0];
  buyer.walletBalance += Number(amount);

  const entry = {
    id: `WL-${Date.now().toString().slice(-4)}`,
    buyerId: buyer.id,
    type: 'CREDIT',
    amount: Number(amount),
    description: `Prepaid Recharge via ${paymentMethod || 'UPI / NetBanking'}`,
    timestamp: new Date().toLocaleString(),
    balanceAfter: buyer.walletBalance,
    status: 'SUCCESS'
  };

  walletLedger.unshift(entry);
  res.json({ success: true, balance: buyer.walletBalance, entry });
});

// 5. Farmer Rewards & Store
app.get('/api/rewards/balance/:farmerId', (req, res) => {
  const farmer = farmers.find(f => f.id === req.params.farmerId) || farmers[0];
  res.json({ success: true, rewardPoints: farmer.rewardPoints });
});

app.get('/api/rewards/products', (req, res) => {
  res.json({ success: true, data: storeProducts });
});

app.post('/api/rewards/redeem', (req, res) => {
  const { farmerId, productId, pointsToRedeem } = req.body;
  const farmer = farmers.find(f => f.id === (farmerId || 'FARMER-001')) || farmers[0];
  const product = storeProducts.find(p => p.id === productId);

  if (!product) return res.status(404).json({ error: 'Product not found' });
  if (pointsToRedeem > farmer.rewardPoints) {
    return res.status(400).json({ error: 'Insufficient reward points balance' });
  }

  const discountAmount = pointsToRedeem * product.pointValueRupees;
  const finalPrice = Math.max(0, product.platformOfferPrice - discountAmount);

  farmer.rewardPoints -= pointsToRedeem;

  const order = {
    orderId: `ORD-${Date.now().toString().slice(-6)}`,
    farmerId: farmer.id,
    item: product.name,
    pointsRedeemed: pointsToRedeem,
    discountAmount,
    finalPrice,
    orderDate: new Date().toLocaleString(),
    status: 'CONFIRMED',
    estimatedDelivery: '3 to 5 Days'
  };

  storeOrders.unshift(order);
  res.json({ success: true, order, remainingPoints: farmer.rewardPoints });
});

// 6. APMC Mandi Price Intelligence & AI Forecasting
app.get('/api/mandi/prices', (req, res) => {
  res.json({
    success: true,
    ticker: [
      { crop: 'WHEAT', mandi: 'Khanna Mandi, PB', price: 2420, change: '+1.5%', volume: '54,000 Qtl' },
      { crop: 'PADDY', mandi: 'Karnal, HR', price: 4280, change: '+7.8%', volume: '9,850 Qtl' },
      { crop: 'ONION', mandi: 'Lasalgaon, MH', price: 2710, change: '+5.6%', volume: '32,100 Qtl' },
      { crop: 'COTTON', mandi: 'Rajkot, GJ', price: 7380, change: '+3.1%', volume: '6,400 Qtl' },
      { crop: 'SOYBEAN', mandi: 'Indore, MP', price: 4620, change: '-0.8%', volume: '14,200 Qtl' }
    ]
  });
});

app.get('/api/mandi/forecast/:cropId', (req, res) => {
  const cropId = (req.params.cropId || 'WHEAT').toUpperCase();
  res.json({
    cropId,
    confidenceScore: 0.94,
    model: 'LSTM-ARIMA Hybrid APMC Predictor',
    recommendation: 'HOLD / SELL NEXT WEEK - Expected price jump of 8.2% due to festive export procurement.'
  });
});

// 7. Multilingual Conversational AI
app.post('/api/ai/chat', (req, res) => {
  const { query, language } = req.body;
  const lang = language || 'en';

  const responses = {
    kn: `ನಮಸ್ಕಾರ! ಅಗ್ರಿಮಿತ್ರ ಎಐ ಗೆ ಸ್ವಾಗತ. ಇಂದಿನ ಮಂಡಿ ದರಗಳು ಮತ್ತು ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ ವಿವರಗಳು ಲಭ್ಯವಿದೆ. ನೀವು ಉತ್ತಮ ಬೆಲೆಗೆ ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ನೇರವಾಗಿ ಮಾರಾಟ ಮಾಡಬಹುದು.`,
    hi: `नमस्ते किसान भाई! एग्रीमित्र एआई में आपका स्वागत है। गेहूं का आज का उच्चतम बोली भाव ₹3,120/क्विंटल है। आप सीधे कॉर्पोरेट खरीदारों को बेच सकते हैं।`,
    en: `Hello! I am AgriMitra AI. Today's live highest bid for Sharbati Wheat is ₹3,120/Qtl by ITC Choupal Sagar. Direct trade has 0% commission.`
  };

  res.json({
    success: true,
    language: lang,
    reply: responses[lang] || responses['en'],
    intent: 'MARKET_PRICE_QUERY',
    confidence: 0.98
  });
});

// 8. Smart Logistics & Transport Booking
let transportBookings = [
  {
    bookingId: 'TRP-9801',
    providerName: 'Kisan Express Agro Logistics',
    vehicleName: 'Tata 407 Agri Gold',
    vehicleNumber: 'MP-04-AG-7821',
    driverName: 'Santosh Yadav',
    driverPhone: '+91 9826055441',
    pickup: 'Farm Gate, Village Berasia, Bhopal MP',
    destination: 'Indore Mega Mandi, MP',
    cropLot: 'Sharbati Premium Wheat (120 Quintals)',
    distanceKm: 195,
    totalCost: 6890,
    currentStatus: 'IN_TRANSIT',
    eta: 'Today, 4:45 PM',
    progressPercent: 68,
    currentLocation: 'NH-46 Highway, Ashta Bypass (62 km from Indore)',
    otpForLoading: '4821'
  }
];

app.get('/api/logistics/providers', (req, res) => {
  res.json({
    success: true,
    data: [
      { id: 'PROV-01', name: 'Kisan Express Agro Logistics', rating: 4.9, fleet: 38, hub: 'Bhopal / Indore, MP' },
      { id: 'PROV-02', name: 'Karnataka Gramin Freight Transport', rating: 4.85, fleet: 24, hub: 'Dharwad / Bengaluru, KA' },
      { id: 'PROV-03', name: 'Punjab Kisan Goods Carrier', rating: 4.92, fleet: 52, hub: 'Khanna / Ludhiana, PB' },
      { id: 'PROV-04', name: 'Sahyadri Fresh Cold-Chain', rating: 4.88, fleet: 16, hub: 'Nashik / Pune, MH' }
    ]
  });
});

app.post('/api/logistics/estimate', (req, res) => {
  const { pickup, destination, vehicleType } = req.body;
  const rates = {
    MINI_TRUCK: { rate: 18, base: 450, capacityQtl: 20 },
    MEDIUM_TRUCK: { rate: 28, base: 800, capacityQtl: 50 },
    HEAVY_TRUCK: { rate: 45, base: 2200, capacityQtl: 150 },
    REEFER_COLD_CHAIN: { rate: 38, base: 1500, capacityQtl: 80 }
  };
  const v = rates[vehicleType] || rates.MEDIUM_TRUCK;
  const distanceKm = 195; // sample calculated distance
  const freight = v.base + (distanceKm * v.rate);
  const toll = Math.round(distanceKm * 1.4);
  const insurance = Math.round(freight * 0.025);
  const total = freight + toll + insurance;

  res.json({
    success: true,
    distanceKm,
    estDurationHours: 4.5,
    freightCharge: freight,
    tollCharges: toll,
    transitInsurance: insurance,
    totalCost: total
  });
});

app.post('/api/logistics/book', (req, res) => {
  const { providerName, vehicleName, pickup, destination, cropLot, distanceKm, totalCost } = req.body;
  const newBooking = {
    bookingId: `TRP-${Date.now().toString().slice(-4)}`,
    providerName: providerName || 'Kisan Express Agro Logistics',
    vehicleName: vehicleName || 'Tata 407 Agri Gold',
    vehicleNumber: `MP-04-TR-${Math.floor(1000 + Math.random() * 9000)}`,
    driverName: 'Santosh Kumar',
    driverPhone: '+91 9826055441',
    pickup: pickup || 'Farm Gate',
    destination: destination || 'Indore Mega Mandi',
    cropLot: cropLot || 'Agricultural Produce',
    distanceKm: distanceKm || 120,
    totalCost: totalCost || 4500,
    currentStatus: 'BOOKED',
    eta: 'Tomorrow, 11:30 AM',
    progressPercent: 20,
    currentLocation: 'Transporter Assigned at Hub',
    otpForLoading: Math.floor(1000 + Math.random() * 9000).toString()
  };

  transportBookings.unshift(newBooking);
  res.status(201).json({ success: true, booking: newBooking });
});

app.get('/api/logistics/track/:bookingId', (req, res) => {
  const booking = transportBookings.find(b => b.bookingId === req.params.bookingId);
  if (!booking) return res.status(404).json({ error: 'Transport booking not found' });
  res.json({ success: true, booking });
});

// Start Server
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🌾 AgriMitra AI Backend API running on port ${PORT}`);
  console.log(`🔗 REST API: http://localhost:${PORT}/api/health`);
  console.log(`====================================================`);
});
