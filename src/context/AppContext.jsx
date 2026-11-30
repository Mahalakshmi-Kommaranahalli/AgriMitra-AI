import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { INITIAL_PRODUCE_LISTINGS, MARKET_COMPETITORS, calculateRewardPoints } from '../services/biddingEngine';
import { SCHEDULED_LANGUAGES, getLanguageByCode } from '../languages/languagesData';
import { t } from '../languages/translations';
import { AGRI_STORE_ITEMS } from '../services/storeDataService';
import { INITIAL_BOOKINGS } from '../services/logisticsService';

const AppContext = createContext();

const BROADCAST_CHANNEL_NAME = 'agrimitra_sync_channel';

export const AppProvider = ({ children }) => {
  // Current user state
  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem('agri_user_role') || 'FARMER';
  });

  const [farmerProfile, setFarmerProfile] = useState(() => {
    const saved = localStorage.getItem('agri_farmer_profile');
    if (saved) return JSON.parse(saved);
    return {
      id: 'FARM-8821',
      name: 'Rameshwar Patel (रामेश्वर पटेल)',
      phone: '+91 98765 43210',
      location: 'Sehore, Madhya Pradesh',
      cropsGrown: ['Wheat', 'Soybean', 'Gram'],
      landSize: '8.5 Acres',
      language: 'en',
      rewardPoints: 450,
      isRegisteredFree: true,
      registeredAt: '2026-01-15'
    };
  });

  const [buyerProfile, setBuyerProfile] = useState(() => {
    const saved = localStorage.getItem('agri_buyer_profile');
    if (saved) return JSON.parse(saved);
    return {
      id: 'BUYER-01',
      name: 'ITC e-Choupal Sourcing',
      company: 'ITC Agri Business Division',
      phone: '+91 91234 56789',
      location: 'Indore Mandi Hub, MP',
      gstin: '23AAACI1234F1Z5',
      rating: 4.9,
      walletBalance: 850000, // ₹8,50,000 prepaid balance
      walletTransactions: [
        {
          id: 'WTX-101',
          type: 'CREDIT',
          amount: 500000,
          method: 'HDFC Corporate NetBanking',
          timestamp: '2026-11-28 09:30 AM',
          status: 'SUCCESS',
          balanceAfter: 500000
        },
        {
          id: 'WTX-102',
          type: 'CREDIT',
          amount: 350000,
          method: 'UPI Business Autopay',
          timestamp: '2026-11-29 02:15 PM',
          status: 'SUCCESS',
          balanceAfter: 850000
        }
      ]
    };
  });

  // Current active language: English as Main default, with instant toggle to Kannada
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    const saved = localStorage.getItem('agri_lang_preference_v3');
    if (saved) return saved;
    // Clear old default if it was 'hi'
    localStorage.removeItem('agri_language');
    localStorage.setItem('agri_lang_preference_v3', 'en');
    return 'en';
  });

  // Navigation tab
  const [activeTab, setActiveTab] = useState('MARKET'); // 'MARKET', 'BIDDING', 'STORE', 'INTELLIGENCE', 'ADMIN'

  // Listings data
  const [listings, setListings] = useState(() => {
    const saved = localStorage.getItem('agri_listings');
    if (saved) return JSON.parse(saved);
    return INITIAL_PRODUCE_LISTINGS;
  });

  // Currently focused listing in Live Bidding Room
  const [selectedListingId, setSelectedListingId] = useState('LIST-101');

  // Transactions finalized
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('agri_transactions');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'TXN-AGRI-2026-8812',
        listingId: 'LIST-098',
        cropName: 'Desi Tomato (F1 Hybrid)',
        farmerName: 'Rameshwar Patel',
        farmerPhone: '+91 98765 43210',
        buyerName: 'Reliance Retail Fresh Agro',
        buyerGstin: '27AABCR1234M1Z2',
        quantity: 120,
        unit: 'Quintal',
        finalPricePerUnit: 2750,
        totalAmount: 330000,
        settlementDate: '2026-11-27 16:40:00',
        status: 'SETTLED',
        pointsEarned: 860,
        paymentMode: 'Buyer Prepaid Wallet (Instant Escrow Release)',
        receiptHash: 'SHA256:7e98a3b2c1409f872d8e41',
        deliveryTerms: 'Cold Van Farm Gate Pickup',
        weightSlipNo: 'WS-MH-2026-992'
      }
    ];
  });

  // Orders in Agri Equipment Store
  const [storeOrders, setStoreOrders] = useState(() => {
    const saved = localStorage.getItem('agri_store_orders');
    if (saved) return JSON.parse(saved);
    return [];
  });

  // Smart Logistics & Transport Bookings
  const [logisticsBookings, setLogisticsBookings] = useState(() => {
    const saved = localStorage.getItem('agrimitra_logistics_v1');
    if (saved) return JSON.parse(saved);
    return INITIAL_BOOKINGS;
  });

  useEffect(() => {
    localStorage.setItem('agrimitra_logistics_v1', JSON.stringify(logisticsBookings));
  }, [logisticsBookings]);

  // Real-time market competitor simulation toggle
  const [isLiveSimActive, setIsLiveSimActive] = useState(true);

  // Digital Receipt Modal
  const [viewingReceipt, setViewingReceipt] = useState(null);

  // Notification Toast
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Broadcast Channel for true multi-window synchronization
  useEffect(() => {
    let channel;
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      channel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
      channel.onmessage = (event) => {
        const { type, payload } = event.data;
        if (type === 'SYNC_LISTINGS') {
          setListings(payload);
        } else if (type === 'SYNC_TRANSACTIONS') {
          setTransactions(payload);
        } else if (type === 'NEW_BID_ALERT') {
          showToast(`🔔 New Live Bid placed on ${payload.cropName}: ₹${payload.bidPrice}/Qtl by ${payload.buyerName}`, 'info');
        }
      };
    }
    return () => {
      if (channel) channel.close();
    };
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('agri_user_role', userRole);
  }, [userRole]);

  useEffect(() => {
    localStorage.setItem('agri_farmer_profile', JSON.stringify(farmerProfile));
  }, [farmerProfile]);

  useEffect(() => {
    localStorage.setItem('agri_buyer_profile', JSON.stringify(buyerProfile));
  }, [buyerProfile]);

  useEffect(() => {
    localStorage.setItem('agri_lang_preference_v3', currentLanguage);
  }, [currentLanguage]);

  useEffect(() => {
    localStorage.setItem('agri_listings', JSON.stringify(listings));
  }, [listings]);

  useEffect(() => {
    localStorage.setItem('agri_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('agri_store_orders', JSON.stringify(storeOrders));
  }, [storeOrders]);

  // Periodic simulated competitive bidding tick
  useEffect(() => {
    if (!isLiveSimActive) return;

    const interval = setInterval(() => {
      setListings((prevListings) => {
        // Find an active listing
        const activeListings = prevListings.filter(l => l.status === 'ACTIVE');
        if (activeListings.length === 0) return prevListings;

        // Pick one randomly
        const target = activeListings[Math.floor(Math.random() * activeListings.length)];
        const competitor = MARKET_COMPETITORS[Math.floor(Math.random() * MARKET_COMPETITORS.length)];

        // Increment bid by ₹10 to ₹50
        const increment = (Math.floor(Math.random() * 4) + 1) * 10;
        const newBidPrice = (target.currentHighestBid || target.minPrice) + increment;

        // If bid exceeds 130% of expected price, skip to keep realistic
        if (newBidPrice > target.expectedPrice * 1.25) return prevListings;

        const newBid = {
          bidId: `BID-${Date.now().toString().slice(-4)}`,
          buyerId: `COMP-${Math.floor(Math.random() * 900) + 100}`,
          buyerName: competitor.name,
          company: competitor.company,
          bidPrice: newBidPrice,
          quantity: target.quantity,
          totalAmount: newBidPrice * target.quantity,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          deliveryTerms: 'Ex-Farm Gate Direct Pickup',
          status: 'LEADING',
          buyerRating: competitor.rating,
          verified: true,
          tickDirection: 'UP'
        };

        return prevListings.map(item => {
          if (item.id === target.id) {
            // Update previous bids to OUTBID
            const updatedBids = (item.bids || []).map(b => ({
              ...b,
              status: 'OUTBID',
              tickDirection: null
            }));
            return {
              ...item,
              currentHighestBid: newBidPrice,
              bids: [newBid, ...updatedBids]
            };
          }
          return item;
        });
      });
    }, 14000); // Trigger a realistic competitive bid every 14 seconds

    return () => clearInterval(interval);
  }, [isLiveSimActive]);

  // Actions
  const addProduceListing = (newListingData) => {
    const newId = `LIST-${Date.now().toString().slice(-4)}`;
    const fullListing = {
      id: newId,
      farmerId: farmerProfile.id,
      farmerName: farmerProfile.name,
      phone: farmerProfile.phone,
      location: newListingData.location || farmerProfile.location,
      cropId: newListingData.cropId,
      cropName: newListingData.cropName,
      variety: newListingData.variety || 'Standard High Yield',
      quantity: Number(newListingData.quantity),
      qualityGrade: newListingData.qualityGrade || 'Grade A',
      harvestDate: newListingData.harvestDate || new Date().toISOString().split('T')[0],
      minPrice: Number(newListingData.minPrice),
      expectedPrice: Number(newListingData.expectedPrice),
      currentHighestBid: Number(newListingData.minPrice),
      status: 'ACTIVE',
      listedAt: new Date().toISOString(),
      expiryHoursRemaining: 24,
      images: newListingData.images && newListingData.images.length > 0 
        ? newListingData.images 
        : ['https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80'],
      bids: []
    };

    setListings(prev => [fullListing, ...prev]);

    // Award +50 Reward points for listing produce!
    setFarmerProfile(prev => ({
      ...prev,
      rewardPoints: prev.rewardPoints + 50
    }));

    showToast(`🎉 Produce listed successfully! You earned +50 Loyalty Points!`, 'success');

    // Sync across tabs
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      const channel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
      channel.postMessage({ type: 'SYNC_LISTINGS', payload: [fullListing, ...listings] });
      channel.close();
    }

    return newId;
  };

  const placeBid = (listingId, bidPrice, deliveryTerms = 'Ex-Farm Gate Direct Pickup') => {
    const listing = listings.find(l => l.id === listingId);
    if (!listing) return { success: false, error: 'Listing not found' };

    const totalAmount = bidPrice * listing.quantity;

    // Check Buyer Wallet Balance
    if (buyerProfile.walletBalance < totalAmount) {
      return {
        success: false,
        error: `Insufficient prepaid wallet balance! Deal requires ₹${totalAmount.toLocaleString('en-IN')}, but available balance is ₹${buyerProfile.walletBalance.toLocaleString('en-IN')}. Please add funds to proceed.`
      };
    }

    const newBid = {
      bidId: `BID-${Date.now().toString().slice(-4)}`,
      buyerId: buyerProfile.id,
      buyerName: buyerProfile.name,
      company: buyerProfile.company,
      bidPrice: Number(bidPrice),
      quantity: listing.quantity,
      totalAmount: totalAmount,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      deliveryTerms: deliveryTerms,
      status: 'LEADING',
      buyerRating: buyerProfile.rating,
      verified: true,
      tickDirection: 'UP'
    };

    const updatedListings = listings.map(l => {
      if (l.id === listingId) {
        const outbidExisting = (l.bids || []).map(b => ({ ...b, status: 'OUTBID', tickDirection: null }));
        return {
          ...l,
          currentHighestBid: Number(bidPrice),
          bids: [newBid, ...outbidExisting]
        };
      }
      return l;
    });

    setListings(updatedListings);
    showToast(`✅ Bid of ₹${bidPrice}/Qtl placed successfully on ${listing.cropName}!`, 'success');

    // Sync across tabs
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      const channel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
      channel.postMessage({
        type: 'NEW_BID_ALERT',
        payload: {
          cropName: listing.cropName,
          bidPrice: bidPrice,
          buyerName: buyerProfile.name
        }
      });
      channel.postMessage({ type: 'SYNC_LISTINGS', payload: updatedListings });
      channel.close();
    }

    return { success: true, bid: newBid };
  };

  const acceptBid = (listingId, bidId) => {
    const listing = listings.find(l => l.id === listingId);
    if (!listing) return;

    const acceptedBid = listing.bids.find(b => b.bidId === bidId);
    if (!acceptedBid) return;

    // Update listing status
    const updatedListings = listings.map(l => {
      if (l.id === listingId) {
        return {
          ...l,
          status: 'ACCEPTED',
          acceptedBid: acceptedBid,
          bids: l.bids.map(b => ({
            ...b,
            status: b.bidId === bidId ? 'ACCEPTED' : 'REJECTED'
          }))
        };
      }
      return l;
    });

    setListings(updatedListings);

    // Calculate Reward Points for farmer
    const pointsEarned = calculateRewardPoints(acceptedBid.totalAmount, listing.qualityGrade);

    // Award Points to Farmer
    setFarmerProfile(prev => ({
      ...prev,
      rewardPoints: prev.rewardPoints + pointsEarned
    }));

    // Deduct totalAmount from Buyer Wallet & Record Transaction
    if (acceptedBid.buyerId === buyerProfile.id) {
      setBuyerProfile(prev => ({
        ...prev,
        walletBalance: prev.walletBalance - acceptedBid.totalAmount,
        walletTransactions: [
          {
            id: `WTX-${Date.now().toString().slice(-4)}`,
            type: 'DEBIT',
            amount: acceptedBid.totalAmount,
            description: `Payment for ${listing.cropName} (${acceptedBid.quantity} Qtl @ ₹${acceptedBid.bidPrice})`,
            timestamp: new Date().toLocaleString(),
            status: 'SUCCESS',
            balanceAfter: prev.walletBalance - acceptedBid.totalAmount
          },
          ...prev.walletTransactions
        ]
      }));
    }

    // Create official transaction receipt
    const newTxn = {
      id: `TXN-AGRI-${Date.now().toString().slice(-6)}`,
      listingId: listing.id,
      cropName: listing.cropName,
      variety: listing.variety,
      farmerName: listing.farmerName,
      farmerPhone: listing.phone,
      farmerLocation: listing.location,
      buyerName: acceptedBid.buyerName,
      buyerCompany: acceptedBid.company,
      quantity: acceptedBid.quantity,
      unit: 'Quintal',
      finalPricePerUnit: acceptedBid.bidPrice,
      totalAmount: acceptedBid.totalAmount,
      settlementDate: new Date().toLocaleString(),
      status: 'SETTLED',
      pointsEarned: pointsEarned,
      paymentMode: 'Buyer Prepaid Wallet (Instant Settlement)',
      receiptHash: `SHA256:${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
      deliveryTerms: acceptedBid.deliveryTerms,
      weightSlipNo: `WS-MANDI-${Math.floor(Math.random() * 90000) + 10000}`
    };

    setTransactions(prev => [newTxn, ...prev]);

    // Confetti celebration
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#22c55e', '#16a34a', '#f59e0b', '#38bdf8']
      });
    } catch (e) {
      // ignore
    }

    showToast(`🎉 Deal Finalized! Farmer earned +${pointsEarned} Loyalty Points! Wallet settled.`, 'success');

    // Auto open digital receipt
    setViewingReceipt(newTxn);

    // Sync across tabs
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      const channel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
      channel.postMessage({ type: 'SYNC_LISTINGS', payload: updatedListings });
      channel.postMessage({ type: 'SYNC_TRANSACTIONS', payload: [newTxn, ...transactions] });
      channel.close();
    }
  };

  const rejectBid = (listingId, bidId) => {
    setListings(prev => prev.map(l => {
      if (l.id === listingId) {
        return {
          ...l,
          bids: l.bids.map(b => b.bidId === bidId ? { ...b, status: 'REJECTED' } : b)
        };
      }
      return l;
    }));
    showToast('Bid declined by farmer.', 'info');
  };

  // One-Click Direct Produce Sale from AI Voice Advice
  const directSellFromAIAdvice = (dealData) => {
    if (!dealData) return null;
    const cropName = dealData.cropName || 'Desi Tomato (F1 Hybrid)';
    const quantity = Number(dealData.quantity) || 5;
    const pricePerUnit = Number(dealData.pricePerUnit) || 2050;
    const totalAmount = Number(dealData.totalAmount) || (quantity * pricePerUnit);
    const buyerName = dealData.buyerName || 'Reliance Retail Fresh Agro';
    const buyerCompany = dealData.buyerCompany || 'Reliance Retail Ltd (Agri Division)';
    const deliveryTerms = dealData.deliveryTerms || 'Farm-Gate Direct Pickup (Included)';

    const pointsEarned = calculateRewardPoints(totalAmount, 'Grade A');

    // Update farmer loyalty points
    setFarmerProfile(prev => ({
      ...prev,
      rewardPoints: prev.rewardPoints + pointsEarned
    }));

    // Create official transaction
    const newTxn = {
      id: `TXN-AGRI-${Date.now().toString().slice(-6)}`,
      listingId: `LIST-DIR-${Date.now().toString().slice(-4)}`,
      cropName: cropName,
      variety: 'Table Hybrid (Grade-A)',
      farmerName: farmerProfile.name,
      farmerPhone: farmerProfile.phone,
      farmerLocation: farmerProfile.location,
      buyerName: buyerName,
      buyerCompany: buyerCompany,
      quantity: quantity,
      unit: dealData.unit || 'Quintal',
      finalPricePerUnit: pricePerUnit,
      totalAmount: totalAmount,
      settlementDate: new Date().toLocaleString(),
      status: 'SETTLED',
      pointsEarned: pointsEarned,
      paymentMode: 'Buyer Prepaid Wallet (Instant Settlement)',
      receiptHash: `SHA256:${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
      deliveryTerms: deliveryTerms,
      weightSlipNo: `WS-MANDI-${Math.floor(Math.random() * 90000) + 10000}`
    };

    setTransactions(prev => [newTxn, ...prev]);

    // Confetti celebration
    try {
      confetti({
        particleCount: 130,
        spread: 85,
        origin: { y: 0.55 },
        colors: ['#22c55e', '#16a34a', '#f59e0b', '#38bdf8', '#e11d48']
      });
    } catch (e) {}

    showToast(`🎉 Sold ${quantity} Qtl ${cropName} to ${buyerName}! ₹${totalAmount.toLocaleString()} Settled! +${pointsEarned} Pts!`, 'success');
    setViewingReceipt(newTxn);
    return newTxn;
  };

  const addWalletFunds = (amount, method = 'UPI Instant') => {
    const numAmount = Number(amount);
    const newBalance = buyerProfile.walletBalance + numAmount;
    const newTxn = {
      id: `WTX-${Date.now().toString().slice(-4)}`,
      type: 'CREDIT',
      amount: numAmount,
      method: method,
      timestamp: new Date().toLocaleString(),
      status: 'SUCCESS',
      balanceAfter: newBalance
    };

    setBuyerProfile(prev => ({
      ...prev,
      walletBalance: newBalance,
      walletTransactions: [newTxn, ...prev.walletTransactions]
    }));

    showToast(`₹${numAmount.toLocaleString('en-IN')} added to Prepaid Wallet via ${method}!`, 'success');
  };

  const redeemStoreProduct = (product, pointsToRedeem) => {
    const discountAmount = pointsToRedeem * product.pointConversionRate;
    const finalPrice = Math.max(0, product.memberPrice - discountAmount);

    if (farmerProfile.rewardPoints < pointsToRedeem) {
      showToast('Insufficient Loyalty Points to claim this discount!', 'error');
      return false;
    }

    // Deduct points
    setFarmerProfile(prev => ({
      ...prev,
      rewardPoints: prev.rewardPoints - pointsToRedeem
    }));

    const newOrder = {
      orderId: `ORD-${Date.now().toString().slice(-6)}`,
      item: product,
      pointsRedeemed: pointsToRedeem,
      discountAmount: discountAmount,
      finalPrice: finalPrice,
      orderDate: new Date().toLocaleString(),
      status: 'CONFIRMED',
      estimatedDelivery: '3 to 5 Days'
    };

    setStoreOrders(prev => [newOrder, ...prev]);

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#22c55e', '#f59e0b']
      });
    } catch (e) {}

    showToast(`🎉 Order Placed! Saved ₹${discountAmount.toLocaleString('en-IN')} using ${pointsToRedeem} Loyalty Points!`, 'success');
    return true;
  };

  const bookVehicle = (bookingData) => {
    const newId = `TRP-${Date.now().toString().slice(-4)}`;
    const randomOtp = Math.floor(1000 + Math.random() * 9000).toString();
    const newBooking = {
      bookingId: newId,
      providerName: bookingData.providerName,
      providerPhone: bookingData.providerPhone || '+91 9826011223',
      vehicleName: bookingData.vehicleName,
      vehicleNumber: bookingData.vehicleNumber || `MP-04-TR-${Math.floor(1000 + Math.random() * 9000)}`,
      driverName: bookingData.driverName || 'Santosh Yadav',
      driverPhone: bookingData.driverPhone || '+91 9826055441',
      driverRating: 4.9,
      pickup: bookingData.pickup || farmerProfile.location,
      destination: bookingData.destination || 'Indore Mega Mandi, MP',
      cropLot: bookingData.cropLot || 'Sharbati Premium Wheat (120 Quintals)',
      quantityQuintals: Number(bookingData.quantityQuintals || 50),
      distanceKm: Number(bookingData.distanceKm || 120),
      totalCost: Number(bookingData.totalCost || 4500),
      paymentStatus: 'PAID_ESCROW',
      currentStatus: 'BOOKED',
      bookedAt: new Date().toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      eta: 'Tomorrow, 11:30 AM',
      progressPercent: 20,
      currentLocation: 'Driver Assigned - Vehicle Dispatched to Farm Gate',
      otpForLoading: randomOtp
    };

    setLogisticsBookings(prev => [newBooking, ...prev]);

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.65 },
        colors: ['#16a34a', '#0284c7']
      });
    } catch (e) {}

    showToast(`🚚 Vehicle Booked! Transporter Dispatched. Loading OTP: ${randomOtp}`, 'success');
    return newBooking;
  };

  const updateBookingStatus = (bookingId, newStatus, newProgress, newLocation) => {
    setLogisticsBookings(prev => prev.map(b => {
      if (b.bookingId === bookingId) {
        return {
          ...b,
          currentStatus: newStatus || b.currentStatus,
          progressPercent: newProgress !== undefined ? newProgress : b.progressPercent,
          currentLocation: newLocation || b.currentLocation
        };
      }
      return b;
    }));
  };

  const langObj = getLanguageByCode(currentLanguage);

  return (
    <AppContext.Provider
      value={{
        userRole,
        setUserRole,
        farmerProfile,
        setFarmerProfile,
        buyerProfile,
        setBuyerProfile,
        currentLanguage,
        setCurrentLanguage,
        langObj,
        t: (key) => t(currentLanguage, key),
        activeTab,
        setActiveTab,
        listings,
        selectedListingId,
        setSelectedListingId,
        transactions,
        storeOrders,
        logisticsBookings,
        bookVehicle,
        updateBookingStatus,
        isLiveSimActive,
        setIsLiveSimActive,
        viewingReceipt,
        setViewingReceipt,
        toastMessage,
        showToast,
        addProduceListing,
        placeBid,
        acceptBid,
        rejectBid,
        directSellFromAIAdvice,
        addWalletFunds,
        redeemStoreProduct
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
