import React, { useState } from 'react';
import { 
  Truck, 
  MapPin, 
  Navigation, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  PhoneCall, 
  Sparkles, 
  Layers, 
  Calendar, 
  ArrowRight, 
  Filter, 
  Search, 
  AlertCircle,
  TrendingDown,
  Fuel,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { 
  VEHICLE_TYPES, 
  TRANSPORT_PROVIDERS, 
  POPULAR_ROUTES, 
  calculateTransportEstimate 
} from '../../services/logisticsService';

export const SmartLogisticsView = () => {
  const { 
    farmerProfile, 
    buyerProfile, 
    userRole, 
    logisticsBookings, 
    bookVehicle, 
    updateBookingStatus,
    showToast,
    t 
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState('BOOK'); // 'BOOK', 'TRACK', 'PROVIDERS'
  const [selectedCropLot, setSelectedCropLot] = useState('Sharbati Premium Wheat (120 Quintals)');
  const [pickup, setPickup] = useState(farmerProfile.location || 'Bhopal Rural, MP');
  const [destination, setDestination] = useState('Indore Mega Mandi, MP');
  const [selectedVehicleId, setSelectedVehicleId] = useState('MEDIUM_TRUCK');
  const [selectedProviderId, setSelectedProviderId] = useState('PROV-01');
  const [bookingDate, setBookingDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTrackingId, setSelectedTrackingId] = useState(
    logisticsBookings.length > 0 ? logisticsBookings[0].bookingId : null
  );

  // Calculate live dynamic estimate
  const estimate = calculateTransportEstimate(pickup, destination, selectedVehicleId);
  const selectedProvider = TRANSPORT_PROVIDERS.find(p => p.id === selectedProviderId) || TRANSPORT_PROVIDERS[0];
  const selectedVehicle = VEHICLE_TYPES.find(v => v.id === selectedVehicleId) || VEHICLE_TYPES[0];

  const handleConfirmBooking = () => {
    const booking = bookVehicle({
      providerName: selectedProvider.name,
      providerPhone: selectedProvider.phone,
      vehicleName: selectedVehicle.name,
      pickup,
      destination,
      cropLot: selectedCropLot,
      quantityQuintals: selectedVehicle.capacityQuintals,
      distanceKm: estimate.distanceKm,
      totalCost: estimate.totalCost
    });

    setSelectedTrackingId(booking.bookingId);
    setActiveSubTab('TRACK');
  };

  const currentTrackedBooking = logisticsBookings.find(b => b.bookingId === selectedTrackingId) || logisticsBookings[0];

  const advanceTripStage = () => {
    if (!currentTrackedBooking) return;
    const stages = [
      { status: 'BOOKED', progress: 15, location: 'Transporter Assigned at Hub' },
      { status: 'DISPATCHED', progress: 35, location: 'Vehicle En Route to Farm Gate' },
      { status: 'AT_FARM', progress: 55, location: 'Arrived at Farm Gate - Loading Crop' },
      { status: 'IN_TRANSIT', progress: 80, location: 'Highway Transit on NH-46 (Speed: 52 km/h)' },
      { status: 'DELIVERED', progress: 100, location: 'Mandi Gate #2 - Unloaded & Weighed' }
    ];

    const currentIndex = stages.findIndex(s => s.status === currentTrackedBooking.currentStatus);
    const nextStage = stages[(currentIndex + 1) % stages.length];
    updateBookingStatus(
      currentTrackedBooking.bookingId, 
      nextStage.status, 
      nextStage.progress, 
      nextStage.location
    );
    showToast(`📍 Tracking Updated: ${nextStage.status} - ${nextStage.location}`, 'info');
  };

  return (
    <div className="space-y-6 sm:space-y-8 w-full max-w-full overflow-hidden pb-16 sm:pb-8">

      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 text-white p-6 sm:p-10 shadow-xl border border-emerald-800/40">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center space-x-2 bg-emerald-800/80 border border-emerald-400/30 px-3 py-1 rounded-full text-xs font-semibold text-emerald-200 backdrop-blur-sm">
            <Truck className="w-3.5 h-3.5 text-amber-300" />
            <span>Farm-Gate to Mandi Direct Transport • GPS Verified • 0% Middleman Charges</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            Smart Logistics & <span className="text-emerald-400">Transport Booking</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-medium max-w-2xl">
            Find nearby agricultural transport providers, compare live freight charges per quintal, estimate transit distance, book vehicles, and track shipments in real time.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              onClick={() => setActiveSubTab('BOOK')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                activeSubTab === 'BOOK'
                  ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg'
                  : 'bg-white/10 hover:bg-white/20 text-slate-200'
              }`}
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Route & Book Transport</span>
            </button>

            <button
              onClick={() => setActiveSubTab('TRACK')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer relative ${
                activeSubTab === 'TRACK'
                  ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg'
                  : 'bg-white/10 hover:bg-white/20 text-slate-200'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>Live Delivery Tracking ({logisticsBookings.length})</span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
            </button>

            <button
              onClick={() => setActiveSubTab('PROVIDERS')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                activeSubTab === 'PROVIDERS'
                  ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg'
                  : 'bg-white/10 hover:bg-white/20 text-slate-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Transport Fleet ({TRANSPORT_PROVIDERS.length})</span>
            </button>
          </div>
        </div>

        {/* Quick Highlights Counter */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-white/10 pt-5">
          <div>
            <div className="text-xl sm:text-2xl font-black text-white font-mono">130+</div>
            <div className="text-xs text-emerald-300 font-medium">Verified Mandi Fleets</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black text-amber-400 font-mono">₹18/km</div>
            <div className="text-xs text-slate-300 font-medium">Starting Farm Rate</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">100%</div>
            <div className="text-xs text-slate-300 font-medium">Live GPS Tracking</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black text-white font-mono">₹5 Lakh</div>
            <div className="text-xs text-emerald-300 font-medium">Transit Insurance Free</div>
          </div>
        </div>
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* SUB-TAB 1: ROUTE ESTIMATOR & VEHICLE BOOKING                     */}
      {/* ----------------------------------------------------------------- */}
      {activeSubTab === 'BOOK' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          
          {/* Left Form: Route & Distance Estimator */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="bg-white p-5 sm:p-7 rounded-3xl border border-slate-200 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                    📍
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      1. Route & Distance Estimator
                    </h3>
                    <p className="text-xs text-slate-500">
                      Calculate delivery distance, toll charges, and transit duration
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  Direct Mandi Route
                </span>
              </div>

              {/* Crop Lot Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Produce Lot to Transport
                </label>
                <select
                  value={selectedCropLot}
                  onChange={(e) => setSelectedCropLot(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Sharbati Premium Wheat (120 Quintals)">Sharbati Premium Wheat - 120 Qtl (Bhopal MP)</option>
                  <option value="Sona Masoori Paddy (200 Quintals)">Sona Masoori Paddy - 200 Qtl (Dharwad KA)</option>
                  <option value="Nashik Red Onion (150 Quintals)">Nashik Red Onion - 150 Qtl (Lasalgaon MH)</option>
                  <option value="Raw Cotton Shankar-6 (80 Quintals)">Raw Cotton Shankar-6 - 80 Qtl (Rajkot GJ)</option>
                </select>
              </div>

              {/* Pickup & Destination Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    Pickup (Farm Gate)
                  </label>
                  <input
                    type="text"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    placeholder="e.g. Village Berasia, Bhopal MP"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <Navigation className="w-3.5 h-3.5 text-amber-600" />
                    Destination Mandi / Warehouse
                  </label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. Indore Mega Mandi, MP"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Popular Routes Quick Buttons */}
              <div>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                  Popular Agricultural Mandi Corridors:
                </span>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_ROUTES.slice(0, 4).map((r, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setPickup(r.from);
                        setDestination(r.to);
                      }}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 transition-colors cursor-pointer"
                    >
                      {r.to.split(' ')[0]} ({r.distanceKm} km)
                    </button>
                  ))}
                </div>
              </div>

              {/* Estimated Route Metrics Card */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-emerald-950 text-white flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
                    Calculated Transit Distance
                  </div>
                  <div className="text-2xl font-black font-mono">
                    {estimate.distanceKm} <span className="text-sm font-normal text-slate-300">km</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-[10px] text-slate-300 font-bold uppercase tracking-wider">
                    Est. Duration
                  </div>
                  <div className="text-lg font-bold text-amber-300 font-mono">
                    ~{estimate.estHours} hrs
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
                    Road Toll Est.
                  </div>
                  <div className="text-lg font-bold text-white font-mono">
                    ₹{estimate.tollCharges}
                  </div>
                </div>
              </div>

            </div>

            {/* Vehicle Selection Grid */}
            <div className="bg-white p-5 sm:p-7 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-base font-extrabold text-slate-900">
                  2. Choose Vehicle by Crop Weight
                </h3>
                <span className="text-xs text-slate-500 font-medium">Compare payload & rate per km</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {VEHICLE_TYPES.map((v) => {
                  const isSelected = selectedVehicleId === v.id;
                  return (
                    <div
                      key={v.id}
                      onClick={() => setSelectedVehicleId(v.id)}
                      className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer relative ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50/70 shadow-md ring-2 ring-emerald-400/20'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="text-xs font-black text-slate-900 leading-snug">{v.name}</div>
                          <div className="text-[10px] font-bold text-emerald-700">{v.category}</div>
                        </div>
                        <span className="text-xs font-black font-mono text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded-md">
                          ₹{v.ratePerKm}/km
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-600 pt-2 border-t border-slate-200/60 font-medium">
                        <span>Max Capacity: <strong className="text-slate-900">{v.capacityQuintals} Qtl ({v.capacityTonnes}T)</strong></span>
                        <span>Base: ₹{v.baseFare}</span>
                      </div>
                      
                      <div className="text-[10px] text-slate-500 italic mt-1.5 leading-tight">
                        {v.suitableFor}
                      </div>

                      {isSelected && (
                        <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">
                          ✓
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Panel: Transporter Selection, Fare Breakdown & Book Action */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Transporter Fleet Selection */}
            <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <span>3. Select Verified Transporter</span>
              </h3>

              <div className="space-y-2.5">
                {TRANSPORT_PROVIDERS.map((prov) => {
                  const isSelected = selectedProviderId === prov.id;
                  return (
                    <div
                      key={prov.id}
                      onClick={() => setSelectedProviderId(prov.id)}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50/90 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900">{prov.name}</span>
                        <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
                          ⭐ {prov.rating}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-2">
                        <span>{prov.hubCity}</span>
                        <span>•</span>
                        <span>{prov.tripsCompleted} Trips</span>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                          ✓ GPS Verified
                        </span>
                        <span className="text-[9px] bg-sky-100 text-sky-800 font-bold px-1.5 py-0.5 rounded">
                          ✓ ₹5L Insurance
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Transparent Fare Breakdown Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-lg space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Fare Summary Breakdown
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  0% Hidden Fee
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Base Freight ({selectedVehicle.name})</span>
                  <span className="font-semibold text-slate-900">₹{selectedVehicle.baseFare}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Distance Run ({estimate.distanceKm} km × ₹{selectedVehicle.ratePerKm})</span>
                  <span className="font-semibold text-slate-900">₹{estimate.distanceKm * selectedVehicle.ratePerKm}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>National Highway Tolls & State Entry</span>
                  <span className="font-semibold text-slate-900">₹{estimate.tollCharges}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Agricultural Cargo Transit Insurance (2.5%)</span>
                  <span className="font-semibold text-emerald-700">₹{estimate.transitInsurance}</span>
                </div>
                
                <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                  <div>
                    <span className="text-sm font-black text-slate-900 block">Total Freight Cost</span>
                    <span className="text-[10px] text-slate-400">Guaranteed farm-gate to mandi delivery</span>
                  </div>
                  <span className="text-2xl font-black text-emerald-800 font-mono">
                    ₹{estimate.totalCost.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Payment & Booking CTA */}
              <button
                onClick={handleConfirmBooking}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-extrabold text-sm shadow-xl shadow-emerald-700/20 transition-all hover:scale-102 active:scale-98 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Truck className="w-4 h-4" />
                <span>Confirm & Book Transport</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[10px] text-center text-slate-400 font-medium">
                🔒 Protected by AgriMitra Escrow. Transporter receives payment only upon successful weighing and unloading at the Mandi.
              </p>
            </div>

          </div>

        </div>
      )}

      {/* ----------------------------------------------------------------- */}
      {/* SUB-TAB 2: LIVE SHIPMENT TRACKING                                */}
      {/* ----------------------------------------------------------------- */}
      {activeSubTab === 'TRACK' && (
        <div className="space-y-6">
          
          {/* Active Bookings List Selector */}
          <div className="flex items-center space-x-2 overflow-x-auto scrollbar-none pb-1">
            {logisticsBookings.map((b) => (
              <button
                key={b.bookingId}
                onClick={() => setSelectedTrackingId(b.bookingId)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center space-x-2 border ${
                  selectedTrackingId === b.bookingId
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Truck className={`w-3.5 h-3.5 ${b.currentStatus === 'DELIVERED' ? 'text-emerald-400' : 'text-amber-400'}`} />
                <span>Trip #{b.bookingId}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-black ${
                  b.currentStatus === 'DELIVERED' ? 'bg-emerald-800 text-white' : 'bg-amber-500 text-slate-950'
                }`}>
                  {b.currentStatus}
                </span>
              </button>
            ))}
          </div>

          {currentTrackedBooking ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
              
              {/* Tracking Header */}
              <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider">
                      Trip Order #{currentTrackedBooking.bookingId}
                    </span>
                    <span className="bg-white/10 text-slate-200 text-[10px] px-2 py-0.5 rounded-full font-mono">
                      GPS Active
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                    {currentTrackedBooking.cropLot}
                  </h2>
                  <p className="text-xs text-slate-300">
                    Carrier: {currentTrackedBooking.providerName} • {currentTrackedBooking.vehicleName} ({currentTrackedBooking.vehicleNumber})
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  {/* Simulate Stage Button for demonstration */}
                  <button
                    onClick={advanceTripStage}
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center space-x-1.5 cursor-pointer"
                    title="Simulate vehicle moving to next delivery milestone"
                  >
                    <span>Simulate GPS Move</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={`tel:${currentTrackedBooking.driverPhone}`}
                    className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1"
                  >
                    <PhoneCall className="w-4 h-4 text-emerald-400" />
                    <span className="hidden sm:inline">Call Driver</span>
                  </a>
                </div>
              </div>

              {/* Live Status Progress Bar */}
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Visual Milestones */}
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
                    <span>Current Delivery Progress</span>
                    <span className="font-mono text-emerald-700 text-sm font-black">
                      {currentTrackedBooking.progressPercent}% Completed
                    </span>
                  </div>
                  
                  {/* Progress Line */}
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-green-600 h-full rounded-full transition-all duration-700 ease-out"
                      style={{ width: `${currentTrackedBooking.progressPercent}%` }}
                    ></div>
                  </div>

                  {/* 5 Milestone Badges */}
                  <div className="grid grid-cols-5 gap-1 text-center mt-3">
                    {[
                      { label: 'Booked', status: 'BOOKED' },
                      { label: 'Dispatched', status: 'DISPATCHED' },
                      { label: 'At Farm Gate', status: 'AT_FARM' },
                      { label: 'In Transit', status: 'IN_TRANSIT' },
                      { label: 'Delivered', status: 'DELIVERED' }
                    ].map((step, idx) => {
                      const isPastOrCurrent = currentTrackedBooking.progressPercent >= ((idx + 1) * 20 - 5);
                      return (
                        <div key={idx} className="flex flex-col items-center">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold mb-1 transition-colors ${
                            isPastOrCurrent
                              ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                              : 'bg-slate-200 text-slate-500'
                          }`}>
                            {idx + 1}
                          </div>
                          <span className={`text-[10px] font-semibold leading-tight ${
                            isPastOrCurrent ? 'text-slate-900 font-bold' : 'text-slate-400'
                          }`}>
                            {step.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Driver & Shipment Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                  
                  {/* Driver Card */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      Assigned Driver & Vehicle
                    </span>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-sm">
                        👨‍✈️
                      </div>
                      <div>
                        <div className="text-xs font-black text-slate-900">{currentTrackedBooking.driverName}</div>
                        <div className="text-[11px] text-slate-500">{currentTrackedBooking.driverPhone}</div>
                        <div className="text-[10px] font-bold text-amber-600">⭐ {currentTrackedBooking.driverRating} Rating</div>
                      </div>
                    </div>
                    <div className="text-xs font-mono font-bold text-slate-800 bg-white p-1.5 rounded-lg border border-slate-200 text-center">
                      Plate: {currentTrackedBooking.vehicleNumber}
                    </div>
                  </div>

                  {/* Route & ETA Card */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      Estimated Delivery & Location
                    </span>
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-emerald-600" />
                      <span>ETA: {currentTrackedBooking.eta}</span>
                    </div>
                    <div className="text-xs text-slate-600 leading-snug">
                      <strong>Current Location:</strong><br />
                      {currentTrackedBooking.currentLocation}
                    </div>
                    <div className="text-[10px] text-emerald-700 font-bold bg-emerald-50 p-1.5 rounded-lg border border-emerald-200">
                      Total Route: {currentTrackedBooking.distanceKm} km
                    </div>
                  </div>

                  {/* Security OTP & Freight Card */}
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800">
                      Loading Verification & Freight
                    </span>
                    <div>
                      <div className="text-[10px] text-slate-500 font-bold uppercase">Loading Security OTP:</div>
                      <div className="text-xl font-black font-mono tracking-widest text-emerald-900">
                        {currentTrackedBooking.otpForLoading}
                      </div>
                      <span className="text-[9px] text-slate-400">Share with driver upon farm loading</span>
                    </div>
                    <div className="pt-1 flex justify-between items-baseline border-t border-emerald-200/60">
                      <span className="text-xs font-bold text-slate-700">Total Freight Paid:</span>
                      <span className="text-base font-black text-emerald-800 font-mono">
                        ₹{currentTrackedBooking.totalCost.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 p-8">
              <Truck className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">No Active Transport Bookings</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-4">
                You haven't booked any vehicle yet. Go to Route & Book Transport to find nearby transporters.
              </p>
              <button
                onClick={() => setActiveSubTab('BOOK')}
                className="px-4 py-2 bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm"
              >
                Book a Vehicle Now
              </button>
            </div>
          )}

        </div>
      )}

      {/* ----------------------------------------------------------------- */}
      {/* SUB-TAB 3: VERIFIED FLEET TRANSPORTERS DIRECTORY                  */}
      {/* ----------------------------------------------------------------- */}
      {activeSubTab === 'PROVIDERS' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {TRANSPORT_PROVIDERS.map((prov) => (
              <div 
                key={prov.id}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-xl font-bold">
                      🚚
                    </div>
                    <div>
                      <h4 className="text-base font-extrabold text-slate-900">{prov.name}</h4>
                      <p className="text-xs text-slate-500 font-medium">Hub: {prov.hubCity}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200">
                      ⭐ {prov.rating}
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-1">{prov.tripsCompleted} successful trips</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Available Fleet</span>
                    <strong className="text-slate-900">{prov.fleetCount} GPS Vehicles</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Direct Hotline</span>
                    <strong className="text-emerald-700">{prov.phone}</strong>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md font-semibold">
                    ✓ Verified Carrier
                  </span>
                  <span className="text-[10px] bg-sky-50 text-sky-800 border border-sky-200 px-2 py-0.5 rounded-md font-semibold">
                    ✓ Full Transit Insurance Included
                  </span>
                  <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-md font-semibold">
                    ✓ Real-time Telematics
                  </span>
                </div>

                <button
                  onClick={() => {
                    setSelectedProviderId(prov.id);
                    setActiveSubTab('BOOK');
                  }}
                  className="w-full py-2.5 bg-slate-900 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  Book with {prov.name.split(' ')[0]}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
