import React, { useState } from 'react';
import { X, Sprout, Upload, Sparkles, CheckCircle2, ShieldCheck, MapPin, Calendar, HelpCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CROPS_CATALOG } from '../../services/mandiDataService';

export const CreateListingModal = ({ isOpen, onClose }) => {
  const { addProduceListing, farmerProfile, t } = useApp();

  const [selectedCropId, setSelectedCropId] = useState(CROPS_CATALOG[0].id);
  const [variety, setVariety] = useState(CROPS_CATALOG[0].variety);
  const [quantity, setQuantity] = useState('100');
  const [qualityGrade, setQualityGrade] = useState('Grade A');
  const [minPrice, setMinPrice] = useState(CROPS_CATALOG[0].baseBenchmarkPrice.toString());
  const [expectedPrice, setExpectedPrice] = useState((CROPS_CATALOG[0].baseBenchmarkPrice * 1.1).toFixed(0));
  const [harvestDate, setHarvestDate] = useState(new Date().toISOString().split('T')[0]);
  const [location, setLocation] = useState(farmerProfile.location);
  const [imageIndex, setImageIndex] = useState(0);

  if (!isOpen) return null;

  const currentCrop = CROPS_CATALOG.find(c => c.id === selectedCropId) || CROPS_CATALOG[0];

  const handleCropChange = (cropId) => {
    setSelectedCropId(cropId);
    const crop = CROPS_CATALOG.find(c => c.id === cropId);
    if (crop) {
      setVariety(crop.variety);
      setMinPrice(crop.baseBenchmarkPrice.toString());
      setExpectedPrice((crop.baseBenchmarkPrice * 1.12).toFixed(0));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!quantity || !minPrice || !expectedPrice) return;

    addProduceListing({
      cropId: currentCrop.id,
      cropName: currentCrop.name,
      variety,
      quantity: Number(quantity),
      qualityGrade,
      harvestDate,
      minPrice: Number(minPrice),
      expectedPrice: Number(expectedPrice),
      location,
      images: [currentCrop.image]
    });

    onClose();
  };

  const estimatedTotal = Number(quantity || 0) * Number(expectedPrice || 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-emerald-900/20">
        
        {/* Header */}
        <div className="relative bg-gradient-to-r from-emerald-800 to-emerald-700 text-white p-6 rounded-t-3xl">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center space-x-3 mb-2">
            <span className="p-2.5 bg-emerald-600/60 rounded-xl border border-emerald-400/30">
              <Sprout className="w-6 h-6 text-white" />
            </span>
            <div>
              <h2 className="text-xl font-black">{t('listProduce')}</h2>
              <p className="text-xs text-emerald-100">{t('noCommission')}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2 bg-emerald-900/40 border border-emerald-400/30 rounded-xl px-3 py-2 mt-3 text-xs text-emerald-100">
            <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
            <span>Listing your crop automatically grants <strong>+50 Loyalty Reward Points</strong> to your farmer account!</span>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          {/* Select Crop */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Crop Category (फसल चुनें)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {CROPS_CATALOG.map((crop) => (
                <button
                  type="button"
                  key={crop.id}
                  onClick={() => handleCropChange(crop.id)}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all ${
                    selectedCropId === crop.id
                      ? 'border-emerald-600 bg-emerald-50/80 ring-2 ring-emerald-500/20 shadow-xs'
                      : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-2xl mb-1">{crop.icon}</span>
                  <span className="text-xs font-bold text-slate-800 line-clamp-1">{crop.name.split('(')[0]}</span>
                  <span className="text-[10px] text-slate-500 font-mono">MSP: ₹{crop.msp}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Variety & Grade */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Crop Variety / बीज किस्म
              </label>
              <input
                type="text"
                value={variety}
                onChange={(e) => setVariety(e.target.value)}
                placeholder="e.g. Sharbati, Pusa 1121, F1 Hybrid"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Quality Grade / गुणवत्ता श्रेणी
              </label>
              <select
                value={qualityGrade}
                onChange={(e) => setQualityGrade(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 font-medium"
              >
                <option value="Grade A">Grade A - Premium / Export Quality (Clean & Sorted)</option>
                <option value="Grade B">Grade B - Standard APMC Mandi Quality</option>
                <option value="Grade C">Grade C - Processing / Bulk Industrial Grade</option>
              </select>
            </div>
          </div>

          {/* Quantity & Harvest Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Available Quantity (क्विंटल में)
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="1"
                  max="10000"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full pl-3.5 pr-16 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 font-bold"
                  required
                />
                <span className="absolute right-3 top-2.5 text-xs font-bold text-slate-400">
                  Quintals
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Harvest Date / कटाई तिथि
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={harvestDate}
                  onChange={(e) => setHarvestDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 font-medium"
                  required
                />
              </div>
            </div>
          </div>

          {/* Reserve Floor Price & Expected Selling Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200">
            <div>
              <label className="block text-xs font-bold text-emerald-950 uppercase tracking-wider mb-1 flex items-center justify-between">
                <span>{t('minPrice')} (₹/Qtl)</span>
                <span className="text-[10px] text-emerald-700 font-normal">Floor Price</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-emerald-800 font-bold text-sm">₹</span>
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 text-sm rounded-lg border border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white font-mono font-bold"
                  required
                />
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Bids below this floor price will not be accepted.</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-emerald-950 uppercase tracking-wider mb-1 flex items-center justify-between">
                <span>{t('expectedPrice')} (₹/Qtl)</span>
                <span className="text-[10px] text-emerald-700 font-normal">Target Price</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-emerald-800 font-bold text-sm">₹</span>
                <input
                  type="number"
                  value={expectedPrice}
                  onChange={(e) => setExpectedPrice(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 text-sm rounded-lg border border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white font-mono font-bold"
                  required
                />
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Target expected rate you wish to receive.</p>
            </div>
          </div>

          {/* Farm Location */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-700" />
              <span>Farm Pickup Location / खेत का पता व मंडी</span>
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Sehore District, Near Bhopal APMC Mandi, Madhya Pradesh"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 font-medium"
              required
            />
          </div>

          {/* Estimated Value Banner */}
          <div className="flex items-center justify-between p-4 bg-slate-900 text-white rounded-2xl">
            <div>
              <div className="text-[11px] text-slate-400 uppercase tracking-wider">Estimated Total Lot Value</div>
              <div className="text-xl sm:text-2xl font-black font-mono text-emerald-400">
                ₹{estimatedTotal.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-slate-400">Projected Reward</div>
              <div className="text-sm font-bold text-amber-400 flex items-center gap-1 justify-end">
                <span>🪙 +{Math.floor(estimatedTotal / 500) + 250} Pts</span>
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-800 hover:to-green-700 text-white font-bold text-xs shadow-lg shadow-emerald-700/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Publish to Live Bidding Market</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
