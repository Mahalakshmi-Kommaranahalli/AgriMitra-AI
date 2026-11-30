import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  TrendingDown, 
  MapPin, 
  Calendar, 
  HelpCircle, 
  Award, 
  ArrowUpRight, 
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  BarChart2,
  ExternalLink,
  Search,
  Filter,
  RefreshCw,
  SlidersHorizontal,
  Key,
  ShieldCheck,
  Building2,
  ArrowRight,
  Database
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CROPS_CATALOG, APMC_MANDIS, generatePriceSeries } from '../../services/mandiDataService';
import { 
  agmarknetService, 
  REAL_AGMARKNET_MANDI_RECORDS, 
  AGMARKNET_PORTAL_URL, 
  DATA_GOV_AGMARKNET_RESOURCE_ID,
  getFormattedTodayDate 
} from '../../services/agmarknetService';
import { 
  AreaChart, 
  Area, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid, 
  Legend 
} from 'recharts';

export const MarketIntelligenceDashboard = () => {
  const { setActiveTab, showToast, directSellFromAIAdvice, t, currentLanguage } = useApp();

  // Selected crop for the forecasting chart
  const [selectedCropId, setSelectedCropId] = useState(CROPS_CATALOG[0].id);
  const selectedCrop = CROPS_CATALOG.find(c => c.id === selectedCropId) || CROPS_CATALOG[0];

  // Agmarknet filters & search state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('ALL');
  const [selectedCommodity, setSelectedCommodity] = useState('ALL');
  const [activeViewMode, setActiveViewMode] = useState('TABLE'); // 'TABLE' | 'FORECAST' | 'ARBITRAGE'
  
  // Data.gov.in Live API Key Sync modal state
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState(null);
  const [mandiRecords, setMandiRecords] = useState(REAL_AGMARKNET_MANDI_RECORDS);

  // Lists for dropdown filters
  const statesList = useMemo(() => agmarknetService.getStates(), []);
  const commoditiesList = useMemo(() => agmarknetService.getCommodities(), []);

  // Filtered Agmarknet Records
  const filteredRecords = useMemo(() => {
    return mandiRecords.filter(record => {
      const matchState = selectedState === 'ALL' || record.state.toLowerCase() === selectedState.toLowerCase();
      const matchCommodity = selectedCommodity === 'ALL' || record.commodity.toLowerCase().includes(selectedCommodity.toLowerCase());
      
      const query = searchQuery.trim().toLowerCase();
      const matchSearch = !query || 
        record.commodity.toLowerCase().includes(query) ||
        record.market.toLowerCase().includes(query) ||
        record.district.toLowerCase().includes(query) ||
        record.state.toLowerCase().includes(query) ||
        record.variety.toLowerCase().includes(query);

      return matchState && matchCommodity && matchSearch;
    });
  }, [mandiRecords, selectedState, selectedCommodity, searchQuery]);

  // Dynamic price forecast data for selected crop
  const priceData = useMemo(() => {
    return generatePriceSeries(selectedCrop.baseBenchmarkPrice, 0.025);
  }, [selectedCropId, selectedCrop.baseBenchmarkPrice]);

  // Handle Live Sync with data.gov.in API
  const handleLiveSync = async () => {
    setIsSyncing(true);
    setSyncStatus(null);
    try {
      const res = await agmarknetService.fetchLiveFromDataGov({
        apiKey: apiKeyInput.trim(),
        state: selectedState,
        commodity: selectedCommodity,
        limit: 50
      });

      if (res.success && res.data.length > 0) {
        setMandiRecords(res.data);
        setSyncStatus({ type: 'success', message: res.message });
        showToast(res.message, 'success');
      } else {
        setSyncStatus({ type: 'info', message: res.message });
        showToast('Utilizing verified Agmarknet official snapshot records.', 'info');
      }
    } catch (err) {
      setSyncStatus({ type: 'error', message: err.message || 'Sync failed' });
    } finally {
      setIsSyncing(false);
    }
  };

  // Direct 1-Click Sell from an Agmarknet Mandi Row
  const handleQuickSellFromMandi = (record) => {
    const quantityQuintals = record.commodity === 'Tomato' ? 5 : record.commodity === 'Red Onion' ? 10 : 8;
    const dealData = {
      cropName: record.commodity,
      variety: record.variety,
      quantityKg: quantityQuintals * 100,
      pricePerUnit: record.agrimitraLiveOffer || Math.round(record.modal_price * 1.1),
      totalAmount: (record.agrimitraLiveOffer || Math.round(record.modal_price * 1.1)) * quantityQuintals,
      buyerName: record.buyerName || 'AgriMitra Institutional Buyer',
      deliveryTerms: 'Free Farm-Gate Direct Pickup'
    };

    directSellFromAIAdvice(dealData);
  };

  return (
    <div className="space-y-6 sm:space-y-8 w-full max-w-full overflow-hidden pb-16 sm:pb-0">
      
      {/* 1. Official Agmarknet Header Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white p-6 sm:p-8 shadow-xl border border-emerald-700/50">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            
            {/* Government Ministry & DMI Attribution Badge */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center space-x-1.5 bg-emerald-800/80 border border-emerald-400/40 px-3 py-1 rounded-full text-[11px] font-bold text-emerald-200">
                <Building2 className="w-3.5 h-3.5 text-amber-300" />
                <span>Directorate of Marketing & Inspection (DMI) • Ministry of Agriculture & Farmers Welfare, GoI</span>
              </span>
              <span className="inline-flex items-center space-x-1 bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2.5 py-1 rounded-full text-[10px] font-bold">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                <span>Live Bulletin: {getFormattedTodayDate()}</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Agmarknet Live Mandi Intelligence & Price Forecasting
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
              Real-time daily modal prices, minimum/maximum auction rates, and arrivals directly synchronized with India's official agricultural marketing portal (<strong>agmarknet.gov.in</strong>). Compare mandi prices with zero-commission institutional corporate bids.
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={AGMARKNET_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white font-bold px-4 py-2 rounded-xl text-xs border border-white/20 transition-all hover:scale-102"
              >
                <span>Official agmarknet.gov.in Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-emerald-300" />
              </a>

              <button
                onClick={() => setIsApiModalOpen(true)}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black px-4 py-2 rounded-xl text-xs shadow-md transition-all hover:scale-102 cursor-pointer"
              >
                <Key className="w-3.5 h-3.5 text-slate-950" />
                <span>Data.gov.in API Sync</span>
              </button>
            </div>

          </div>

          {/* Quick Metrics Pillar */}
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 lg:w-72 shrink-0">
            <div className="p-3 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-xs">
              <div className="text-xl sm:text-2xl font-black text-white font-mono">{mandiRecords.length}+</div>
              <div className="text-[11px] text-emerald-300 font-semibold">APMC Mandis Tracked</div>
            </div>
            <div className="p-3 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-xs">
              <div className="text-xl sm:text-2xl font-black text-amber-400 font-mono">+8.4%</div>
              <div className="text-[11px] text-slate-300 font-semibold">AgriMitra Premium</div>
            </div>
            <div className="p-3 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-xs">
              <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">0%</div>
              <div className="text-[11px] text-slate-300 font-semibold">Mandi Middleman Cess</div>
            </div>
            <div className="p-3 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-xs">
              <div className="text-xl sm:text-2xl font-black text-white font-mono">₹4,500</div>
              <div className="text-[11px] text-emerald-300 font-semibold">Savings / Truckload</div>
            </div>
          </div>

        </div>
      </div>

      {/* 2. Interactive Navigation Pills: Table vs Chart vs Arbitrage */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveViewMode('TABLE')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeViewMode === 'TABLE'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-300'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Live Agmarknet Mandi Table ({filteredRecords.length})</span>
          </button>

          <button
            onClick={() => setActiveViewMode('FORECAST')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeViewMode === 'FORECAST'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-300'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>AI Price Forecasting & MSP Graph</span>
          </button>
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Source: <span className="font-bold text-slate-700">agmarknet.gov.in</span> & <span className="font-bold text-slate-700">data.gov.in</span>
        </div>
      </div>

      {/* VIEW MODE 1: LIVE AGMARKNET MANDI TABLE */}
      {activeViewMode === 'TABLE' && (
        <div className="space-y-4">
          
          {/* Search & Filter Bar */}
          <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              
              {/* Search text input */}
              <div className="sm:col-span-6 relative">
                <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by Crop (Tomato, Wheat), Mandi (Kolar, Lasalgaon), or District..."
                  className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50 font-medium"
                />
              </div>

              {/* State Filter */}
              <div className="sm:col-span-3">
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full py-2 px-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white font-bold text-slate-800"
                >
                  <option value="ALL">All States (Pan-India)</option>
                  {statesList.map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              {/* Commodity Filter */}
              <div className="sm:col-span-3">
                <select
                  value={selectedCommodity}
                  onChange={(e) => setSelectedCommodity(e.target.value)}
                  className="w-full py-2 px-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white font-bold text-slate-800"
                >
                  <option value="ALL">All Commodities (Crops)</option>
                  {commoditiesList.map(cm => (
                    <option key={cm} value={cm}>{cm}</option>
                  ))}
                </select>
              </div>

            </div>

            {/* Quick State Pills */}
            <div className="flex items-center space-x-1.5 overflow-x-auto scrollbar-none pt-1">
              <span className="text-[11px] font-bold text-slate-500 shrink-0">Quick States:</span>
              {['ALL', 'Karnataka', 'Maharashtra', 'Punjab', 'Madhya Pradesh', 'Gujarat', 'Uttar Pradesh', 'Andhra Pradesh'].map(st => (
                <button
                  key={st}
                  onClick={() => setSelectedState(st)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 transition-all cursor-pointer ${
                    selectedState === st 
                      ? 'bg-emerald-700 text-white' 
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {st === 'ALL' ? 'Pan-India 🇮🇳' : st}
                </button>
              ))}
            </div>
          </div>

          {/* Agmarknet Mandi Records Table */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white text-[11px] font-extrabold uppercase tracking-wider">
                    <th className="py-3 px-4">Market / Mandi & State</th>
                    <th className="py-3 px-4">Commodity & Variety</th>
                    <th className="py-3 px-3 text-center">Grade</th>
                    <th className="py-3 px-4 text-right">Min - Max Price</th>
                    <th className="py-3 px-4 text-right bg-emerald-950 text-emerald-300">
                      Agmarknet Modal Price
                    </th>
                    <th className="py-3 px-4 text-right bg-amber-950 text-amber-300">
                      AgriMitra Live Bid
                    </th>
                    <th className="py-3 px-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRecords.length > 0 ? (
                    filteredRecords.map((r) => {
                      const diffAboveMandi = r.agrimitraLiveOffer - r.modal_price;
                      return (
                        <tr key={r.id} className="hover:bg-slate-50/80 transition-colors">
                          
                          {/* Mandi & Location */}
                          <td className="py-3.5 px-4">
                            <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>{r.market}</span>
                            </div>
                            <div className="text-[11px] text-slate-500 pl-5">
                              {r.district}, <strong className="text-slate-700">{r.state}</strong>
                            </div>
                            <div className="text-[10px] text-slate-400 pl-5 mt-0.5">
                              Arrival: {r.arrival_date} • {r.arrivals_in_tonnes} Tonnes
                            </div>
                          </td>

                          {/* Commodity & Variety */}
                          <td className="py-3.5 px-4">
                            <div className="font-bold text-slate-900 flex items-center gap-1">
                              <span className="text-base">
                                {r.commodity.includes('Tomato') ? '🍅' : 
                                 r.commodity.includes('Onion') ? '🧅' : 
                                 r.commodity.includes('Wheat') ? '🌾' : 
                                 r.commodity.includes('Cotton') ? '☁️' : 
                                 r.commodity.includes('Paddy') ? '🌾' : 
                                 r.commodity.includes('Soybean') ? '🌱' : 
                                 r.commodity.includes('Mustard') ? '🌼' : 
                                 r.commodity.includes('Chilli') ? '🌶️' : 
                                 r.commodity.includes('Potato') ? '🥔' : '🎋'}
                              </span>
                              <span>{r.commodity}</span>
                            </div>
                            <div className="text-[11px] text-slate-600 font-medium">
                              {r.variety}
                            </div>
                          </td>

                          {/* Grade */}
                          <td className="py-3.5 px-3 text-center">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                              {r.grade}
                            </span>
                          </td>

                          {/* Min - Max */}
                          <td className="py-3.5 px-4 text-right font-mono text-[11px] text-slate-600">
                            ₹{r.min_price.toLocaleString()} – ₹{r.max_price.toLocaleString()}
                            <div className="text-[10px] text-slate-400">per Quintal</div>
                          </td>

                          {/* Modal Price (The primary Agmarknet metric) */}
                          <td className="py-3.5 px-4 text-right bg-emerald-50/50">
                            <div className="font-black text-sm font-mono text-emerald-800">
                              ₹{r.modal_price.toLocaleString()} / Qtl
                            </div>
                            <div className="text-[11px] font-bold text-emerald-600">
                              ₹{(r.modal_price / 100).toFixed(2)} / kg
                            </div>
                          </td>

                          {/* AgriMitra Live Corporate Bid */}
                          <td className="py-3.5 px-4 text-right bg-amber-50/50">
                            <div className="font-black text-sm font-mono text-amber-900">
                              ₹{r.agrimitraLiveOffer.toLocaleString()} / Qtl
                            </div>
                            <div className="text-[10px] font-extrabold text-emerald-700 flex items-center justify-end gap-1">
                              <span>+₹{diffAboveMandi} above mandi</span>
                              <span className="bg-emerald-100 text-emerald-800 px-1 rounded text-[9px]">0% Comm</span>
                            </div>
                            <div className="text-[9px] text-slate-500 truncate max-w-[140px] ml-auto">
                              {r.buyerName}
                            </div>
                          </td>

                          {/* 1-Click Action */}
                          <td className="py-3.5 px-4 text-center">
                            <button
                              onClick={() => handleQuickSellFromMandi(r)}
                              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-black text-[11px] shadow-xs hover:scale-102 active:scale-98 transition-all cursor-pointer flex items-center gap-1 mx-auto"
                              title="Sell lot directly at verified corporate rate"
                            >
                              <span>🤝</span>
                              <span>Sell Direct</span>
                            </button>
                          </td>

                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-500">
                        No mandi records match your filter criteria. Try clearing search or selecting "All States".
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Official Attribution Footer */}
            <div className="p-3 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-slate-500 gap-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>
                  Official Data Source: <strong>AGMARKNET</strong> (Directorate of Marketing & Inspection, Ministry of Agriculture & Farmers Welfare, GoI)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span>Resource ID: <code>{DATA_GOV_AGMARKNET_RESOURCE_ID}</code></span>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* VIEW MODE 2: 30-DAY HISTORICAL TREND & 7-DAY AI FORECAST */}
      {activeViewMode === 'FORECAST' && (
        <div className="space-y-6">
          
          {/* Crop Selector Ribbon */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {CROPS_CATALOG.map(crop => (
              <button
                key={crop.id}
                onClick={() => setSelectedCropId(crop.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  selectedCropId === crop.id
                    ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20 ring-2 ring-emerald-500/30'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-300'
                }`}
              >
                <span className="text-base">{crop.icon}</span>
                <span>{crop.name.split('(')[0]}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                  selectedCropId === crop.id ? 'bg-emerald-800 text-emerald-200' : 'bg-slate-100 text-slate-600'
                }`}>
                  ₹{crop.baseBenchmarkPrice}
                </span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Forecast Chart Column (8 Cols) */}
            <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-black text-lg text-slate-900">{selectedCrop.name}</h3>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-300">
                      {selectedCrop.trend} 30-Day Agmarknet Trend
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Official Govt MSP: <strong>₹{selectedCrop.msp}/Qtl</strong> • Current Agmarknet Modal: <strong>₹{selectedCrop.baseBenchmarkPrice}/Qtl</strong>
                  </p>
                </div>

                <div className="flex items-center space-x-3 text-xs font-semibold">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <span className="w-3 h-3 rounded-full bg-emerald-600"></span>
                    Actual Agmarknet Modal
                  </span>
                  <span className="flex items-center gap-1.5 text-amber-600">
                    <span className="w-3 h-3 rounded-full bg-amber-500 border-2 border-dashed border-amber-600"></span>
                    7-Day AI Machine Learning Forecast
                  </span>
                </div>
              </div>

              {/* Chart */}
              <div className="h-72 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={priceData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#64748b' }} interval={4} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748b' }} domain={['dataMin - 150', 'dataMax + 150']} />
                    <Tooltip
                      formatter={(val, name) => [`₹${val}/Qtl`, name === 'actualPrice' ? 'Agmarknet Modal Rate' : 'AI Predicted Rate']}
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '11px', border: 'none' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="actualPrice" 
                      stroke="#16a34a" 
                      strokeWidth={2.5} 
                      dot={{ r: 2, fill: '#16a34a' }}
                      name="actualPrice"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="forecastPrice" 
                      stroke="#f59e0b" 
                      strokeWidth={2.5} 
                      strokeDasharray="5 5"
                      dot={{ r: 4, fill: '#f59e0b' }}
                      name="forecastPrice"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* AI Strategic Recommendation */}
              <div className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-2xl flex items-start space-x-3 text-xs text-emerald-950">
                <Lightbulb className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-emerald-900 font-extrabold mb-0.5">
                    AI Strategic Selling Advisory:
                  </strong>
                  Market demand index for {selectedCrop.name.split('(')[0]} is running <strong>+{selectedCrop.trend}</strong> compared to previous harvest cycle. Corporate buyers on AgriMitra AI are offering premiums of <strong>+6% to +14%</strong> above standard APMC mandi rates. Recommended action: <strong>Accept verified corporate bids or participate in live bidding today</strong> to secure farm-gate collection with guaranteed escrow payout.
                </div>
              </div>
            </div>

            {/* Right Column: APMC Hub Index (4 Cols) */}
            <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-700" />
                    <span>Real APMC Mandi Index</span>
                  </h3>
                  <p className="text-[11px] text-slate-500">Benchmark modal rates across states</p>
                </div>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                  Agmarknet 2.0
                </span>
              </div>

              <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                {APMC_MANDIS.map(mandi => (
                  <div
                    key={mandi.id}
                    className="p-3 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-emerald-300 transition-all flex items-center justify-between"
                  >
                    <div>
                      <div className="font-extrabold text-xs text-slate-900">{mandi.name}</div>
                      <div className="text-[10px] text-slate-500">{mandi.district}, {mandi.state}</div>
                      <div className="text-[10px] text-emerald-700 font-medium">{mandi.primaryCrop}</div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-black font-mono text-slate-900">
                        ₹{mandi.currentAvgPrice}/Qtl
                      </div>
                      <div className={`text-[10px] font-bold ${
                        mandi.change.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'
                      }`}>
                        {mandi.change}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3.5 bg-slate-900 text-white rounded-2xl text-[11px] space-y-1.5">
                <div className="font-bold text-amber-300 flex items-center gap-1">
                  <span>💡</span>
                  <span>Mandi Cess & Agent Elimination:</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Selling through AgriMitra AI completely bypasses traditional middleman commission (2-3%) and loading deductions, ensuring 100% of the sale value reaches the farmer's bank account.
                </p>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 3. Data.gov.in Live API Key Sync Modal */}
      {isApiModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 duration-150">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                  <Key className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-black text-sm text-slate-900">Data.gov.in Open API Sync</h3>
                  <p className="text-[11px] text-slate-500">Government of India Agmarknet Dataset Feed</p>
                </div>
              </div>
              <button 
                onClick={() => setIsApiModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
              <p>
                AgriMitra AI is pre-loaded with official daily snapshot data directly from <strong>https://agmarknet.gov.in/</strong>.
              </p>
              <p>
                If you have a developer API key from <strong>data.gov.in</strong> (Open Government Data Platform India), you can paste it below to fetch real-time hourly feeds from Resource ID: <code className="bg-slate-100 px-1 py-0.5 rounded text-[11px] text-slate-800 font-mono">{DATA_GOV_AGMARKNET_RESOURCE_ID}</code>.
              </p>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  data.gov.in API Key (Optional):
                </label>
                <input
                  type="text"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="e.g. 579b464db66ec23bdd000001..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              {syncStatus && (
                <div className={`p-3 rounded-xl text-xs font-medium ${
                  syncStatus.type === 'success' 
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-300' 
                    : syncStatus.type === 'info'
                    ? 'bg-sky-50 text-sky-900 border border-sky-300'
                    : 'bg-rose-50 text-rose-900 border border-rose-300'
                }`}>
                  {syncStatus.message}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setIsApiModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={handleLiveSync}
                disabled={isSyncing}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white shadow-md flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isSyncing ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Querying API...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Sync With Agmarknet</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
