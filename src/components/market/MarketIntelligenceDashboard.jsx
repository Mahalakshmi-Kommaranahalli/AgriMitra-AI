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
  BarChart2
} from 'lucide-react';
import { CROPS_CATALOG, APMC_MANDIS, generatePriceSeries } from '../../services/mandiDataService';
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
  const [selectedCropId, setSelectedCropId] = useState(CROPS_CATALOG[0].id);

  const selectedCrop = CROPS_CATALOG.find(c => c.id === selectedCropId) || CROPS_CATALOG[0];

  // Generate dynamic price series for selected crop
  const priceData = useMemo(() => {
    return generatePriceSeries(selectedCrop.baseBenchmarkPrice, 0.025);
  }, [selectedCropId, selectedCrop.baseBenchmarkPrice]);

  return (
    <div className="space-y-6 sm:space-y-8 w-full max-w-full overflow-hidden pb-16 sm:pb-0">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-emerald-800/40">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center space-x-2 bg-emerald-800/60 border border-emerald-400/30 px-3 py-1 rounded-full text-xs font-semibold text-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>AI-Powered Agromarket Forecasting Model</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            AI Mandi Intelligence & Price Forecasting
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            Analyze multi-mandi APMC price trends, compare historical demand cycles, and view machine-learning forecasts to optimize your crop selling decisions.
          </p>
        </div>
      </div>

      {/* Crop Selector Ribbon */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {CROPS_CATALOG.map(crop => (
          <button
            key={crop.id}
            onClick={() => setSelectedCropId(crop.id)}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 ${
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

      {/* Main Analysis Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: 30-Day Historical + 7-Day AI Forecast Chart (8 Cols) */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-lg text-slate-900">{selectedCrop.name}</h3>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-300">
                  {selectedCrop.trend} 30-Day Trend
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Government MSP: <strong>₹{selectedCrop.msp}/Qtl</strong> • Current Mandi Benchmark: <strong>₹{selectedCrop.baseBenchmarkPrice}/Qtl</strong>
              </p>
            </div>

            <div className="flex items-center space-x-3 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-3 h-3 rounded-full bg-emerald-600"></span>
                Actual Mandi Price
              </span>
              <span className="flex items-center gap-1.5 text-amber-600">
                <span className="w-3 h-3 rounded-full bg-amber-500 border-2 border-dashed border-amber-600"></span>
                7-Day AI Forecast
              </span>
            </div>
          </div>

          {/* Forecast Chart */}
          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={priceData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#64748b' }} interval={4} />
                <YAxis tick={{ fontSize: 10, fill: '#64748b' }} domain={['dataMin - 150', 'dataMax + 150']} />
                <Tooltip
                  formatter={(val, name) => [`₹${val}/Qtl`, name === 'actualPrice' ? 'Actual Market Price' : 'Predicted AI Price']}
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

          {/* AI Insights Bar */}
          <div className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-2xl flex items-start space-x-3 text-xs text-emerald-950">
            <Lightbulb className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <strong className="block text-emerald-900 font-extrabold mb-0.5">
                AI Strategic Selling Recommendation:
              </strong>
              Demand indicators are strong for {selectedCrop.name.split('(')[0]}. Institutional buyers are currently offering premiums of <strong>+6% to +12%</strong> above MSP on AgriMitra AI. Recommended action: <strong>List produce now on live bidding</strong> to capture premium before harvest supply increases next week.
            </div>
          </div>
        </div>

        {/* Right Column: Multi-Mandi Price Comparison Table (4 Cols) */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-700" />
                <span>Inter-Mandi Price Index</span>
              </h3>
              <p className="text-[11px] text-slate-500">Live prices from key APMC hubs</p>
            </div>
            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono">
              Live APMC Feeds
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

          <div className="p-3 bg-slate-900 text-white rounded-2xl text-[11px] space-y-1">
            <div className="font-bold text-amber-300">Price Arbitrage Alert:</div>
            <p className="text-slate-300">
              Selling directly on AgriMitra AI avoids local cartels and mandi cess of 2-3%, saving up to ₹4,500 per truckload!
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
