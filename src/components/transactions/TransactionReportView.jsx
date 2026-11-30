import React, { useState, useMemo } from 'react';
import { 
  FileText, 
  Download, 
  Search, 
  Filter, 
  Calendar, 
  ArrowUpRight, 
  ArrowDownRight, 
  CheckCircle2, 
  Clock, 
  Truck, 
  Package, 
  ShieldCheck, 
  Plus, 
  Printer, 
  ExternalLink,
  ChevronDown,
  Building2,
  User,
  Sparkles,
  RefreshCw,
  Coins
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const TransactionReportView = () => {
  const { 
    transactions, 
    setTransactions, 
    setViewingReceipt, 
    userRole, 
    farmerProfile, 
    buyerProfile, 
    showToast,
    t, 
    currentLanguage 
  } = useApp();

  // Filters state matching reference image
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [selectedDateRange, setSelectedDateRange] = useState('ALL_TIME');
  const [selectedTxnIds, setSelectedTxnIds] = useState([]);

  // Filtered transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter(txn => {
      // Status filter
      const matchStatus = selectedStatus === 'ALL' || txn.status.toUpperCase() === selectedStatus.toUpperCase();
      
      // Search query filter (matches ID, cropName, farmerName, buyerName, variety)
      const q = searchQuery.trim().toLowerCase();
      const matchSearch = !q || 
        txn.id.toLowerCase().includes(q) ||
        txn.cropName.toLowerCase().includes(q) ||
        (txn.variety && txn.variety.toLowerCase().includes(q)) ||
        (txn.farmerName && txn.farmerName.toLowerCase().includes(q)) ||
        (txn.buyerName && txn.buyerName.toLowerCase().includes(q));

      return matchStatus && matchSearch;
    });
  }, [transactions, selectedStatus, searchQuery]);

  // Compute 5 Top KPI Cards directly from live transactions (matching reference image)
  const kpiStats = useMemo(() => {
    const totalAmount = transactions.reduce((acc, curr) => acc + (Number(curr.totalAmount) || 0), 0);
    const settledAmount = transactions
      .filter(t => t.status === 'SETTLED' || t.status === 'DELIVERED' || t.status === 'SUCCESS')
      .reduce((acc, curr) => acc + (Number(curr.totalAmount) || 0), 0);
    const pendingAmount = transactions
      .filter(t => t.status === 'IN_TRANSIT' || t.status === 'PACKING' || t.status === 'ESCROW_LOCKED')
      .reduce((acc, curr) => acc + (Number(curr.totalAmount) || 0), 0);
    const totalVolumeQtl = transactions.reduce((acc, curr) => acc + (Number(curr.quantity) || 0), 0);
    const totalDeals = transactions.length;

    return {
      paymentSuccessFormatted: `₹${settledAmount.toLocaleString('en-IN')}`,
      paymentPendingFormatted: `₹${pendingAmount.toLocaleString('en-IN')}`,
      produceSoldFormatted: `${totalVolumeQtl.toLocaleString('en-IN')} Qtl`,
      totalDealsFormatted: `${totalDeals}`,
      disputeRate: '0.0%'
    };
  }, [transactions]);

  // Handle Export to CSV (matching the "Export" button in reference image)
  const handleExportCSV = () => {
    try {
      const headers = [
        'Transaction ID',
        'Date & Time',
        'Crop / Produce',
        'Variety & Grade',
        'Quantity (Quintals)',
        'Price Per Unit (INR)',
        'Total Settlement Amount (INR)',
        'Status',
        'Farmer (Seller)',
        'Buyer (Company)',
        'Weight Slip No',
        'Payment Mode',
        'Ledger Hash'
      ];

      const rows = filteredTransactions.map(t => [
        `"${t.id}"`,
        `"${t.settlementDate || ''}"`,
        `"${t.cropName || ''}"`,
        `"${t.variety || 'Grade-A'}"`,
        `"${t.quantity || 0}"`,
        `"${t.finalPricePerUnit || 0}"`,
        `"${t.totalAmount || 0}"`,
        `"${t.status || 'SETTLED'}"`,
        `"${t.farmerName || ''}"`,
        `"${t.buyerName || ''}"`,
        `"${t.weightSlipNo || ''}"`,
        `"${t.paymentMode || 'Instant Escrow'}"`,
        `"${t.receiptHash || ''}"`
      ]);

      const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `AgriMitra_Transactions_Report_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showToast('📄 Downloaded official Transaction CSV Report!', 'success');
    } catch (e) {
      console.error(e);
      showToast('Failed to export transactions report', 'error');
    }
  };

  // Toggle selection for bulk actions
  const toggleSelectAll = () => {
    if (selectedTxnIds.length === filteredTransactions.length) {
      setSelectedTxnIds([]);
    } else {
      setSelectedTxnIds(filteredTransactions.map(t => t.id));
    }
  };

  const toggleSelectOne = (id) => {
    if (selectedTxnIds.includes(id)) {
      setSelectedTxnIds(prev => prev.filter(x => x !== id));
    } else {
      setSelectedTxnIds(prev => [...prev, id]);
    }
  };

  // Simulate an automated crop sale and instant invoice generation (Agriculture Ministry Challenge)
  const handleSimulateNewSale = () => {
    const crops = [
      { name: 'Desi Tomato (Hybrid F1)', variety: 'Hybrid Super', qty: 5, rate: 2050, buyer: 'Reliance Retail Fresh Agro' },
      { name: 'Sharbati Wheat (Premium)', variety: 'Sharbati Lokwan', qty: 120, rate: 2650, buyer: 'ITC e-Choupal Sourcing' },
      { name: 'Nashik Red Onion', variety: 'Garwa N-53', qty: 60, rate: 2880, buyer: 'Zomato Hyperpure Fresh' },
      { name: 'Basmati Paddy 1121', variety: 'Pusa 1121 Export', qty: 150, rate: 4380, buyer: 'KRBL India Gate Basmati' }
    ];

    const pick = crops[Math.floor(Math.random() * crops.length)];
    const totalAmount = pick.qty * pick.rate;
    const newTxn = {
      id: `TXN-AGRI-${Math.floor(100000 + Math.random() * 900000)}`,
      listingId: `LIST-DIR-${Date.now().toString().slice(-4)}`,
      cropName: pick.name,
      variety: pick.variety,
      farmerName: farmerProfile.name,
      farmerPhone: farmerProfile.phone,
      farmerLocation: farmerProfile.location,
      buyerName: pick.buyer,
      buyerCompany: `${pick.buyer} (Agri Procurements)`,
      quantity: pick.qty,
      unit: 'Quintal',
      finalPricePerUnit: pick.rate,
      totalAmount: totalAmount,
      settlementDate: new Date().toLocaleString(),
      status: 'SETTLED',
      pointsEarned: Math.round(totalAmount * 0.015),
      paymentMode: 'Buyer Prepaid Wallet (Instant Escrow Release)',
      receiptHash: `SHA256:${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
      deliveryTerms: 'Farm-Gate Direct Pickup (0% Commission)',
      weightSlipNo: `WS-MANDI-${Math.floor(10000 + Math.random() * 90000)}`
    };

    setTransactions(prev => [newTxn, ...prev]);
    showToast(`✅ Deal Settled! Auto-generated invoice for ${pick.name} (₹${totalAmount.toLocaleString()})`, 'success');
    setViewingReceipt(newTxn);
  };

  return (
    <div className="space-y-6 w-full max-w-full overflow-hidden pb-16 sm:pb-0">
      
      {/* 1. Page Header (Matching the Reference Screenshot) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Transaction
            </h1>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-emerald-300 uppercase">
              Automated Invoices & e-Bill Ledger
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            Record of financial transactions: date, amount, and details • Agriculture Ministry Challenge Compliance
          </p>
        </div>

        {/* Header Filter Controls & Action Buttons (Matching Screenshot) */}
        <div className="flex flex-wrap items-center gap-2.5">
          
          {/* Date Range Selector */}
          <div className="relative">
            <select
              value={selectedDateRange}
              onChange={(e) => setSelectedDateRange(e.target.value)}
              className="appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs py-2 pl-3 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              <option value="ALL_TIME">All Dates (2026)</option>
              <option value="TODAY">Today (1 Dec 2026)</option>
              <option value="WEEK">This Week (24 Nov - 1 Dec)</option>
              <option value="MONTH">This Month (Nov - Dec 2026)</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
          </div>

          {/* Status Filter Dropdown */}
          <div className="relative">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs py-2 pl-3 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              <option value="ALL">All Transactions</option>
              <option value="SETTLED">Payment Success (Settled)</option>
              <option value="IN_TRANSIT">In Logistics Transit</option>
              <option value="PACKING">Packing & Farm Loading</option>
              <option value="DELIVERED">Delivered & Verified</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
          </div>

          {/* Export Report Button (Styled exactly like reference screenshot: Orange/Amber Accent) */}
          <button
            onClick={handleExportCSV}
            className="flex items-center space-x-1.5 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-black px-4 py-2 rounded-xl text-xs shadow-md transition-all hover:scale-102 active:scale-98 cursor-pointer"
            title="Download complete transaction ledger as CSV"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Report</span>
          </button>

          {/* Simulate New Sale Button */}
          <button
            onClick={handleSimulateNewSale}
            className="flex items-center space-x-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3.5 py-2 rounded-xl text-xs shadow-sm transition-all hover:scale-102 cursor-pointer"
            title="Simulate instant crop sale to view automated invoice creation"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Simulate Sale</span>
          </button>

        </div>
      </div>

      {/* 2. Top KPI Cards Row (Exact 5-Card Layout from Reference Image) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        
        {/* Card 1: Payment Success */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs space-y-2">
          <div className="text-[11px] font-bold text-slate-500">
            Payment Success
          </div>
          <div className="flex items-baseline justify-between gap-1">
            <span className="text-base sm:text-lg font-black font-mono text-slate-900 tracking-tight truncate">
              {kpiStats.paymentSuccessFormatted}
            </span>
            <span className="inline-flex items-center text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
              <ArrowUpRight className="w-2.5 h-2.5 mr-0.5" />
              +12.4%
            </span>
          </div>
        </div>

        {/* Card 2: Payment Pending */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs space-y-2">
          <div className="text-[11px] font-bold text-slate-500">
            Payment Pending
          </div>
          <div className="flex items-baseline justify-between gap-1">
            <span className="text-base sm:text-lg font-black font-mono text-slate-900 tracking-tight truncate">
              {kpiStats.paymentPendingFormatted}
            </span>
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
              Escrow
            </span>
          </div>
        </div>

        {/* Card 3: Product Sold */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs space-y-2">
          <div className="text-[11px] font-bold text-slate-500">
            Product Sold
          </div>
          <div className="flex items-baseline justify-between gap-1">
            <span className="text-base sm:text-lg font-black font-mono text-slate-900 tracking-tight truncate">
              {kpiStats.produceSoldFormatted}
            </span>
            <span className="inline-flex items-center text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
              <ArrowUpRight className="w-2.5 h-2.5 mr-0.5" />
              +8.5%
            </span>
          </div>
        </div>

        {/* Card 4: Total Transaction */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs space-y-2">
          <div className="text-[11px] font-bold text-slate-500">
            Total Transaction
          </div>
          <div className="flex items-baseline justify-between gap-1">
            <span className="text-base sm:text-lg font-black font-mono text-slate-900 tracking-tight truncate">
              {kpiStats.totalDealsFormatted}
            </span>
            <span className="inline-flex items-center text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
              <ArrowUpRight className="w-2.5 h-2.5 mr-0.5" />
              +2.23%
            </span>
          </div>
        </div>

        {/* Card 5: Total Cancel / Dispute */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs space-y-2 col-span-2 sm:col-span-1">
          <div className="text-[11px] font-bold text-slate-500">
            Total Cancel
          </div>
          <div className="flex items-baseline justify-between gap-1">
            <span className="text-base sm:text-lg font-black font-mono text-slate-900 tracking-tight truncate">
              {kpiStats.disputeRate}
            </span>
            <span className="inline-flex items-center text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
              -100%
            </span>
          </div>
        </div>

      </div>

      {/* 3. Search Bar & Sub-Filters Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Transaction ID (TXN...), Crop, Buyer, or Farmer..."
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50/50 font-medium"
          />
        </div>

        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500">
          <span>Showing <strong>{filteredTransactions.length}</strong> of {transactions.length} records</span>
          {selectedTxnIds.length > 0 && (
            <span className="bg-emerald-100 text-emerald-800 text-[11px] px-2 py-0.5 rounded-full font-bold">
              {selectedTxnIds.length} Selected
            </span>
          )}
        </div>
      </div>

      {/* 4. Main Transaction Details Table (Exact Layout & Visual Columns from Reference Image) */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/90 text-slate-500 font-extrabold text-[11px]">
                <th className="py-3 px-3 w-8 text-center">
                  <input
                    type="checkbox"
                    checked={selectedTxnIds.length > 0 && selectedTxnIds.length === filteredTransactions.length}
                    onChange={toggleSelectAll}
                    className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                </th>
                <th className="py-3 px-4">Product Name</th>
                <th className="py-3 px-4">Transaction ID</th>
                <th className="py-3 px-3 text-center">Amount (Qty)</th>
                <th className="py-3 px-4">Variant (Grade)</th>
                <th className="py-3 px-4 text-right">Total Price</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Invoice (Bill)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((t) => {
                  const isSelected = selectedTxnIds.includes(t.id);
                  
                  // Status styling matching reference image dot style: • Packing, • Shipped, • Delivered, • Settled
                  const statusConfig = {
                    SETTLED: { label: '• Settled & Paid', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
                    DELIVERED: { label: '• Delivered', color: 'text-teal-700 bg-teal-50 border-teal-200' },
                    IN_TRANSIT: { label: '• Shipped (Transit)', color: 'text-sky-700 bg-sky-50 border-sky-200' },
                    PACKING: { label: '• Packing / Loading', color: 'text-amber-700 bg-amber-50 border-amber-200' },
                    CANCEL: { label: '• Cancelled', color: 'text-rose-700 bg-rose-50 border-rose-200' }
                  }[t.status] || { label: '• Paid & Verified', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };

                  // Commodity Icon
                  const cropEmoji = 
                    t.cropName.includes('Tomato') ? '🍅' :
                    t.cropName.includes('Wheat') ? '🌾' :
                    t.cropName.includes('Paddy') || t.cropName.includes('Rice') ? '🌾' :
                    t.cropName.includes('Onion') ? '🧅' :
                    t.cropName.includes('Cotton') ? '☁️' :
                    t.cropName.includes('Soybean') ? '🌱' :
                    t.cropName.includes('Chilli') ? '🌶️' :
                    t.cropName.includes('Potato') ? '🥔' : '🎋';

                  return (
                    <tr 
                      key={t.id} 
                      className={`hover:bg-slate-50/80 transition-colors ${isSelected ? 'bg-emerald-50/30' : ''}`}
                    >
                      {/* Checkbox */}
                      <td className="py-3.5 px-3 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelectOne(t.id)}
                          className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                        />
                      </td>

                      {/* Product Name with Thumbnail/Icon */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center space-x-2.5">
                          <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-lg shrink-0 border border-slate-200/80 shadow-2xs">
                            {cropEmoji}
                          </div>
                          <div>
                            <div className="font-extrabold text-slate-900 text-xs">
                              {t.cropName}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              Seller: {t.farmerName} • Buyer: <strong className="text-slate-700">{t.buyerName}</strong>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Transaction ID */}
                      <td className="py-3.5 px-4 font-mono font-bold text-xs text-slate-700">
                        {t.id}
                        <div className="text-[10px] text-slate-400 font-sans">
                          {t.settlementDate?.split(' ')[0]}
                        </div>
                      </td>

                      {/* Amount (Qty) */}
                      <td className="py-3.5 px-3 text-center font-mono font-bold text-slate-800">
                        {t.quantity} {t.unit || 'Qtl'}
                        <div className="text-[10px] text-slate-400 font-sans">
                          ({Number(t.quantity) * 100} Kg)
                        </div>
                      </td>

                      {/* Variant / Grade */}
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-slate-800 text-xs">
                          {t.variety || 'Grade-A'}
                        </span>
                        <div className="text-[10px] text-slate-400">
                          {t.deliveryTerms ? 'Direct Pickup' : 'Mandi Delivery'}
                        </div>
                      </td>

                      {/* Total Price */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="font-mono font-black text-slate-900 text-xs">
                          ₹{Number(t.totalAmount).toLocaleString('en-IN')}
                        </div>
                        <div className="text-[10px] font-mono text-slate-500">
                          @ ₹{Number(t.finalPricePerUnit).toLocaleString('en-IN')}/Qtl
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${statusConfig.color}`}>
                          {statusConfig.label}
                        </span>
                      </td>

                      {/* Invoice (Bill) Action Button */}
                      <td className="py-3.5 px-4 text-center">
                        <button
                          onClick={() => setViewingReceipt(t)}
                          className="inline-flex items-center space-x-1 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-xl text-xs font-bold transition-all hover:scale-103 cursor-pointer shadow-2xs"
                          title="View and print official automated electronic invoice"
                        >
                          <FileText className="w-3.5 h-3.5 text-emerald-700" />
                          <span>View Bill</span>
                        </button>
                      </td>

                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-slate-400">
                    No transactions match your filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer with Summary & Agriculture Ministry Challenge Compliance Stamp */}
        <div className="p-4 bg-slate-50/80 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-600 gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>Agriculture Ministry Challenge Compliance:</strong> Automated electronic invoice generated for every completed transaction. Fully compliant with GST Exemption Notification No. 12/2017.
            </span>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={handleExportCSV}
              className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CSV Report</span>
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
