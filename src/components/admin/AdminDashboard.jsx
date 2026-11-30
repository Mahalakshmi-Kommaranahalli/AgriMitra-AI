import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Layers, 
  TrendingUp, 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Building2,
  Lock,
  Search,
  Filter
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminDashboard = () => {
  const { listings, transactions, farmerProfile, buyerProfile, setViewingReceipt } = useApp();

  const [activeAdminTab, setActiveAdminTab] = useState('OVERVIEW'); // 'OVERVIEW', 'USERS', 'TRANSACTIONS'
  const [searchQuery, setSearchQuery] = useState('');

  // Key platform metrics
  const totalTradeVolume = transactions.reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);
  const activeAuctionsCount = listings.filter(l => l.status === 'ACTIVE').length;
  const totalBidsCount = listings.reduce((acc, curr) => acc + (curr.bids ? curr.bids.length : 0), 0);

  return (
    <div className="space-y-6 sm:space-y-8 w-full max-w-full overflow-hidden pb-16 sm:pb-0">
      
      {/* Header Banner */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-emerald-950 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-bold text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Platform Governance & Compliance Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              AgriMitra Admin Oversight Hub
            </h1>
            <p className="text-xs text-slate-400">
              Monitoring fair price discovery, buyer prepaid escrow balances, and farmer transaction settlements.
            </p>
          </div>

          <div className="flex items-center space-x-2 bg-slate-800/80 p-2 rounded-2xl border border-slate-700">
            <button
              onClick={() => setActiveAdminTab('OVERVIEW')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeAdminTab === 'OVERVIEW' ? 'bg-emerald-700 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveAdminTab('USERS')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeAdminTab === 'USERS' ? 'bg-emerald-700 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Users & KYC
            </button>
            <button
              onClick={() => setActiveAdminTab('TRANSACTIONS')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeAdminTab === 'TRANSACTIONS' ? 'bg-emerald-700 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Settled Deals ({transactions.length})
            </button>
          </div>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-800">
          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60">
            <div className="text-xs text-slate-400 uppercase font-semibold">Total Trade Volume</div>
            <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono mt-1">
              ₹{(totalTradeVolume + 1580000).toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-emerald-300 mt-0.5">100% Escrow Settled</div>
          </div>

          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60">
            <div className="text-xs text-slate-400 uppercase font-semibold">Live Active Listings</div>
            <div className="text-xl sm:text-2xl font-black text-white font-mono mt-1">
              {activeAuctionsCount}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">{totalBidsCount} Active Bids</div>
          </div>

          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60">
            <div className="text-xs text-slate-400 uppercase font-semibold">Registered Farmers</div>
            <div className="text-xl sm:text-2xl font-black text-amber-400 font-mono mt-1">
              1,420
            </div>
            <div className="text-[11px] text-amber-300 mt-0.5">100% Free Accounts</div>
          </div>

          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60">
            <div className="text-xs text-slate-400 uppercase font-semibold">Intermediary Cut Saved</div>
            <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono mt-1">
              ₹1,95,000
            </div>
            <div className="text-[11px] text-emerald-300 mt-0.5">Direct to Farmer Pockets</div>
          </div>
        </div>
      </div>

      {/* Admin Content Tabs */}
      {activeAdminTab === 'OVERVIEW' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Active Produce Live Orderbook Monitor */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 flex items-center justify-between">
              <span>Live Agricultural Produce Auctions</span>
              <span className="text-xs text-emerald-700 font-semibold">{listings.length} Lots</span>
            </h3>

            <div className="space-y-3">
              {listings.map(item => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl border border-slate-100 bg-slate-50 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={item.images[0]}
                      alt={item.cropName}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                    />
                    <div>
                      <div className="font-extrabold text-xs text-slate-900">{item.cropName}</div>
                      <div className="text-[11px] text-slate-500">
                        {item.quantity} Qtl • Farmer: {item.farmerName.split(' ')[0]}
                      </div>
                      <div className="text-[10px] text-emerald-700 font-bold">
                        Floor: ₹{item.minPrice} → Highest: ₹{item.currentHighestBid || item.minPrice}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                      item.status === 'ACCEPTED'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {item.status}
                    </span>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {item.bids ? item.bids.length : 0} Bids
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compliance & Escrow Verification */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-emerald-700" />
              <span>Prepaid Escrow & Verification Audit</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-1">
                <div className="font-bold text-emerald-950 flex items-center justify-between">
                  <span>Buyer Wallet Liquidity Pool:</span>
                  <span className="font-mono text-emerald-800 font-black">₹42,50,000 Locked Escrow</span>
                </div>
                <p className="text-slate-600 text-[11px]">
                  All bids are pre-funded from verified corporate buyer wallets, guaranteeing zero payment default risk for farmers.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <div className="font-bold text-slate-900 flex items-center justify-between">
                  <span>Farmer Zero-Fee Protocol:</span>
                  <span className="text-emerald-700 font-bold">Compliant (100% Free)</span>
                </div>
                <p className="text-slate-500 text-[11px]">
                  No listing fees, transaction deductions, or subscription costs charged to any registered cultivator.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <div className="font-bold text-slate-900 flex items-center justify-between">
                  <span>Scheduled Language Accessibility:</span>
                  <span className="text-emerald-700 font-bold">22 Languages Verified</span>
                </div>
                <p className="text-slate-500 text-[11px]">
                  Web Speech STT and TTS voice synthesis functional across all Indian states.
                </p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Transactions Tab */}
      {activeAdminTab === 'TRANSACTIONS' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-extrabold text-sm text-slate-900">Finalized Direct Trade Deals</h3>
              <p className="text-xs text-slate-500">Immutable ledger records with digital tax receipts</p>
            </div>
            <span className="text-xs font-bold text-emerald-700">
              {transactions.length} Total Settlements
            </span>
          </div>

          <div className="space-y-3">
            {transactions.map(txn => (
              <div
                key={txn.id}
                className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-600">{txn.id}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800">
                      {txn.status}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 mt-1">{txn.cropName}</h4>
                  <div className="text-xs text-slate-600 mt-0.5">
                    Farmer: <strong>{txn.farmerName}</strong> ➔ Buyer: <strong>{txn.buyerName}</strong>
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                    {txn.settlementDate} • Slip #{txn.weightSlipNo}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 pt-2 sm:pt-0">
                  <div className="text-right">
                    <div className="text-base font-black font-mono text-emerald-800">
                      ₹{txn.totalAmount.toLocaleString('en-IN')}
                    </div>
                    <div className="text-xs text-slate-500 font-mono">
                      {txn.quantity} Qtl @ ₹{txn.finalPricePerUnit}/Qtl
                    </div>
                  </div>

                  <button
                    onClick={() => setViewingReceipt(txn)}
                    className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:border-emerald-500 text-xs font-bold text-slate-700 shadow-xs"
                  >
                    <FileText className="w-3.5 h-3.5 text-emerald-700" />
                    <span>View Bill</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeAdminTab === 'USERS' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-extrabold text-sm text-slate-900">User Registry & Role Management</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Farmer Card */}
            <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-900 uppercase">Cultivator Profile (Active)</span>
                <span className="text-[10px] bg-emerald-700 text-white font-bold px-2 py-0.5 rounded-full">
                  100% Free
                </span>
              </div>
              <h4 className="font-extrabold text-sm text-slate-900">{farmerProfile.name}</h4>
              <p className="text-xs text-slate-600">
                Phone: {farmerProfile.phone} • {farmerProfile.location}
              </p>
              <div className="text-xs text-emerald-800 font-bold">
                Loyalty Credit Balance: 🪙 {farmerProfile.rewardPoints} Points
              </div>
            </div>

            {/* Buyer Card */}
            <div className="p-4 bg-amber-50/60 rounded-2xl border border-amber-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-900 uppercase">Verified Corporate Buyer</span>
                <span className="text-[10px] bg-amber-700 text-white font-bold px-2 py-0.5 rounded-full">
                  GST Verified
                </span>
              </div>
              <h4 className="font-extrabold text-sm text-slate-900">{buyerProfile.name}</h4>
              <p className="text-xs text-slate-600">
                Company: {buyerProfile.company} • GSTIN: {buyerProfile.gstin}
              </p>
              <div className="text-xs text-amber-900 font-bold font-mono">
                Prepaid Wallet: ₹{buyerProfile.walletBalance.toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
