import React from 'react';
import { TrendingUp, TrendingDown, Radio } from 'lucide-react';

export const LiveStockTicker = () => {
  const tickerItems = [
    { code: 'AGRI:WHEAT-SHAR', name: 'Wheat Sharbati', price: '₹2,620', change: '+4.2%', up: true, volume: '14,200 Qtl' },
    { code: 'AGRI:PADDY-1121', name: 'Basmati Paddy 1121', price: '₹4,280', change: '+7.8%', up: true, volume: '9,850 Qtl' },
    { code: 'AGRI:ONION-NSK', name: 'Nashik Red Onion', price: '₹2,710', change: '+5.6%', up: true, volume: '32,100 Qtl' },
    { code: 'AGRI:COTTON-SH6', name: 'Raw Cotton Shankar-6', price: '₹7,380', change: '+3.1%', up: true, volume: '6,400 Qtl' },
    { code: 'AGRI:TOMATO-HYB', name: 'Desi Tomato F1', price: '₹2,800', change: '+12.5%', up: true, volume: '18,500 Qtl' },
    { code: 'AGRI:SOYA-YELLOW', name: 'Soybean Yellow', price: '₹4,720', change: '-0.8%', up: false, volume: '11,200 Qtl' },
    { code: 'AGRI:MUSTARD-BOLD', name: 'Mustard Black', price: '₹5,650', change: '+2.4%', up: true, volume: '8,900 Qtl' },
    { code: 'AGRI:CANE-CO0238', name: 'Sugarcane Early', price: '₹380', change: '+1.5%', up: true, volume: '54,000 Qtl' },
  ];

  return (
    <div className="bg-slate-900 border-b border-emerald-900/60 text-slate-200 text-xs py-1.5 px-3 sm:px-4 overflow-hidden relative shadow-inner select-none w-full max-w-full">
      <div className="flex items-center space-x-2">
        <div className="flex items-center gap-1.5 bg-emerald-950/80 text-emerald-400 font-bold px-2.5 py-0.5 rounded border border-emerald-500/30 shrink-0 z-10 text-[11px] shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <Radio className="w-3 h-3 animate-pulse" />
          <span>AGRI-NCDEX LIVE</span>
        </div>

        <div className="overflow-hidden w-full whitespace-nowrap mask-gradient">
          <div className="inline-block animate-ticker hover:[animation-play-state:paused] cursor-pointer">
            {[...tickerItems, ...tickerItems].map((item, idx) => (
              <span key={idx} className="inline-flex items-center mx-4 space-x-1.5 text-slate-300">
                <span className="font-mono text-slate-400 text-[10px]">{item.code}</span>
                <span className="font-semibold text-slate-100">{item.name}</span>
                <span className="font-mono font-bold text-white">{item.price}</span>
                <span className={`inline-flex items-center text-[11px] font-semibold ${item.up ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {item.up ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
                  {item.change}
                </span>
                <span className="text-slate-500 text-[10px]">({item.volume})</span>
                <span className="text-slate-700 mx-2">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
