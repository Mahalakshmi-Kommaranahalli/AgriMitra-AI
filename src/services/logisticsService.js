// Smart Logistics and Transport Booking Service
// Connects farmers & buyers with verified agricultural transport providers

export const VEHICLE_TYPES = [
  {
    id: 'MINI_TRUCK',
    name: 'Mahindra Bolero Maxi Truck',
    category: 'Small Farm Pickup (LCV)',
    capacityQuintals: 20, // 2 Tonnes
    capacityTonnes: 2.0,
    ratePerKm: 18,
    baseFare: 450,
    suitableFor: 'Vegetables, Onion, Local Mandi Runs (< 100 km)',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'MEDIUM_TRUCK',
    name: 'Tata 407 Agri Gold / Eicher Pro',
    category: 'Medium Capacity Hauler',
    capacityQuintals: 50, // 5 Tonnes
    capacityTonnes: 5.0,
    ratePerKm: 28,
    baseFare: 800,
    suitableFor: 'Wheat, Paddy, Grain Sacks, District Mandi (< 300 km)',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'HEAVY_TRUCK',
    name: 'Ashok Leyland Ecomet 12-Wheeler',
    category: 'Heavy Inter-State Freighter',
    capacityQuintals: 150, // 15 Tonnes
    capacityTonnes: 15.0,
    ratePerKm: 45,
    baseFare: 2200,
    suitableFor: 'Bulk Grain Harvests, Corporate Mill Haulage (300 - 1500 km)',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'REEFER_COLD_CHAIN',
    name: 'Rivigo Agro Cold-Chain Reefer',
    category: 'Temperature-Controlled Reefer (0°C to 15°C)',
    capacityQuintals: 80, // 8 Tonnes
    capacityTonnes: 8.0,
    ratePerKm: 38,
    baseFare: 1500,
    suitableFor: 'Tomatoes, Grapes, Perishable Fruits, Dairy Milk',
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=500&q=80'
  }
];

export const TRANSPORT_PROVIDERS = [
  {
    id: 'PROV-01',
    name: 'Kisan Express Agro Logistics',
    hubCity: 'Bhopal / Indore, MP',
    rating: 4.9,
    tripsCompleted: 1420,
    fleetCount: 38,
    verifiedGPS: true,
    transitInsuranceIncluded: true,
    phone: '+91 9826011223',
    vehiclesSupported: ['MINI_TRUCK', 'MEDIUM_TRUCK', 'HEAVY_TRUCK']
  },
  {
    id: 'PROV-02',
    name: 'Karnataka Gramin Freight Transport',
    hubCity: 'Hubballi / Dharwad / Bengaluru, KA',
    rating: 4.85,
    tripsCompleted: 980,
    fleetCount: 24,
    verifiedGPS: true,
    transitInsuranceIncluded: true,
    phone: '+91 9845099887',
    vehiclesSupported: ['MINI_TRUCK', 'MEDIUM_TRUCK', 'REEFER_COLD_CHAIN']
  },
  {
    id: 'PROV-03',
    name: 'Punjab Kisan Goods Carrier',
    hubCity: 'Khanna / Ludhiana, PB',
    rating: 4.92,
    tripsCompleted: 2150,
    fleetCount: 52,
    verifiedGPS: true,
    transitInsuranceIncluded: true,
    phone: '+91 9815044556',
    vehiclesSupported: ['MEDIUM_TRUCK', 'HEAVY_TRUCK']
  },
  {
    id: 'PROV-04',
    name: 'Sahyadri Fresh Cold-Chain Transport',
    hubCity: 'Nashik / Pune, MH',
    rating: 4.88,
    tripsCompleted: 830,
    fleetCount: 16,
    verifiedGPS: true,
    transitInsuranceIncluded: true,
    phone: '+91 9422033445',
    vehiclesSupported: ['REEFER_COLD_CHAIN', 'MINI_TRUCK']
  }
];

export const POPULAR_ROUTES = [
  { from: 'Bhopal Rural, MP', to: 'Indore Mega Mandi, MP', distanceKm: 195, estHours: 4.5, tollCharges: 280 },
  { from: 'Bhopal Rural, MP', to: 'Bhopal Local APMC Mandi, MP', distanceKm: 22, estHours: 0.8, tollCharges: 0 },
  { from: 'Bhopal Rural, MP', to: 'Vashi APMC Navi Mumbai, MH', distanceKm: 780, estHours: 16.0, tollCharges: 1150 },
  { from: 'Dharwad, Karnataka', to: 'Yeshwanthpur APMC Bengaluru, KA', distanceKm: 425, estHours: 7.5, tollCharges: 520 },
  { from: 'Dharwad, Karnataka', to: 'Hubballi Cotton Market, KA', distanceKm: 25, estHours: 0.9, tollCharges: 0 },
  { from: 'Lasalgaon, Nashik, MH', to: 'Azadpur Mandi Delhi, DL', distanceKm: 1180, estHours: 22.0, tollCharges: 1850 },
  { from: 'Khanna, Punjab', to: 'Karnal Grain Mandi, HR', distanceKm: 160, estHours: 3.2, tollCharges: 210 }
];

export const calculateTransportEstimate = (pickup, destination, vehicleId) => {
  const vehicle = VEHICLE_TYPES.find(v => v.id === vehicleId) || VEHICLE_TYPES[0];
  
  // Find route match or default distance
  const matchedRoute = POPULAR_ROUTES.find(r => 
    (pickup.toLowerCase().includes(r.from.toLowerCase().split(' ')[0]) && destination.toLowerCase().includes(r.to.toLowerCase().split(' ')[0])) ||
    (r.to.toLowerCase().includes(destination.toLowerCase().split(' ')[0]))
  );

  const distanceKm = matchedRoute ? matchedRoute.distanceKm : 120; // default 120km
  const estHours = matchedRoute ? matchedRoute.estHours : Math.round((distanceKm / 45) * 10) / 10;
  const tollCharges = matchedRoute ? matchedRoute.tollCharges : Math.round(distanceKm * 1.2);

  const freightCharge = vehicle.baseFare + (distanceKm * vehicle.ratePerKm);
  const transitInsurance = Math.round(freightCharge * 0.025); // 2.5% optional transit insurance
  const totalCost = freightCharge + tollCharges + transitInsurance;

  return {
    vehicle,
    distanceKm,
    estHours,
    freightCharge,
    tollCharges,
    transitInsurance,
    totalCost,
    dieselFuelIndex: '₹92.40 / L (Normal)',
    carbonOffsetKg: Math.round(distanceKm * 0.42)
  };
};

export const INITIAL_BOOKINGS = [
  {
    bookingId: 'TRP-9801',
    providerName: 'Kisan Express Agro Logistics',
    providerPhone: '+91 9826011223',
    vehicleName: 'Tata 407 Agri Gold',
    vehicleNumber: 'MP-04-AG-7821',
    driverName: 'Santosh Yadav',
    driverPhone: '+91 9826055441',
    driverRating: 4.9,
    pickup: 'Farm Gate, Village Berasia, Bhopal MP',
    destination: 'Indore Mega Mandi, MP',
    cropLot: 'Sharbati Premium Wheat (120 Quintals)',
    quantityQuintals: 120,
    distanceKm: 195,
    totalCost: 6890,
    paymentStatus: 'PAID_ESCROW',
    currentStatus: 'IN_TRANSIT', // BOOKED, DISPATCHED, AT_FARM, IN_TRANSIT, DELIVERED
    bookedAt: '2026-11-30 09:30',
    eta: 'Today, 4:45 PM',
    progressPercent: 68,
    currentLocation: 'NH-46 Highway, Ashta Bypass (62 km from Indore)',
    otpForLoading: '4821'
  },
  {
    bookingId: 'TRP-9802',
    providerName: 'Karnataka Gramin Freight Transport',
    providerPhone: '+91 9845099887',
    vehicleName: 'Mahindra Bolero Maxi Truck',
    vehicleNumber: 'KA-25-EA-4120',
    driverName: 'Manjunath Gowda',
    driverPhone: '+91 9845177889',
    driverRating: 4.8,
    pickup: 'Kalyan Farm, Dharwad Rural, KA',
    destination: 'Hubballi APMC Mandi, KA',
    cropLot: 'Sona Masoori Paddy (50 Quintals)',
    quantityQuintals: 50,
    distanceKm: 25,
    totalCost: 1150,
    paymentStatus: 'PAID_ESCROW',
    currentStatus: 'DELIVERED',
    bookedAt: '2026-11-29 11:15',
    eta: 'Delivered at 2:30 PM',
    progressPercent: 100,
    currentLocation: 'Hubballi Mandi Gate #3 (Unloaded)',
    otpForLoading: '9102'
  }
];
