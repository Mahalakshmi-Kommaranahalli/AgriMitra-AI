import React, { useState } from 'react';
import { X, Smartphone, ShieldCheck, CheckCircle2, User, Building2, MapPin, Globe2, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SCHEDULED_LANGUAGES } from '../../languages/languagesData';

export const AuthModal = ({ isOpen, onClose }) => {
  const { 
    userRole, 
    setUserRole, 
    farmerProfile, 
    setFarmerProfile, 
    buyerProfile, 
    setBuyerProfile, 
    currentLanguage, 
    setCurrentLanguage,
    showToast,
    t 
  } = useApp();

  const [regRole, setRegRole] = useState(userRole);
  const [step, setStep] = useState(1); // 1: Mobile & Basic, 2: OTP Verification
  const [mobileNumber, setMobileNumber] = useState('9876543210');
  const [otpCode, setOtpCode] = useState('');
  const [name, setName] = useState(farmerProfile.name);
  const [location, setLocation] = useState(farmerProfile.location);
  const [company, setCompany] = useState(buyerProfile.company);
  const [gstin, setGstin] = useState(buyerProfile.gstin);
  const [selectedLang, setSelectedLang] = useState(currentLanguage);

  if (!isOpen) return null;

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!mobileNumber || mobileNumber.length < 10) {
      showToast('Please enter a valid 10-digit Indian mobile number', 'error');
      return;
    }
    setStep(2);
    setOtpCode('1234'); // Simulated OTP for instant ease
    showToast(`OTP 1234 sent to +91 ${mobileNumber}`, 'info');
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otpCode !== '1234' && otpCode.length !== 4) {
      showToast('Please enter the 4-digit OTP (hint: 1234)', 'error');
      return;
    }

    if (regRole === 'FARMER') {
      setUserRole('FARMER');
      setFarmerProfile(prev => ({
        ...prev,
        name: name || 'Kisan Bandhu',
        phone: `+91 ${mobileNumber}`,
        location: location || 'Bhopal, Madhya Pradesh',
        language: selectedLang,
        rewardPoints: prev.rewardPoints + 100 // +100 bonus on profile registration!
      }));
      setCurrentLanguage(selectedLang);
      showToast('🎉 Free Farmer Registration Complete! +100 Welcome Points awarded!', 'success');
    } else {
      setUserRole('BUYER');
      setBuyerProfile(prev => ({
        ...prev,
        name: name || 'Wholesale Buyer',
        company: company || 'Agri Agro Logistics Ltd',
        phone: `+91 ${mobileNumber}`,
        gstin: gstin || '23AAACI1234F1Z5'
      }));
      showToast('✅ Buyer Account Verified & Active!', 'success');
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-emerald-900/20">
        
        {/* Modal Top */}
        <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3 mb-3">
            <img 
              src="/agrimitra-logo.jpg" 
              alt="AgriMitra AI" 
              className="w-12 h-12 rounded-full object-cover ring-2 ring-emerald-400 shadow-md shrink-0"
            />
            <div>
              <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-200 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>AgriMitra AI Digital ID</span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-white leading-tight">
                {regRole === 'FARMER' ? '100% Free Farmer Registration' : 'Verified Institutional Buyer'}
              </h2>
            </div>
          </div>
          <p className="text-xs text-emerald-100">
            {regRole === 'FARMER' 
              ? 'Zero registration fees • Zero commission charges • 22 Indian Languages' 
              : 'Direct procurement access to farmer produce lots nationwide'}
          </p>

          {/* Role Choice */}
          <div className="flex items-center space-x-2 bg-emerald-950/60 p-1 rounded-xl mt-4 border border-emerald-500/30 text-xs font-bold">
            <button
              type="button"
              onClick={() => setRegRole('FARMER')}
              className={`flex-1 py-1.5 rounded-lg transition-all ${
                regRole === 'FARMER' ? 'bg-emerald-600 text-white shadow-xs' : 'text-emerald-200 hover:text-white'
              }`}
            >
              👨‍🌾 Farmer (Free Account)
            </button>
            <button
              type="button"
              onClick={() => setRegRole('BUYER')}
              className={`flex-1 py-1.5 rounded-lg transition-all ${
                regRole === 'BUYER' ? 'bg-amber-600 text-white shadow-xs' : 'text-emerald-200 hover:text-white'
              }`}
            >
              💼 Buyer / Trader
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {step === 1 ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Full Name (पूरा नाम)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rameshwar Patel"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Mobile Number (मोबाइल नंबर - OTP हेतु)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs font-bold text-slate-500">+91</span>
                  <input
                    type="tel"
                    maxLength={10}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="98765 43210"
                    className="w-full pl-12 pr-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 font-mono font-bold"
                    required
                  />
                </div>
              </div>

              {regRole === 'FARMER' ? (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Mandi / Farm District (स्थान व जिला)
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Sehore, Madhya Pradesh"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 font-medium"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1">
                      <Globe2 className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Preferred Indian Language (पसंदीदा भाषा)</span>
                    </label>
                    <select
                      value={selectedLang}
                      onChange={(e) => setSelectedLang(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white font-medium"
                    >
                      {SCHEDULED_LANGUAGES.map(lang => (
                        <option key={lang.code} value={lang.code}>
                          {lang.native} ({lang.name}) - {lang.region}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Company / Organization Name
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. ITC Agri Business Division"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 font-medium"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      GSTIN Number
                    </label>
                    <input
                      type="text"
                      value={gstin}
                      onChange={(e) => setGstin(e.target.value)}
                      placeholder="e.g. 23AAACI1234F1Z5"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 font-mono font-bold"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-800 text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <Smartphone className="w-4 h-4" />
                <span>Send Verification OTP</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="text-center p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-900">
                Enter the 4-digit OTP sent to <strong>+91 {mobileNumber}</strong>. (Auto-filled: <strong>1234</strong>)
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1 text-center">
                  Verification Code (OTP)
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-40 mx-auto text-center tracking-widest text-2xl font-black font-mono py-2 rounded-xl border-2 border-emerald-600 focus:outline-none bg-white block"
                  autoFocus
                  required
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-800 text-white rounded-xl text-xs font-black shadow-md"
                >
                  Verify & Finish Registration
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
