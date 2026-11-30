import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Coins, 
  Award, 
  Sparkles, 
  CheckCircle, 
  Truck, 
  ShieldCheck, 
  Sliders, 
  SlidersHorizontal,
  ChevronRight,
  Package,
  Clock,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AGRI_STORE_ITEMS } from '../../services/storeDataService';

export const RewardRedemptionStore = () => {
  const { farmerProfile, storeOrders, redeemStoreProduct, t } = useApp();

  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [activeTab, setActiveTab] = useState('CATALOG'); // 'CATALOG' or 'ORDERS'
  const [selectedProductForRedeem, setSelectedProductForRedeem] = useState(null);
  const [pointsToApply, setPointsToApply] = useState(0);

  const categories = ['ALL', 'Machinery', 'Irrigation', 'Fertilizers', 'Seeds', 'Crop Protection'];

  const filteredItems = AGRI_STORE_ITEMS.filter(item => 
    selectedCategory === 'ALL' || item.category === selectedCategory
  );

  const handleOpenRedeemModal = (item) => {
    setSelectedProductForRedeem(item);
    const maxUsable = Math.min(farmerProfile.rewardPoints, item.maxPointsRedeemable);
    setPointsToApply(maxUsable);
  };

  const handleConfirmRedeem = () => {
    if (!selectedProductForRedeem) return;
    const ok = redeemStoreProduct(selectedProductForRedeem, pointsToApply);
    if (ok) {
      setSelectedProductForRedeem(null);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 w-full max-w-full overflow-hidden pb-16 sm:pb-0">
      
      {/* Loyalty Reward Points Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-amber-400/40">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 pointer-events-none flex items-center justify-end pr-8">
          <span className="text-[140px]">🪙</span>
        </div>

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center space-x-2 bg-black/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-amber-100">
            <Sparkles className="w-4 h-4 text-yellow-200" />
            <span>Kisan Loyalty Credits & Exclusive Corporate Subsidies</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-wider text-amber-100 font-extrabold">
                Current Available Balance
              </div>
              <div className="text-3xl sm:text-5xl font-black font-mono tracking-tight text-white flex items-center gap-2">
                <span>{farmerProfile.rewardPoints}</span>
                <span className="text-xl sm:text-2xl font-sans font-bold text-amber-200">Loyalty Points</span>
              </div>
              <p className="text-xs text-amber-100 mt-1">
                Value: Up to <strong>₹{(farmerProfile.rewardPoints * 20).toLocaleString('en-IN')}</strong> direct discount on farm machinery, solar pumps, certified seeds & IFFCO fertilizers.
              </p>
            </div>

            {/* Quick point earning summary */}
            <div className="bg-black/25 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-xs space-y-1.5 shrink-0">
              <div className="font-bold text-yellow-200 text-xs uppercase tracking-wider">How to earn more:</div>
              <div className="flex items-center justify-between gap-4 text-amber-100">
                <span>List new produce:</span>
                <strong className="text-white">+50 Pts</strong>
              </div>
              <div className="flex items-center justify-between gap-4 text-amber-100">
                <span>Finalize trade:</span>
                <strong className="text-white">200+ Pts</strong>
              </div>
              <div className="flex items-center justify-between gap-4 text-amber-100">
                <span>Grade A produce bonus:</span>
                <strong className="text-white">+50 Pts</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        
        {/* Toggle between Store and My Orders */}
        <div className="flex items-center space-x-2 bg-slate-100 p-1 rounded-2xl w-fit">
          <button
            onClick={() => setActiveTab('CATALOG')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'CATALOG'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-700 hover:text-emerald-800'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Equipment & Seeds Catalog</span>
          </button>
          
          <button
            onClick={() => setActiveTab('ORDERS')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all relative ${
              activeTab === 'ORDERS'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-700 hover:text-emerald-800'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>My Orders ({storeOrders.length})</span>
          </button>
        </div>

        {/* Category Filters */}
        {activeTab === 'CATALOG' && (
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat === 'ALL' ? 'All Products' : cat}
              </button>
            ))}
          </div>
        )}

      </div>

      {/* Store Catalog View */}
      {activeTab === 'CATALOG' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map(item => {
            const maxSavings = item.maxPointsRedeemable * item.pointConversionRate;
            const canAffordPoints = farmerProfile.rewardPoints >= 50;

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  {/* Image & Sponsor Badge */}
                  <div className="relative h-48 overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute top-3 left-3">
                      <span className="bg-emerald-900/90 text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-lg backdrop-blur-md border border-emerald-400/30">
                        {item.category}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="inline-block bg-slate-950/85 text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-lg backdrop-blur-md border border-amber-400/20 line-clamp-1">
                        ⭐ {item.sponsorTag}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-3">
                    <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      {item.brand}
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900 leading-snug line-clamp-2">
                      {item.name}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2">
                      {item.description}
                    </p>

                    {/* Specs Pills */}
                    <div className="flex flex-wrap gap-1">
                      {item.specs.slice(0, 2).map((sp, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-600 text-[10px] px-2 py-0.5 rounded font-medium">
                          {sp}
                        </span>
                      ))}
                    </div>

                    {/* Price Breakdown */}
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                      <div className="flex items-center justify-between text-xs text-slate-400 line-through">
                        <span>Standard MRP:</span>
                        <span className="font-mono">₹{item.originalPrice.toLocaleString('en-IN')}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700">Farmer Price:</span>
                        <span className="text-base font-black font-mono text-emerald-800">
                          ₹{item.memberPrice.toLocaleString('en-IN')}
                        </span>
                      </div>

                      <div className="text-[10px] font-extrabold text-amber-700 bg-amber-50 p-1.5 rounded-lg border border-amber-200/80 flex items-center justify-between">
                        <span>Save up to with points:</span>
                        <span className="font-mono">-₹{maxSavings.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Redeem CTA */}
                <div className="p-5 pt-0">
                  <button
                    onClick={() => handleOpenRedeemModal(item)}
                    className="w-full py-2.5 px-4 bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-800 hover:to-green-700 text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center justify-center space-x-1.5"
                  >
                    <Coins className="w-4 h-4 text-amber-300" />
                    <span>Redeem with Loyalty Points</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'ORDERS' && (
        <div className="space-y-4">
          {storeOrders.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 max-w-lg mx-auto">
              <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="font-extrabold text-slate-800 text-base">No Equipment Orders Yet</h3>
              <p className="text-xs text-slate-500 mt-1">
                Use your earned loyalty reward points to purchase seeds, fertilizers and machinery with company-sponsored discounts.
              </p>
              <button
                onClick={() => setActiveTab('CATALOG')}
                className="mt-4 px-5 py-2 bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md"
              >
                Browse Equipment Catalog
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {storeOrders.map(order => (
                <div
                  key={order.orderId}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start space-x-4">
                    <img
                      src={order.item.image}
                      alt={order.item.name}
                      className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-slate-500">#{order.orderId}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
                          {order.status}
                        </span>
                      </div>
                      <h4 className="font-extrabold text-sm text-slate-900 mt-0.5">{order.item.name}</h4>
                      <p className="text-xs text-slate-500">{order.item.brand} • Ordered on: {order.orderDate}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-3 md:pt-0">
                    <div className="text-right">
                      <div className="text-xs text-slate-500">
                        Points Redeemed: <strong className="text-amber-700">🪙 {order.pointsRedeemed} Pts</strong>
                      </div>
                      <div className="text-xs text-emerald-700 font-semibold">
                        Discount Applied: -₹{order.discountAmount.toLocaleString('en-IN')}
                      </div>
                      <div className="text-base font-black font-mono text-slate-900 mt-0.5">
                        Paid: ₹{order.finalPrice.toLocaleString('en-IN')}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[11px] text-slate-500 block">Est. Delivery</span>
                      <span className="text-xs font-bold text-slate-700 flex items-center gap-1 justify-end">
                        <Truck className="w-3.5 h-3.5 text-emerald-600" />
                        {order.estimatedDelivery}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Redemption Calculator Modal */}
      {selectedProductForRedeem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-black text-base text-slate-900">Redeem Farmer Loyalty Discount</h3>
                <p className="text-xs text-slate-500">{selectedProductForRedeem.name}</p>
              </div>
              <button
                onClick={() => setSelectedProductForRedeem(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                ✕
              </button>
            </div>

            {/* Point slider */}
            <div className="space-y-3 bg-amber-50/70 p-4 rounded-2xl border border-amber-200">
              <div className="flex items-center justify-between text-xs font-bold text-amber-950">
                <span>Loyalty Points to Redeem:</span>
                <span className="text-sm font-black font-mono text-amber-700">{pointsToApply} Pts</span>
              </div>

              <input
                type="range"
                min="0"
                max={Math.min(farmerProfile.rewardPoints, selectedProductForRedeem.maxPointsRedeemable)}
                step="10"
                value={pointsToApply}
                onChange={(e) => setPointsToApply(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />

              <div className="flex justify-between text-[11px] text-slate-500">
                <span>0 Pts (₹0 off)</span>
                <span>Max Redeemable: {Math.min(farmerProfile.rewardPoints, selectedProductForRedeem.maxPointsRedeemable)} Pts</span>
              </div>

              <div className="text-xs text-amber-900 font-semibold border-t border-amber-200/80 pt-2 flex items-center justify-between">
                <span>Conversion: 1 Pt = ₹{selectedProductForRedeem.pointConversionRate} discount</span>
                <strong className="text-emerald-800 font-mono text-sm">
                  -₹{(pointsToApply * selectedProductForRedeem.pointConversionRate).toLocaleString('en-IN')} OFF
                </strong>
              </div>
            </div>

            {/* Price Summary */}
            <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Product Member Price:</span>
                <span className="font-mono">₹{selectedProductForRedeem.memberPrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold">
                <span>Loyalty Credit Applied:</span>
                <span className="font-mono">-₹{(pointsToApply * selectedProductForRedeem.pointConversionRate).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-base font-black text-white border-t border-slate-700 pt-2 mt-1">
                <span>Final Payable Price:</span>
                <span className="font-mono text-amber-300 text-lg">
                  ₹{Math.max(0, selectedProductForRedeem.memberPrice - (pointsToApply * selectedProductForRedeem.pointConversionRate)).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedProductForRedeem(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmRedeem}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-800 text-white font-black text-xs shadow-md"
              >
                Confirm & Place Order
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
