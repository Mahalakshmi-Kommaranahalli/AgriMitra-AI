import React, { useState, useRef, useEffect } from 'react';
import { 
  Sprout, 
  Coins, 
  Wallet, 
  Layers, 
  TrendingUp, 
  ShoppingBag, 
  ShieldCheck, 
  UserCheck, 
  PlusCircle, 
  Sparkles,
  Truck,
  Globe2,
  Check,
  ChevronDown,
  Search,
  Headphones
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SCHEDULED_LANGUAGES } from '../../languages/languagesData';

export const Navbar = ({ onOpenWallet, onOpenNewListing, onOpenAuth, onOpenVoiceTour }) => {
  const { 
    userRole, 
    setUserRole, 
    farmerProfile, 
    buyerProfile, 
    currentLanguage,
    setCurrentLanguage,
    langObj,
    t, 
    activeTab, 
    setActiveTab
  } = useApp();

  const [isLangOpen, setIsLangOpen] = useState(false);
  const [langSearch, setLangSearch] = useState('');
  const langDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredLangs = SCHEDULED_LANGUAGES.filter(l => 
    l.name.toLowerCase().includes(langSearch.toLowerCase()) ||
    l.native.toLowerCase().includes(langSearch.toLowerCase()) ||
    l.region.toLowerCase().includes(langSearch.toLowerCase())
  );

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-900/10 shadow-sm w-full max-w-full">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-18 gap-2">
            
            {/* Logo & Brand */}
            <div 
              className="flex items-center space-x-2 sm:space-x-3 shrink-0 cursor-pointer" 
              onClick={() => setActiveTab('MARKET')}
            >
              <div className="relative shrink-0 group">
                <img 
                  src="/agrimitra-logo.jpg" 
                  alt="AgriMitra AI Logo" 
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover shadow-md ring-2 ring-emerald-600/30 group-hover:scale-105 group-hover:ring-emerald-500 transition-all"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-600 border-2 border-white rounded-full flex items-center justify-center text-[7px] text-white font-black shadow-xs">
                  ✓
                </span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-lg sm:text-2xl font-black tracking-tight text-slate-900 font-sans">
                    Agri<span className="text-emerald-700">Mitra</span>
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-[9px] sm:text-[10px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider border border-emerald-300">
                    AI
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] font-medium text-emerald-800 hidden md:block">
                  {t('tagline')}
                </p>
              </div>
            </div>

            {/* Desktop Center Navigation Tabs (Only visible on xl screens to prevent header crowding) */}
            <nav className="hidden xl:flex items-center space-x-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200/80">
              <button
                onClick={() => setActiveTab('MARKET')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'MARKET'
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-slate-700 hover:text-emerald-800 hover:bg-slate-200/70'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{t('navMarket')}</span>
              </button>

              <button
                onClick={() => setActiveTab('BIDDING')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all relative ${
                  activeTab === 'BIDDING'
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-slate-700 hover:text-emerald-800 hover:bg-slate-200/70'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{t('navBidding')}</span>
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
                </span>
              </button>

              <button
                onClick={() => setActiveTab('STORE')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'STORE'
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-slate-700 hover:text-emerald-800 hover:bg-slate-200/70'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{t('navStore')}</span>
              </button>

              <button
                onClick={() => setActiveTab('LOGISTICS')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'LOGISTICS'
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-slate-700 hover:text-emerald-800 hover:bg-slate-200/70'
                }`}
              >
                <Truck className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('navLogistics')}</span>
              </button>

              <button
                onClick={() => setActiveTab('INTELLIGENCE')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'INTELLIGENCE'
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-slate-700 hover:text-emerald-800 hover:bg-slate-200/70'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>{t('navIntelligence')}</span>
              </button>

              <button
                onClick={() => setActiveTab('ADMIN')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'ADMIN'
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-slate-700 hover:text-emerald-800 hover:bg-slate-200/70'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{t('navAdmin')}</span>
              </button>
            </nav>

            {/* Right Controls: Voice Guide Tour, Language Dropdown, Role Switcher, Wallet/Points, Profile & List Action */}
            <div className="flex items-center space-x-1 sm:space-x-2 shrink-0">

              {/* Quick Voice Tour Trigger */}
              {onOpenVoiceTour && (
                <button
                  onClick={onOpenVoiceTour}
                  className="flex items-center space-x-1 px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-950 text-xs font-bold transition-all shadow-xs cursor-pointer hover:scale-103"
                  title="5-Step Audio Tour for Farmers"
                >
                  <Headphones className="w-3.5 h-3.5 text-emerald-800" />
                  <span className="hidden sm:inline font-bold">
                    {currentLanguage === 'kn' ? 'ಧ್ವನಿ ಗೈಡ್' : currentLanguage === 'hi' ? 'आवाज गाइड' : 'Voice Guide'}
                  </span>
                </button>
              )}

              {/* Compact Language Selector Dropdown */}
              <div className="relative" ref={langDropdownRef}>
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center space-x-1 px-2 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all shadow-xs cursor-pointer"
                  title="Select Language / ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ"
                >
                  <Globe2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span className="hidden sm:inline font-bold text-slate-800">{langObj?.native || 'English'}</span>
                  <span className="sm:hidden font-extrabold uppercase text-[10px] text-emerald-800">{currentLanguage}</span>
                  <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
                </button>

                {isLangOpen && (
                  <div className="absolute right-0 mt-2 w-64 sm:w-72 bg-white border border-slate-200 rounded-2xl shadow-2xl p-2.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        <Globe2 className="w-3.5 h-3.5 text-emerald-600" />
                        Select Language
                      </span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                        22 Languages
                      </span>
                    </div>

                    {/* Quick Search */}
                    <div className="relative mb-2">
                      <Search className="w-3 h-3 absolute left-2.5 top-2.5 text-slate-400" />
                      <input
                        type="text"
                        value={langSearch}
                        onChange={(e) => setLangSearch(e.target.value)}
                        placeholder="Search / ಹುಡುಕಿ..."
                        className="w-full pl-7 pr-2 py-1.5 text-xs rounded-lg border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        autoFocus
                      />
                    </div>

                    {/* Language List: English 1st, Kannada 2nd, then other Indian scheduled languages */}
                    <div className="max-h-56 overflow-y-auto space-y-0.5 pr-0.5 scrollbar-thin">
                      {filteredLangs.map((lang) => {
                        const isSelected = currentLanguage === lang.code;
                        return (
                          <button
                            key={lang.code}
                            onClick={() => {
                              setCurrentLanguage(lang.code);
                              setIsLangOpen(false);
                              setLangSearch('');
                            }}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between transition-all text-xs cursor-pointer ${
                              isSelected
                                ? 'bg-emerald-700 text-white font-bold'
                                : 'hover:bg-emerald-50 text-slate-700'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-semibold">{lang.native}</span>
                              <span className={`text-[11px] ${isSelected ? 'text-emerald-100' : 'text-slate-400'}`}>
                                ({lang.name})
                              </span>
                            </div>
                            {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Role Switcher Pill */}
              <div className="flex items-center bg-emerald-50 border border-emerald-200 rounded-lg p-0.5 sm:p-1 text-[11px] sm:text-xs">
                <button
                  onClick={() => setUserRole('FARMER')}
                  className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md font-semibold transition-all flex items-center gap-1 ${
                    userRole === 'FARMER'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-emerald-800 hover:bg-emerald-100'
                  }`}
                  title="Farmer View"
                >
                  <span>👨‍🌾</span>
                  <span className="hidden sm:inline">{t('farmer')}</span>
                </button>
                <button
                  onClick={() => setUserRole('BUYER')}
                  className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md font-semibold transition-all flex items-center gap-1 ${
                    userRole === 'BUYER'
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'text-amber-800 hover:bg-amber-100'
                  }`}
                  title="Buyer View"
                >
                  <span>💼</span>
                  <span className="hidden sm:inline">{t('buyer')}</span>
                </button>
                <button
                  onClick={() => setUserRole('ADMIN')}
                  className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md font-semibold transition-all flex items-center gap-1 ${
                    userRole === 'ADMIN'
                      ? 'bg-slate-800 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-200'
                  }`}
                  title="Admin View"
                >
                  <span>🛡️</span>
                  <span className="hidden sm:inline">{t('admin')}</span>
                </button>
              </div>

              {/* Contextual Wallet or Loyalty Points Badge */}
              {userRole === 'FARMER' ? (
                <div 
                  onClick={() => setActiveTab('STORE')}
                  className="flex items-center space-x-1 sm:space-x-1.5 bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-300 text-amber-900 px-2 sm:px-2.5 py-1 rounded-xl cursor-pointer hover:border-amber-400 transition-all shadow-xs group"
                  title="Loyalty Points. Redeem in Agri Store!"
                >
                  <span className="text-xs sm:text-sm">🪙</span>
                  <div className="leading-tight">
                    <span className="text-[9px] uppercase font-bold text-amber-700 hidden sm:block">Points</span>
                    <span className="text-xs font-black text-amber-950 font-mono">
                      {farmerProfile.rewardPoints}
                    </span>
                  </div>
                </div>
              ) : (
                <div 
                  onClick={onOpenWallet}
                  className="flex items-center space-x-1 sm:space-x-1.5 bg-gradient-to-r from-emerald-50 to-teal-100 border border-emerald-300 text-emerald-950 px-2 sm:px-2.5 py-1 rounded-xl cursor-pointer hover:border-emerald-400 transition-all shadow-xs group"
                  title="Buyer Prepaid Wallet. Click to view or add funds."
                >
                  <Wallet className="w-3.5 h-3.5 text-emerald-700" />
                  <div className="leading-tight">
                    <span className="text-[9px] uppercase font-bold text-emerald-800 hidden sm:block">Wallet</span>
                    <span className="text-xs font-black text-emerald-950 font-mono">
                      ₹{(buyerProfile.walletBalance / 1000).toFixed(0)}k
                    </span>
                  </div>
                </div>
              )}

              {/* Profile / Registration Button */}
              <button
                onClick={onOpenAuth}
                className="flex items-center space-x-1 px-2 py-1 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all shadow-xs"
                title="Profile / Registration"
              >
                <UserCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span className="max-w-[65px] sm:max-w-[80px] truncate hidden sm:inline">
                  {userRole === 'FARMER' ? farmerProfile.name.split(' ')[0] : buyerProfile.name.split(' ')[0]}
                </span>
              </button>

              {/* List Produce CTA Button (visible if farmer) */}
              {userRole === 'FARMER' && (
                <button
                  onClick={onOpenNewListing}
                  className="flex items-center space-x-1 bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-800 text-white px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-xs font-bold shadow-sm transition-all hover:scale-105 active:scale-95"
                  title="List New Crop Produce"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">{t('listProduce')}</span>
                </button>
              )}

            </div>

          </div>
        </div>

        {/* Secondary Sub-navigation Bar for Tablet / Small Desktop (between sm and xl) */}
        <div className="xl:hidden flex items-center justify-around bg-slate-100 border-t border-slate-200 py-1.5 px-2 text-xs font-bold text-slate-700 overflow-x-auto scrollbar-none w-full max-w-full">
          <button
            onClick={() => setActiveTab('MARKET')}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'MARKET' ? 'bg-emerald-700 text-white shadow-xs' : 'hover:bg-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{t('navMarket')}</span>
          </button>
          
          <button
            onClick={() => setActiveTab('BIDDING')}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'BIDDING' ? 'bg-emerald-700 text-white shadow-xs' : 'hover:bg-slate-200'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{t('navBidding')}</span>
          </button>
          
          <button
            onClick={() => setActiveTab('STORE')}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'STORE' ? 'bg-emerald-700 text-white shadow-xs' : 'hover:bg-slate-200'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{t('navStore')}</span>
          </button>

          <button
            onClick={() => setActiveTab('LOGISTICS')}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'LOGISTICS' ? 'bg-emerald-700 text-white shadow-xs' : 'hover:bg-slate-200'
            }`}
          >
            <Truck className="w-3.5 h-3.5 text-amber-500" />
            <span>{t('navLogistics')}</span>
          </button>
          
          <button
            onClick={() => setActiveTab('INTELLIGENCE')}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'INTELLIGENCE' ? 'bg-emerald-700 text-white shadow-xs' : 'hover:bg-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{t('navIntelligence')}</span>
          </button>
          
          <button
            onClick={() => setActiveTab('ADMIN')}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'ADMIN' ? 'bg-emerald-700 text-white shadow-xs' : 'hover:bg-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t('navAdmin')}</span>
          </button>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar (Fixed for Mobile Screens < sm: 640px) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 py-1.5 px-2 flex items-center justify-around shadow-2xl safe-bottom">
        <button
          onClick={() => setActiveTab('MARKET')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl text-[10px] font-bold transition-colors ${
            activeTab === 'MARKET' ? 'text-emerald-700 font-black' : 'text-slate-500'
          }`}
        >
          <Layers className="w-4 h-4 mb-0.5" />
          <span>{t('navMarket')}</span>
        </button>

        <button
          onClick={() => setActiveTab('BIDDING')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl text-[10px] font-bold transition-colors relative ${
            activeTab === 'BIDDING' ? 'text-emerald-700 font-black' : 'text-slate-500'
          }`}
        >
          <TrendingUp className="w-4 h-4 mb-0.5" />
          <span>{t('navBidding')}</span>
          <span className="absolute top-1 right-2 w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
        </button>

        <button
          onClick={() => setActiveTab('STORE')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl text-[10px] font-bold transition-colors ${
            activeTab === 'STORE' ? 'text-emerald-700 font-black' : 'text-slate-500'
          }`}
        >
          <ShoppingBag className="w-4 h-4 mb-0.5" />
          <span>{t('navStore')}</span>
        </button>

        <button
          onClick={() => setActiveTab('LOGISTICS')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl text-[10px] font-bold transition-colors ${
            activeTab === 'LOGISTICS' ? 'text-emerald-700 font-black' : 'text-slate-500'
          }`}
        >
          <Truck className="w-4 h-4 mb-0.5 text-amber-500" />
          <span>{t('navLogistics')}</span>
        </button>

        <button
          onClick={() => setActiveTab('INTELLIGENCE')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl text-[10px] font-bold transition-colors ${
            activeTab === 'INTELLIGENCE' ? 'text-emerald-700 font-black' : 'text-slate-500'
          }`}
        >
          <Sparkles className="w-4 h-4 mb-0.5 text-amber-500" />
          <span>{t('navIntelligence')}</span>
        </button>

        <button
          onClick={() => setActiveTab('ADMIN')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl text-[10px] font-bold transition-colors ${
            activeTab === 'ADMIN' ? 'text-emerald-700 font-black' : 'text-slate-500'
          }`}
        >
          <ShieldCheck className="w-4 h-4 mb-0.5" />
          <span>{t('navAdmin')}</span>
        </button>
      </div>
    </>
  );
};
