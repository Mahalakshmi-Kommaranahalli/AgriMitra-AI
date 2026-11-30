// Stock Market-Style Live Bidding Engine for Agricultural Produce

export const INITIAL_PRODUCE_LISTINGS = [
  {
    id: 'LIST-101',
    farmerId: 'FARM-8821',
    farmerName: 'Rameshwar Patel (रामेश्वर पटेल)',
    phone: '+91 98765 43210',
    location: 'Sehore, Madhya Pradesh',
    cropId: 'crop_wheat',
    cropName: 'Wheat (गेहूं)',
    variety: 'Sharbati Premium Gold',
    quantity: 150, // Quintals
    qualityGrade: 'Grade A',
    harvestDate: '2026-11-20',
    minPrice: 2400, // per quintal
    expectedPrice: 2650,
    currentHighestBid: 2620,
    status: 'ACTIVE', // ACTIVE, ACCEPTED, REJECTED, EXPIRED
    listedAt: '2026-11-29T10:30:00Z',
    expiryHoursRemaining: 6,
    images: [
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80'
    ],
    bids: [
      {
        bidId: 'BID-901',
        buyerId: 'BUYER-01',
        buyerName: 'ITC e-Choupal Procurement',
        company: 'ITC Agri Business Division',
        bidPrice: 2620,
        quantity: 150,
        totalAmount: 393000,
        timestamp: '11:42 AM',
        deliveryTerms: 'Ex-Farm Gate Pickup (Buyer bears transport)',
        status: 'LEADING',
        buyerRating: 4.9,
        verified: true
      },
      {
        bidId: 'BID-902',
        buyerId: 'BUYER-02',
        buyerName: 'Adani Wilmar Commodities',
        company: 'Adani Wilmar Ltd',
        bidPrice: 2580,
        quantity: 150,
        totalAmount: 387000,
        timestamp: '11:28 AM',
        deliveryTerms: 'Nearest APMC Mandi Delivery',
        status: 'OUTBID',
        buyerRating: 4.8,
        verified: true
      },
      {
        bidId: 'BID-903',
        buyerId: 'BUYER-03',
        buyerName: 'Kargil Grain Exports',
        company: 'Cargill India',
        bidPrice: 2520,
        quantity: 150,
        totalAmount: 378000,
        timestamp: '11:10 AM',
        deliveryTerms: 'Ex-Farm Gate Pickup',
        status: 'OUTBID',
        buyerRating: 4.7,
        verified: true
      }
    ]
  },
  {
    id: 'LIST-102',
    farmerId: 'FARM-3319',
    farmerName: 'Gurpreet Singh Mann (ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ)',
    phone: '+91 94123 78901',
    location: 'Ludhiana, Punjab',
    cropId: 'crop_paddy',
    cropName: 'Basmati Paddy (1121)',
    variety: 'Pusa Basmati 1121 Super',
    quantity: 220,
    qualityGrade: 'Grade A',
    harvestDate: '2026-11-25',
    minPrice: 4000,
    expectedPrice: 4350,
    currentHighestBid: 4280,
    status: 'ACTIVE',
    listedAt: '2026-11-30T08:00:00Z',
    expiryHoursRemaining: 18,
    images: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80'
    ],
    bids: [
      {
        bidId: 'BID-904',
        buyerId: 'BUYER-04',
        buyerName: 'KRBL Ltd (India Gate Rice)',
        company: 'KRBL Food Exporters',
        bidPrice: 4280,
        quantity: 220,
        totalAmount: 941600,
        timestamp: '11:35 AM',
        deliveryTerms: 'Mill delivery with moisture allowance < 12%',
        status: 'LEADING',
        buyerRating: 5.0,
        verified: true
      },
      {
        bidId: 'BID-905',
        buyerId: 'BUYER-05',
        buyerName: 'Kohinoor Specialty Foods',
        company: 'Kohinoor Foods',
        bidPrice: 4200,
        quantity: 220,
        totalAmount: 924000,
        timestamp: '10:55 AM',
        deliveryTerms: 'Ex-Farm Gate Pickup',
        status: 'OUTBID',
        buyerRating: 4.6,
        verified: true
      }
    ]
  },
  {
    id: 'LIST-103',
    farmerId: 'FARM-5502',
    farmerName: 'Dattatray Shinde (दत्तात्रय शिंदे)',
    phone: '+91 98220 54321',
    location: 'Nashik, Maharashtra',
    cropId: 'crop_onion',
    cropName: 'Nashik Red Onion (कांदा)',
    variety: 'Garwa Winter Crop',
    quantity: 180,
    qualityGrade: 'Grade A',
    harvestDate: '2026-11-26',
    minPrice: 2450,
    expectedPrice: 2750,
    currentHighestBid: 2710,
    status: 'ACTIVE',
    listedAt: '2026-11-29T14:15:00Z',
    expiryHoursRemaining: 4,
    images: [
      'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=600&q=80'
    ],
    bids: [
      {
        bidId: 'BID-906',
        buyerId: 'BUYER-06',
        buyerName: 'Reliance Retail Fresh Agro',
        company: 'Reliance Retail Ltd',
        bidPrice: 2710,
        quantity: 180,
        totalAmount: 487800,
        timestamp: '11:50 AM',
        deliveryTerms: 'Direct Collection Center, Nashik',
        status: 'LEADING',
        buyerRating: 4.9,
        verified: true
      },
      {
        bidId: 'BID-907',
        buyerId: 'BUYER-07',
        buyerName: 'Mother Dairy Safal',
        company: 'Safal Fruits & Veggies',
        bidPrice: 2660,
        quantity: 180,
        totalAmount: 478800,
        timestamp: '11:15 AM',
        deliveryTerms: 'Cold chain transit included',
        status: 'OUTBID',
        buyerRating: 4.8,
        verified: true
      }
    ]
  },
  {
    id: 'LIST-104',
    farmerId: 'FARM-7741',
    farmerName: 'Venkat Reddy (వెంకట్ రెడ్డి)',
    phone: '+91 98480 12345',
    location: 'Guntur, Andhra Pradesh',
    cropId: 'crop_cotton',
    cropName: 'Raw Cotton (పత్తి)',
    variety: 'Bt Cotton Shankar-6 Long Staple',
    quantity: 100,
    qualityGrade: 'Grade A',
    harvestDate: '2026-11-28',
    minPrice: 7100,
    expectedPrice: 7450,
    currentHighestBid: 7380,
    status: 'ACTIVE',
    listedAt: '2026-11-30T07:45:00Z',
    expiryHoursRemaining: 24,
    images: [
      'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?auto=format&fit=crop&w=600&q=80'
    ],
    bids: [
      {
        bidId: 'BID-908',
        buyerId: 'BUYER-08',
        buyerName: 'Vardhman Textiles Ginning',
        company: 'Vardhman Group',
        bidPrice: 7380,
        quantity: 100,
        totalAmount: 738000,
        timestamp: '11:20 AM',
        deliveryTerms: 'Factory Gate Delivery Guntur',
        status: 'LEADING',
        buyerRating: 4.9,
        verified: true
      }
    ]
  }
];

// Simulated corporate and wholesale buyers who actively place competing bids
export const MARKET_COMPETITORS = [
  { name: 'ITC e-Choupal Sourcing', company: 'ITC Agri Business', rating: 4.9 },
  { name: 'Adani Wilmar Commodities', company: 'Adani Wilmar', rating: 4.8 },
  { name: 'Reliance Fresh Direct', company: 'Reliance Retail', rating: 4.9 },
  { name: 'Cargill India Procurement', company: 'Cargill Agritech', rating: 4.7 },
  { name: 'Patanjali Organic Sourcing', company: 'Patanjali Agro', rating: 4.6 },
  { name: 'NAFED State Partner', company: 'NAFED Co-op', rating: 4.8 },
  { name: 'Olam Agro India', company: 'Olam International', rating: 4.9 },
  { name: 'BigBasket Wholesale Hub', company: 'Innovative Retail', rating: 4.8 }
];

// Calculation of reward points for transactions
export const calculateRewardPoints = (tradeAmount, grade = 'Grade A') => {
  // Base completion points: 200
  // 1 point for every ₹500 of trade value
  const valuePoints = Math.floor(tradeAmount / 500);
  const qualityBonus = grade.includes('Grade A') ? 50 : 25;
  return 200 + valuePoints + qualityBonus;
};
