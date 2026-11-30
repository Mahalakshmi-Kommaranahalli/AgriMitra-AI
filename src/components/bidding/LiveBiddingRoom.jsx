import React, { useState } from 'react';
import { 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Award, 
  Building2, 
  ShieldCheck, 
  Zap, 
  ArrowUpRight, 
  Wallet, 
  Layers, 
  User, 
  Scale, 
  AlertCircle,
  FileText,
  RotateCw
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export const LiveBiddingRoom = ({ onOpenWallet }) => {
  const { 
    listings, 
    selectedListingId, 
    setSelectedListingId, 
    userRole, 
    placeBid, 
    acceptBid, 
    rejectBid, 
    buyerProfile, 
    farmerProfile, 
    t, 
    setViewingReceipt,
    isLiveSimActive,
    setIsLiveSimActive
  } = useApp();

  const currentListing = listings.find(l => l.id === selectedListingId) || listings[0];
  const bids = currentListing ? (currentListing.bids || []) : [];
  const sortedBids = [...bids].sort((a, b) => b.bidPrice - a.bidPrice);
  const highestBid = sortedBids.length > 0 ? sortedBids[0].bidPrice : currentListing.minPrice;

  // Bid input state
  const [customBidPrice, setCustomBidPrice] = useState((highestBid + 20).toString());
  const [deliveryTerms, setDeliveryTerms] = useState('Ex-Farm Gate Pickup (Buyer bears logistics)');
  const [bidError, setBidError] = useState('');

  // Handle quick increment
  const handleQuickIncrement = (delta) => {
    const newPrice = highestBid + delta;
    setCustomBidPrice(newPrice.toString());
    setBidError('');
  };

  const handlePlaceBidSubmit = (e) => {
    e.preventDefault();
    setBidError('');

    const numericPrice = Number(customBidPrice);
    if (numericPrice <= highestBid) {
      setBidError(`Bid must be strictly higher than current highest bid of ₹${highestBid}/Qtl.`);
      return;
    }

    const res = placeBid(currentListing.id, numericPrice, deliveryTerms);
    if (!res.success) {
      setBidError(res.error);
    } else {
      setCustomBidPrice((numericPrice + 20).toString());
    }
  };

  // Prepare chart data from bids
  const chartData = [
    { name: 'Reserve', price: currentListing.minPrice },
    ...sortedBids.slice().reverse().map((b, idx) => ({
      name: b.buyerName.split(' ')[0],
      price: b.bidPrice
    })),
    { name: 'Expected', price: currentListing.expectedPrice }
  ];

  const isClosed = currentListing.status === 'ACCEPTED';

  return (
    <div className="space-y-6 w-full max-w-full overflow-hidden pb-16 sm:pb-0">

      {/* Select Active Crop Listing Ribbon */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0 flex items-center gap-1">
          <Layers className="w-3.5 h-3.5 text-emerald-700" />
          Active Listings:
        </span>
        {listings.map(item => (
          <button
            key={item.id}
            onClick={() => {
              setSelectedListingId(item.id);
              setCustomBidPrice(((item.currentHighestBid || item.minPrice) + 20).toString());
              setBidError('');
            }}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
              selectedListingId === item.id
                ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20 ring-2 ring-emerald-500/30'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-300'
            }`}
          >
            <span>{item.cropName.split('(')[0]}</span>
            <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
              selectedListingId === item.id ? 'bg-emerald-800 text-emerald-200' : 'bg-slate-100 text-slate-600'
            }`}>
              ₹{item.currentHighestBid || item.minPrice}
            </span>
            {item.status === 'ACCEPTED' && (
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            )}
          </button>
        ))}
      </div>

      {/* Main Stock-Trading Hall Card */}
      <div className="bg-white rounded-3xl border border-emerald-900/10 shadow-xl overflow-hidden">
        
        {/* Trading Header Banner */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white relative">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            <div className="flex items-start space-x-4">
              <img 
                src={currentListing.images[0]} 
                alt={currentListing.cropName}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-emerald-500/40 shadow-lg"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                    isClosed
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse'
                  }`}>
                    {isClosed ? 'DEAL SETTLED & CLOSED' : '🔴 LIVE BIDDING IN PROGRESS'}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Lot #{currentListing.id}</span>
                </div>
                
                <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
                  {currentListing.cropName} <span className="text-emerald-400 font-light text-base">({currentListing.variety})</span>
                </h1>
                
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mt-1">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-emerald-400" />
                    <strong>Farmer:</strong> {currentListing.farmerName}
                  </span>
                  <span>•</span>
                  <span><strong>Location:</strong> {currentListing.location}</span>
                  <span>•</span>
                  <span className="bg-emerald-900/60 text-emerald-300 px-2 py-0.5 rounded font-bold border border-emerald-500/30">
                    {currentListing.qualityGrade}
                  </span>
                </div>
              </div>
            </div>

            {/* Live Financial Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white/5 p-3.5 rounded-2xl border border-white/10 backdrop-blur-sm">
              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">Lot Quantity</div>
                <div className="text-base sm:text-lg font-black text-white font-mono">
                  {currentListing.quantity} Qtl
                </div>
                <div className="text-[10px] text-slate-400">({(currentListing.quantity * 0.1).toFixed(1)} MT)</div>
              </div>

              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">Floor Price</div>
                <div className="text-base sm:text-lg font-black text-slate-300 font-mono">
                  ₹{currentListing.minPrice}
                </div>
                <div className="text-[10px] text-slate-400">Min Acceptable</div>
              </div>

              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">Expected Target</div>
                <div className="text-base sm:text-lg font-black text-amber-300 font-mono">
                  ₹{currentListing.expectedPrice}
                </div>
                <div className="text-[10px] text-amber-400/80">Farmer Target</div>
              </div>

              <div className="bg-emerald-950/80 p-2 rounded-xl border border-emerald-500/40">
                <div className="text-[10px] text-emerald-300 uppercase tracking-wider font-bold">Highest Bid</div>
                <div className="text-lg sm:text-xl font-black text-emerald-400 font-mono">
                  ₹{highestBid}
                </div>
                <div className="text-[10px] text-emerald-300 font-semibold">
                  +₹{highestBid - currentListing.minPrice} over floor
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Live Deal Settled Announcement Banner */}
        {isClosed && (
          <div className="p-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white flex flex-col sm:flex-row items-center justify-between gap-3 px-6 shadow-inner">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-6 h-6 text-emerald-200 shrink-0" />
              <div>
                <h3 className="font-extrabold text-sm sm:text-base">
                  Deal Finalized with {currentListing.acceptedBid?.buyerName}!
                </h3>
                <p className="text-xs text-emerald-100">
                  Accepted at <strong>₹{currentListing.acceptedBid?.bidPrice}/Qtl</strong> • Total Deal Value: <strong>₹{currentListing.acceptedBid?.totalAmount.toLocaleString('en-IN')}</strong>. Payment released from Buyer Prepaid Wallet.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                // View receipt
                const txn = {
                  id: `TXN-AGRI-${currentListing.id}`,
                  listingId: currentListing.id,
                  cropName: currentListing.cropName,
                  variety: currentListing.variety,
                  farmerName: currentListing.farmerName,
                  farmerPhone: currentListing.phone,
                  farmerLocation: currentListing.location,
                  buyerName: currentListing.acceptedBid?.buyerName || 'Verified Corporate Buyer',
                  buyerCompany: currentListing.acceptedBid?.company || 'Agri Logistics Ltd',
                  quantity: currentListing.quantity,
                  unit: 'Quintal',
                  finalPricePerUnit: currentListing.acceptedBid?.bidPrice,
                  totalAmount: currentListing.acceptedBid?.totalAmount,
                  settlementDate: new Date().toLocaleString(),
                  status: 'SETTLED',
                  pointsEarned: 850,
                  paymentMode: 'Buyer Prepaid Wallet (Instant Escrow Settlement)',
                  receiptHash: `SHA256:7b92f44109acde127`,
                  deliveryTerms: currentListing.acceptedBid?.deliveryTerms || 'Ex-Farm Gate Direct Pickup',
                  weightSlipNo: `WS-MANDI-7721`
                };
                setViewingReceipt(txn);
              }}
              className="flex items-center space-x-1.5 px-4 py-2 bg-white text-emerald-900 rounded-xl text-xs font-black shadow-md hover:bg-emerald-50 transition-colors shrink-0"
            >
              <FileText className="w-4 h-4 text-emerald-700" />
              <span>{t('digitalReceipt')}</span>
            </button>
          </div>
        )}

        {/* Stock Market Layout: Order Book (Left) & Chart + Bid Placement (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          
          {/* Order Book Depth Ladder (7 Cols) */}
          <div className="lg:col-span-7 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></span>
                  {t('liveOrderBook')}
                </h3>
                <p className="text-xs text-slate-500">
                  Real-time competitive bids placed by verified corporate buyers & traders
                </p>
              </div>

              {/* Simulation switch button */}
              <button
                onClick={() => setIsLiveSimActive(!isLiveSimActive)}
                className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${
                  isLiveSimActive
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-slate-100 text-slate-600 border-slate-300'
                }`}
                title="Toggle automated simulation of competing bids"
              >
                <RotateCw className={`w-3.5 h-3.5 ${isLiveSimActive ? 'animate-spin text-emerald-600' : ''}`} />
                <span>Simulated Competitors: {isLiveSimActive ? 'ACTIVE' : 'PAUSED'}</span>
              </button>
            </div>

            {/* Bids List */}
            {sortedBids.length === 0 ? (
              <div className="text-center py-12 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 p-6">
                <Scale className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <h4 className="font-bold text-slate-700 text-sm">No bids placed yet</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  Verified buyers will compete here. Minimum opening bid starts at ₹{currentListing.minPrice}/Qtl.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {sortedBids.map((bid, index) => {
                  const isTopBid = index === 0 && !isClosed;
                  const isAccepted = bid.status === 'ACCEPTED';
                  const isRejected = bid.status === 'REJECTED';

                  return (
                    <div
                      key={bid.bidId}
                      className={`p-4 rounded-2xl border transition-all ${
                        isAccepted
                          ? 'bg-emerald-50 border-emerald-500 shadow-md ring-2 ring-emerald-500/30'
                          : isTopBid
                          ? 'bg-white border-emerald-500/80 shadow-md ring-1 ring-emerald-500/20'
                          : 'bg-slate-50/70 border-slate-200'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        
                        {/* Buyer Info */}
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                              isTopBid ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                            }`}>
                              #{index + 1}
                            </span>
                            <span className="font-extrabold text-sm text-slate-900">{bid.buyerName}</span>
                            {bid.verified && (
                              <ShieldCheck className="w-4 h-4 text-emerald-600" title="Verified Corporate Buyer" />
                            )}
                            <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono">
                              ⭐ {bid.buyerRating}
                            </span>
                          </div>

                          <div className="text-xs text-slate-600 flex items-center gap-2">
                            <Building2 className="w-3.5 h-3.5 text-slate-400" />
                            <span>{bid.company}</span>
                            <span>•</span>
                            <span className="text-slate-400 font-mono text-[11px]">{bid.timestamp}</span>
                          </div>

                          <div className="text-xs text-slate-500 font-medium">
                            <strong>Terms:</strong> {bid.deliveryTerms}
                          </div>
                        </div>

                        {/* Bid Amount & Actions */}
                        <div className="flex items-center justify-between sm:justify-end space-x-4 border-t sm:border-t-0 pt-2 sm:pt-0">
                          
                          <div className="text-right">
                            <div className="text-base sm:text-lg font-black font-mono text-emerald-800">
                              ₹{bid.bidPrice.toLocaleString('en-IN')}{' '}
                              <span className="text-xs font-semibold text-slate-500">/Qtl</span>
                            </div>
                            <div className="text-xs font-bold text-slate-600 font-mono">
                              Total: ₹{bid.totalAmount.toLocaleString('en-IN')}
                            </div>
                            {isTopBid && (
                              <span className="inline-block text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded uppercase mt-0.5">
                                Current Leader
                              </span>
                            )}
                          </div>

                          {/* Farmer Decision Buttons */}
                          {userRole === 'FARMER' && !isClosed && (
                            <div className="flex items-center space-x-1.5">
                              <button
                                onClick={() => acceptBid(currentListing.id, bid.bidId)}
                                className="flex items-center space-x-1 px-3 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-md transition-all hover:scale-105 active:scale-95"
                                title="Accept this bid and finalize transaction immediately"
                              >
                                <CheckCircle className="w-3.5 h-3.5" />
                                <span>{t('acceptBid')}</span>
                              </button>
                              <button
                                onClick={() => rejectBid(currentListing.id, bid.bidId)}
                                className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                                title="Decline this offer"
                              >
                                <XCircle className="w-4 h-4" />
                              </button>
                            </div>
                          )}

                          {isAccepted && (
                            <div className="px-3 py-1.5 bg-emerald-100 text-emerald-800 font-extrabold text-xs rounded-xl flex items-center gap-1 border border-emerald-300">
                              <CheckCircle className="w-4 h-4 text-emerald-600" />
                              <span>DEAL ACCEPTED</span>
                            </div>
                          )}

                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Price Discovery Comparison Tip */}
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl flex items-start space-x-3 text-xs text-emerald-950">
              <Zap className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <strong>Direct Price Discovery Advantage:</strong> In traditional mandis, commission agents take 4% to 8% cut plus handling deductions. On AgriMitra AI, farmers receive 100% of the accepted bid price directly with zero commission fee!
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Stock Ladder Chart & Bid Submission Form (5 Cols) */}
          <div className="lg:col-span-5 p-6 bg-slate-50/50 space-y-6">
            
            {/* Price Ladder Visualization */}
            <div>
              <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>{t('historicalTrend')}</span>
                <span className="text-[11px] text-emerald-700 font-mono font-bold">Ladder Depth</span>
              </h4>

              <div className="h-44 bg-white p-2 rounded-2xl border border-slate-200 shadow-inner">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="bidGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#15803d" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#15803d" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748b' }} domain={['dataMin - 100', 'dataMax + 100']} />
                    <Tooltip 
                      formatter={(val) => [`₹${val}/Qtl`, 'Price']}
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '11px', border: 'none' }}
                    />
                    <Area type="monotone" dataKey="price" stroke="#15803d" strokeWidth={2.5} fillOpacity={1} fill="url(#bidGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Place Bid Section (Available for Buyers or anyone testing the bidding flow) */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                  <ArrowUpRight className="w-4 h-4 text-emerald-700" />
                  <span>{t('placeBid')}</span>
                </h4>
                <span className="text-[11px] text-slate-500 font-medium">
                  Min Tick: +₹10/Qtl
                </span>
              </div>

              {isClosed ? (
                <div className="text-center py-6 text-slate-400 text-xs">
                  This auction is closed because the farmer accepted a winning bid.
                </div>
              ) : (
                <form onSubmit={handlePlaceBidSubmit} className="space-y-3">
                  
                  {/* Quick increment buttons */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1.5">
                      Quick Increment:
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[10, 25, 50, 100].map(inc => (
                        <button
                          type="button"
                          key={inc}
                          onClick={() => handleQuickIncrement(inc)}
                          className="py-1.5 px-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 rounded-lg text-xs font-bold font-mono transition-colors"
                        >
                          +₹{inc}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bid Price Input */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                      {t('bidAmount')}
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-slate-500 font-bold">₹</span>
                      <input
                        type="number"
                        value={customBidPrice}
                        onChange={(e) => {
                          setCustomBidPrice(e.target.value);
                          setBidError('');
                        }}
                        className="w-full pl-8 pr-16 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-mono font-bold"
                        required
                      />
                      <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-semibold">
                        / Quintal
                      </span>
                    </div>
                  </div>

                  {/* Delivery terms */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                      Logistics & Delivery Terms
                    </label>
                    <select
                      value={deliveryTerms}
                      onChange={(e) => setDeliveryTerms(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                    >
                      <option value="Ex-Farm Gate Pickup (Buyer bears logistics)">Ex-Farm Gate Pickup (Buyer bears logistics)</option>
                      <option value="Nearest APMC Mandi Delivery (Farmer delivers to local yard)">Nearest APMC Mandi Delivery (Farmer delivers to yard)</option>
                      <option value="Direct Mill / Warehouse Delivery with 2% transport allowance">Direct Warehouse Delivery with 2% allowance</option>
                    </select>
                  </div>

                  {/* Financial Calculations */}
                  <div className="p-3 bg-slate-50 rounded-xl space-y-1 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Total Lot Value:</span>
                      <span className="font-mono font-bold text-slate-900">
                        ₹{(Number(customBidPrice || 0) * currentListing.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Buyer Prepaid Wallet:</span>
                      <span className="font-mono font-semibold text-emerald-700">
                        ₹{buyerProfile.walletBalance.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Error Alert */}
                  {bidError && (
                    <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{bidError}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white rounded-xl text-xs font-bold shadow-md transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center space-x-1.5"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                    <span>Submit Live Competitive Bid</span>
                  </button>

                  <p className="text-[10px] text-slate-400 text-center">
                    Note: Bidding requires sufficient prepaid wallet balance for settlement guarantee.
                  </p>
                </form>
              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
