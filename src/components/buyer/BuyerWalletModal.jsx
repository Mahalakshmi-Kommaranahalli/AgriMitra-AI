import React, { useState } from 'react';
import { 
  X, 
  Wallet, 
  PlusCircle, 
  ArrowUpRight, 
  ArrowDownLeft, 
  ShieldCheck, 
  Building2, 
  Smartphone, 
  CreditCard, 
  Clock, 
  CheckCircle2, 
  Lock,
  Receipt,
  Download
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const BuyerWalletModal = ({ isOpen, onClose }) => {
  const { buyerProfile, addWalletFunds, t } = useApp();

  const [amountToAdd, setAmountToAdd] = useState('100000');
  const [selectedMethod, setSelectedMethod] = useState('UPI');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const quickAmounts = [25000, 50000, 100000, 250000, 500000];

  const handleAddFundsSubmit = (e) => {
    e.preventDefault();
    if (!amountToAdd || Number(amountToAdd) <= 0) return;

    setIsProcessing(true);
    setTimeout(() => {
      addWalletFunds(amountToAdd, `${selectedMethod} Instant Gateway`);
      setIsProcessing(false);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-emerald-900/20">
        
        {/* Header Banner */}
        <div className="relative bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white p-6 rounded-t-3xl">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3 mb-4">
            <span className="p-3 bg-emerald-600/50 rounded-2xl border border-emerald-400/30">
              <Wallet className="w-6 h-6 text-white" />
            </span>
            <div>
              <h2 className="text-xl font-black">{t('wallet')}</h2>
              <p className="text-xs text-emerald-200">
                Prepaid Digital Escrow & Trade Settlement Account
              </p>
            </div>
          </div>

          {/* Current Balance Display */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-[11px] text-emerald-200 uppercase tracking-wider font-bold">
                Available Wallet Balance
              </div>
              <div className="text-2xl sm:text-3xl font-black font-mono text-white">
                ₹{buyerProfile.walletBalance.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-emerald-200 flex items-center gap-1 justify-end font-semibold">
                <Lock className="w-3.5 h-3.5 text-emerald-300" />
                <span>100% Escrow Protected</span>
              </div>
              <div className="text-[11px] text-emerald-300">
                Linked to {buyerProfile.company}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {/* Add Funds Form */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <PlusCircle className="w-4 h-4 text-emerald-700" />
              <span>{t('addFunds')} (Instant Sandbox Simulation)</span>
            </h3>

            {/* Quick Amount Pills */}
            <div className="flex flex-wrap gap-2">
              {quickAmounts.map(amt => (
                <button
                  type="button"
                  key={amt}
                  onClick={() => setAmountToAdd(amt.toString())}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all ${
                    amountToAdd === amt.toString()
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-300'
                  }`}
                >
                  +₹{(amt / 1000).toFixed(0)}k
                </button>
              ))}
            </div>

            <form onSubmit={handleAddFundsSubmit} className="space-y-4">
              <div className="relative">
                <span className="absolute left-3.5 top-3 text-slate-500 font-bold text-sm">₹</span>
                <input
                  type="number"
                  min="1000"
                  step="1000"
                  value={amountToAdd}
                  onChange={(e) => setAmountToAdd(e.target.value)}
                  placeholder="Enter amount to add"
                  className="w-full pl-8 pr-4 py-2.5 text-base font-bold font-mono rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  required
                />
              </div>

              {/* Payment Method Selector */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'UPI', label: 'UPI / QR', icon: Smartphone, desc: 'GPay, PhonePe, Paytm' },
                  { id: 'NetBanking', label: 'NetBanking', icon: Building2, desc: 'HDFC, SBI, ICICI' },
                  { id: 'Card', label: 'Commercial Card', icon: CreditCard, desc: 'Corporate Visa/RuPay' },
                ].map(method => {
                  const Icon = method.icon;
                  return (
                    <button
                      type="button"
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all ${
                        selectedMethod === method.id
                          ? 'border-emerald-600 bg-emerald-50/70 text-emerald-900 font-bold ring-1 ring-emerald-500/20'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <Icon className="w-5 h-5 mb-1 text-emerald-700" />
                      <span className="text-xs font-bold">{method.label}</span>
                      <span className="text-[10px] text-slate-400 line-clamp-1">{method.desc}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3 bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-800 hover:to-green-700 text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center justify-center space-x-2"
              >
                {isProcessing ? (
                  <span>Processing Sandbox Deposit...</span>
                ) : (
                  <>
                    <PlusCircle className="w-4 h-4" />
                    <span>Authorize Deposit of ₹{Number(amountToAdd || 0).toLocaleString('en-IN')}</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Transaction History */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center justify-between">
              <span>Wallet Transaction History</span>
              <span className="text-[10px] text-slate-500 font-normal">Auto-logged on immutable ledger</span>
            </h3>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {buyerProfile.walletTransactions.map((tx) => {
                const isCredit = tx.type === 'CREDIT';
                return (
                  <div
                    key={tx.id}
                    className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between hover:border-slate-300 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isCredit ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        {isCredit ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-slate-900">
                          {tx.description || tx.method || 'Funds Transfer'}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono flex items-center gap-1.5">
                          <span>{tx.id}</span>
                          <span>•</span>
                          <span>{tx.timestamp}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className={`text-xs font-black font-mono ${
                        isCredit ? 'text-emerald-700' : 'text-slate-900'
                      }`}>
                        {isCredit ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        Bal: ₹{tx.balanceAfter ? tx.balanceAfter.toLocaleString('en-IN') : '--'}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
