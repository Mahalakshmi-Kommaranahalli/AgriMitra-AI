import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import { LiveStockTicker } from './components/layout/LiveStockTicker';
import { Navbar } from './components/layout/Navbar';
import { MarketplaceView } from './components/marketplace/MarketplaceView';
import { LiveBiddingRoom } from './components/bidding/LiveBiddingRoom';
import { RewardRedemptionStore } from './components/rewards/RewardRedemptionStore';
import { SmartLogisticsView } from './components/logistics/SmartLogisticsView';
import { MarketIntelligenceDashboard } from './components/market/MarketIntelligenceDashboard';
import { TransactionReportView } from './components/transactions/TransactionReportView';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { CreateListingModal } from './components/farmer/CreateListingModal';
import { BuyerWalletModal } from './components/buyer/BuyerWalletModal';
import { ReceiptModal } from './components/common/ReceiptModal';
import { AuthModal } from './components/auth/AuthModal';
import { AIAssistantWidget } from './components/ai/AIAssistantWidget';
import { KisanVoiceGuideBar } from './components/ai/KisanVoiceGuideBar';
import { VoiceTutorialModal } from './components/ai/VoiceTutorialModal';
import { CheckCircle, AlertCircle, Info, Sprout } from 'lucide-react';

export const App = () => {
  const { activeTab, setActiveTab, toastMessage } = useApp();

  const [isNewListingModalOpen, setIsNewListingModalOpen] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isVoiceTutorialOpen, setIsVoiceTutorialOpen] = useState(false);

  const handleTutorialAction = (actionType) => {
    if (actionType === 'OPEN_AUTH_MODAL') {
      setIsAuthModalOpen(true);
    } else if (actionType === 'OPEN_LISTING_MODAL') {
      setIsNewListingModalOpen(true);
    } else if (actionType === 'NAVIGATE_BIDDING') {
      setActiveTab('BIDDING');
    } else if (actionType === 'NAVIGATE_LOGISTICS') {
      setActiveTab('LOGISTICS');
    } else if (actionType === 'NAVIGATE_MARKET') {
      setActiveTab('MARKET');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans w-full max-w-full overflow-x-hidden">
      
      {/* 1. Real-time Agricultural Stock Ticker */}
      <LiveStockTicker />

      {/* 2. Top Navigation Bar */}
      <Navbar 
        onOpenWallet={() => setIsWalletModalOpen(true)}
        onOpenNewListing={() => setIsNewListingModalOpen(true)}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenVoiceTour={() => setIsVoiceTutorialOpen(true)}
      />

      {/* 3. Kisan Spoken Voice Navigation Bar */}
      <KisanVoiceGuideBar 
        onOpenVoiceTour={() => setIsVoiceTutorialOpen(true)}
        onOpenListingModal={() => setIsNewListingModalOpen(true)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenWalletModal={() => setIsWalletModalOpen(true)}
      />

      {/* 3. Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed top-24 right-4 sm:right-6 z-50 max-w-md animate-in slide-in-from-top-4 fade-in duration-200">
          <div className={`p-4 rounded-2xl shadow-xl border flex items-center space-x-3 text-xs font-bold ${
            toastMessage.type === 'error'
              ? 'bg-rose-50 text-rose-900 border-rose-300'
              : toastMessage.type === 'info'
              ? 'bg-sky-50 text-sky-900 border-sky-300'
              : 'bg-emerald-50 text-emerald-950 border-emerald-300'
          }`}>
            {toastMessage.type === 'error' ? (
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            ) : toastMessage.type === 'info' ? (
              <Info className="w-5 h-5 text-sky-600 shrink-0" />
            ) : (
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
            )}
            <span className="leading-snug">{toastMessage.message}</span>
          </div>
        </div>
      )}

      {/* 4. Main Body Container (with safe bottom padding for mobile navigation bar) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-2 sm:px-6 lg:px-8 pt-3 pb-20 sm:py-8 overflow-hidden">
        {activeTab === 'MARKET' && (
          <MarketplaceView
            onOpenNewListing={() => setIsNewListingModalOpen(true)}
            onOpenBiddingRoom={() => setActiveTab('BIDDING')}
          />
        )}

        {activeTab === 'BIDDING' && (
          <LiveBiddingRoom
            onOpenWallet={() => setIsWalletModalOpen(true)}
          />
        )}

        {activeTab === 'STORE' && (
          <RewardRedemptionStore />
        )}

        {activeTab === 'LOGISTICS' && (
          <SmartLogisticsView />
        )}

        {activeTab === 'INTELLIGENCE' && (
          <MarketIntelligenceDashboard />
        )}

        {activeTab === 'TRANSACTIONS' && (
          <TransactionReportView />
        )}

        {activeTab === 'ADMIN' && (
          <AdminDashboard />
        )}
      </main>

      {/* 5. Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 py-8 px-4 sm:px-6 lg:px-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-bold">
              <Sprout className="w-4 h-4" />
            </div>
            <span className="font-bold text-white text-sm">AgriMitra AI</span>
            <span>• Direct Farmer-to-Market Stock-Style Trading Platform</span>
          </div>

          <div className="flex items-center space-x-4 text-slate-400">
            <span>Free Kisan Registration</span>
            <span>•</span>
            <span>Zero Intermediary Commission</span>
            <span>•</span>
            <span>22 Scheduled Indian Languages</span>
          </div>

          <div className="text-[11px] text-slate-500">
            © 2026 AgriMitra AI. Built for Indian Farmers & Transparent Agriculture.
          </div>
        </div>
      </footer>

      {/* 6. Modals & AI Voice Assistant Widget */}
      <CreateListingModal
        isOpen={isNewListingModalOpen}
        onClose={() => setIsNewListingModalOpen(false)}
      />

      <BuyerWalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      <ReceiptModal />

      <VoiceTutorialModal
        isOpen={isVoiceTutorialOpen}
        onClose={() => setIsVoiceTutorialOpen(false)}
        onExecuteAction={handleTutorialAction}
      />

      <AIAssistantWidget 
        onOpenVoiceTour={() => setIsVoiceTutorialOpen(true)}
        onOpenListingModal={() => setIsNewListingModalOpen(true)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenWalletModal={() => setIsWalletModalOpen(true)}
      />

    </div>
  );
};
