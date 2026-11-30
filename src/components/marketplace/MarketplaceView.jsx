import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  MapPin, 
  TrendingUp, 
  ArrowRight, 
  Coins, 
  ShieldCheck, 
  Sparkles, 
  Layers, 
  PlusCircle, 
  CheckCircle2,
  Clock,
  Tag,
  Scale
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const MarketplaceView = ({ onOpenNewListing, onOpenBiddingRoom }) => {
  const { 
    listings, 
    userRole, 
    farmerProfile, 
    setSelectedListingId, 
    setActiveTab, 
    t 
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedGrade, setSelectedGrade] = useState('ALL');

  const filteredListings = listings.filter(item => {
    const matchesSearch = item.cropName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.variety.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = selectedGrade === 'ALL' || item.qualityGrade === selectedGrade;
    return matchesSearch && matchesGrade;
  });

  const handleEnterBidding = (listingId) => {
    setSelectedListingId(listingId);
    setActiveTab('BIDDING');
  };

  return (
    <div className="space-y-6 sm:space-y-8 w-full max-w-full overflow-hidden pb-16 sm:pb-0">
      
      {/* Hero Announcement Header */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-900 text-white p-6 sm:p-10 shadow-xl border border-emerald-800/40">
        
        {/* Background ambient pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#4ade80_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center space-x-2 bg-emerald-800/80 border border-emerald-400/30 px-3 py-1 rounded-full text-xs font-semibold text-emerald-200 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{t('freeRegistration')} • {t('noCommission')}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              {t('heroTitle')}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 font-medium max-w-2xl">
              {t('heroSubtitle')}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {userRole === 'FARMER' ? (
                <button
                  onClick={onOpenNewListing}
                  className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-extrabold px-6 py-3 rounded-2xl text-sm shadow-lg shadow-emerald-900/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <PlusCircle className="w-5 h-5" />
                  <span>{t('listProduce')}</span>
                </button>
              ) : (
                <button
                  onClick={() => setActiveTab('BIDDING')}
                  className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold px-6 py-3 rounded-2xl text-sm shadow-lg shadow-amber-900/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <TrendingUp className="w-5 h-5 text-slate-950" />
                  <span>{t('joinBiddingFloor')}</span>
                </button>
              )}

              <button
                onClick={() => setActiveTab('INTELLIGENCE')}
                className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3 rounded-2xl text-sm border border-white/20 transition-all backdrop-blur-sm"
              >
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>{t('navIntelligence')}</span>
              </button>
            </div>
          </div>

          {/* Decorative Logo Emblem on Hero Banner */}
          <div className="hidden lg:flex shrink-0 items-center justify-center">
            <div className="relative p-2 rounded-full bg-gradient-to-tr from-emerald-500/20 via-amber-400/20 to-emerald-400/30 backdrop-blur-md border border-white/20 shadow-2xl">
              <img 
                src="/agrimitra-logo.jpg" 
                alt="AgriMitra Emblem" 
                className="w-40 h-40 xl:w-48 xl:h-48 rounded-full object-cover shadow-inner ring-4 ring-emerald-400/40 hover:scale-105 transition-transform"
              />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-900/90 border border-emerald-400/50 text-emerald-300 text-[10px] xl:text-[11px] font-bold px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
                🌱 Smart Farming • Direct Trading
              </div>
            </div>
          </div>
        </div>

        {/* Quick Highlights Counter */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-white/10 pt-6">
          <div>
            <div className="text-xl sm:text-2xl font-black text-white font-mono">100%</div>
            <div className="text-xs text-emerald-300 font-medium">{t('heroStat1Title')}</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black text-amber-400 font-mono">0%</div>
            <div className="text-xs text-slate-300 font-medium">{t('heroStat2Title')}</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">+14.2%</div>
            <div className="text-xs text-slate-300 font-medium">{t('heroStat3Title')}</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black text-white font-mono">22</div>
            <div className="text-xs text-emerald-300 font-medium">{t('heroStat4Title')}</div>
          </div>
        </div>

      </div>

      {/* Search, Filter & Produce Feed Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Search Bar */}
        <div className="relative flex-1 max-w-lg">
          <Search className="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t('searchProduce')}
            className="w-full pl-11 pr-4 py-3 text-sm rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white shadow-xs font-medium"
          />
        </div>

        {/* Grade Filters */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            Grade:
          </span>
          {['ALL', 'Grade A', 'Grade B', 'Grade C'].map(grade => (
            <button
              key={grade}
              onClick={() => setSelectedGrade(grade)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedGrade === grade
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {grade === 'ALL' ? 'All Grades' : grade}
            </button>
          ))}
        </div>

      </div>

      {/* Produce Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredListings.map(listing => {
          const isClosed = listing.status === 'ACCEPTED';
          const bidsCount = listing.bids ? listing.bids.length : 0;
          const currentBid = listing.currentHighestBid || listing.minPrice;
          const premiumOverFloor = Math.max(0, currentBid - listing.minPrice);

          return (
            <div
              key={listing.id}
              className={`bg-white rounded-3xl border overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col ${
                isClosed
                  ? 'border-slate-200 opacity-90'
                  : 'border-emerald-900/10 hover:border-emerald-400/80 shadow-md'
              }`}
            >
              {/* Crop Image & Badges */}
              <div className="relative h-44 overflow-hidden bg-slate-100">
                <img
                  src={listing.images[0]}
                  alt={listing.cropName}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />

                {/* Status Badge */}
                <div className="absolute top-3 left-3">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-md backdrop-blur-md ${
                    isClosed
                      ? 'bg-slate-900/85 text-emerald-300 border border-emerald-500/40'
                      : 'bg-emerald-900/90 text-white border border-emerald-400/40 flex items-center gap-1.5'
                  }`}>
                    {!isClosed && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>}
                    {isClosed ? 'DEAL FINALIZED' : 'LIVE BIDDING'}
                  </span>
                </div>

                {/* Grade Badge */}
                <div className="absolute top-3 right-3">
                  <span className="bg-white/95 text-emerald-900 px-2 py-0.5 rounded-lg text-xs font-black shadow-md border border-slate-200">
                    {listing.qualityGrade}
                  </span>
                </div>

                {/* Quantity Pill */}
                <div className="absolute bottom-3 left-3 bg-slate-950/80 text-white text-xs px-2.5 py-1 rounded-xl font-bold backdrop-blur-sm border border-white/20">
                  {listing.quantity} Quintals ({(listing.quantity * 0.1).toFixed(1)} MT)
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span className="font-mono text-[11px]">#{listing.id}</span>
                    <span className="flex items-center gap-1 text-slate-600 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                      {listing.location.split(',')[0]}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-slate-900 line-clamp-1">
                    {listing.cropName}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {listing.variety} • Farmer: {listing.farmerName.split(' ')[0]}
                  </p>
                </div>

                {/* Price Matrix */}
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 font-semibold">{t('minPrice')}:</span>
                    <span className="text-xs font-mono font-bold text-slate-700">₹{listing.minPrice}/Qtl</span>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-200/70 pt-1.5">
                    <span className="text-xs font-extrabold text-emerald-900 flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                      {t('currentHighestBid')}:
                    </span>
                    <div className="text-right">
                      <span className="text-base font-black font-mono text-emerald-700">
                        ₹{currentBid}
                      </span>
                      <span className="text-[10px] text-slate-500 font-normal"> /Qtl</span>
                    </div>
                  </div>

                  {premiumOverFloor > 0 && (
                    <div className="text-[10px] font-bold text-emerald-700 text-right">
                      +₹{premiumOverFloor}/Qtl over reserve (+{((premiumOverFloor / listing.minPrice) * 100).toFixed(1)}%)
                    </div>
                  )}
                </div>

                {/* Bids received & CTA */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1 font-semibold text-slate-700">
                      <Scale className="w-3.5 h-3.5 text-amber-600" />
                      {bidsCount} Competitive Bids
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Harvest: {listing.harvestDate}
                    </span>
                  </div>

                  <button
                    onClick={() => handleEnterBidding(listing.id)}
                    className="w-full flex items-center justify-center space-x-1.5 py-2.5 px-4 rounded-xl font-extrabold text-xs transition-all shadow-sm bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-800 hover:to-green-700 text-white hover:scale-[1.01] active:scale-[0.99]"
                  >
                    <span>{t('enterBidding')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
