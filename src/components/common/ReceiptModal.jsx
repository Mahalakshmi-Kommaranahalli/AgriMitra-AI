import React from 'react';
import { X, Printer, Download, CheckCircle2, ShieldCheck, Sprout, Building2, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ReceiptModal = () => {
  const { viewingReceipt, setViewingReceipt, t } = useApp();

  if (!viewingReceipt) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 print:p-0 print:bg-white">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-300 print:shadow-none print:border-none">
        
        {/* Modal Top Bar (Hidden during print) */}
        <div className="flex items-center justify-between p-4 bg-slate-100 rounded-t-3xl border-b border-slate-200 print:hidden">
          <span className="text-xs font-black text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Official Settlement Receipt
          </span>
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={() => setViewingReceipt(null)}
              className="p-1.5 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Invoice Printable Sheet */}
        <div className="p-8 space-y-6 text-slate-900 bg-white">
          
          {/* Header */}
          <div className="flex items-start justify-between border-b-2 border-emerald-800 pb-6">
            <div className="flex items-center space-x-3">
              <img 
                src="/agrimitra-logo.jpg" 
                alt="AgriMitra AI" 
                className="w-14 h-14 rounded-full object-cover border-2 border-emerald-600 shadow-md shrink-0"
              />
              <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900">
                  Agri<span className="text-emerald-700">Mitra</span> AI
                </h1>
                <p className="text-xs text-slate-500">
                  Direct Farmer-to-Market Electronic Settlement Invoice
                </p>
                <div className="text-[10px] text-emerald-800 font-bold uppercase mt-0.5">
                  Regulated e-Trading Floor • 0% Intermediary Fee
                </div>
              </div>
            </div>

            <div className="text-right">
              <span className="inline-block px-2.5 py-1 rounded bg-emerald-100 text-emerald-900 text-xs font-black uppercase tracking-wider">
                TRADE SETTLED
              </span>
              <div className="text-xs font-mono font-bold text-slate-600 mt-1">
                {viewingReceipt.id}
              </div>
              <div className="text-[11px] text-slate-400 font-mono">
                Date: {viewingReceipt.settlementDate}
              </div>
            </div>
          </div>

          {/* Seller (Farmer) & Buyer (Trader) Grid */}
          <div className="grid grid-cols-2 gap-6 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
            <div>
              <div className="font-bold text-emerald-900 uppercase tracking-wider mb-1 flex items-center gap-1">
                <User className="w-3.5 h-3.5" />
                <span>Seller (Farmer / कृषक)</span>
              </div>
              <div className="font-extrabold text-sm text-slate-900">{viewingReceipt.farmerName}</div>
              <div className="text-slate-600">{viewingReceipt.farmerLocation}</div>
              <div className="text-slate-500 font-mono">Contact: {viewingReceipt.farmerPhone}</div>
              <div className="text-[10px] text-emerald-700 font-semibold mt-1">
                Zero Commission Applied (100% Payout)
              </div>
            </div>

            <div className="border-l border-slate-200 pl-6">
              <div className="font-bold text-amber-900 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" />
                <span>Buyer (Institutional / खरीदार)</span>
              </div>
              <div className="font-extrabold text-sm text-slate-900">{viewingReceipt.buyerName}</div>
              <div className="text-slate-600">{viewingReceipt.buyerCompany}</div>
              <div className="text-slate-500 font-mono">GSTIN: {viewingReceipt.buyerGstin || '23AAACI1234F1Z5'}</div>
              <div className="text-[10px] text-emerald-700 font-semibold mt-1">
                Payment: Escrow Released from Prepaid Wallet
              </div>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 uppercase font-extrabold border-b border-slate-200">
                <tr>
                  <th className="p-3">Agricultural Produce & Variety</th>
                  <th className="p-3 text-center">Lot Qty</th>
                  <th className="p-3 text-right">Agreed Bid Price</th>
                  <th className="p-3 text-right">Total Settlement Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium">
                <tr>
                  <td className="p-3">
                    <div className="font-extrabold text-slate-900">{viewingReceipt.cropName}</div>
                    <div className="text-[11px] text-slate-500">{viewingReceipt.variety || 'Standard High Yield'}</div>
                    <div className="text-[10px] text-slate-400">Terms: {viewingReceipt.deliveryTerms}</div>
                  </td>
                  <td className="p-3 text-center font-mono font-bold text-slate-800">
                    {viewingReceipt.quantity} Quintals
                  </td>
                  <td className="p-3 text-right font-mono font-bold text-slate-800">
                    ₹{viewingReceipt.finalPricePerUnit}/Qtl
                  </td>
                  <td className="p-3 text-right font-mono font-black text-emerald-800 text-sm">
                    ₹{viewingReceipt.totalAmount.toLocaleString('en-IN')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Totals & Tax Exemption */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pt-2">
            <div className="space-y-1.5 max-w-sm text-[11px] text-slate-500">
              <div className="font-bold text-slate-700">Tax Exemption Declaration:</div>
              <p>
                Agricultural produce supplied directly by a cultivator is exempt from GST under Notification No. 12/2017-Central Tax (Rate). Intermediary brokerage charged: ₹0.00.
              </p>
              <div className="text-[10px] font-mono text-slate-400">
                Ledger Hash: {viewingReceipt.receiptHash}
              </div>
            </div>

            <div className="w-full sm:w-64 bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal:</span>
                <span className="font-mono font-bold">₹{viewingReceipt.totalAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Brokerage / Commission:</span>
                <span className="font-mono font-bold">₹0.00 (Free)</span>
              </div>
              <div className="flex justify-between text-base font-black text-slate-900 border-t border-slate-200 pt-2">
                <span>Net Settled:</span>
                <span className="font-mono text-emerald-800 text-lg">
                  ₹{viewingReceipt.totalAmount.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="text-center pt-1 text-[11px] text-amber-700 font-bold bg-amber-50 p-1 rounded-lg border border-amber-200">
                🪙 Farmer Earned +{viewingReceipt.pointsEarned || 450} Loyalty Points!
              </div>
            </div>
          </div>

          {/* Verification Stamps */}
          <div className="border-t border-slate-200 pt-6 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>Cryptographically Verified on AgriMitra Ledger</span>
            </div>
            <div className="text-right font-mono text-[11px]">
              Weight Slip: {viewingReceipt.weightSlipNo}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
