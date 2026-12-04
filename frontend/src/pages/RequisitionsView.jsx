import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  FileText, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  ChevronRight, 
  Layers, 
  Trash2, 
  Sparkles,
  AlertCircle,
  Package,
  Laptop,
  Cloud,
  Armchair,
  Zap,
  ShoppingBag,
  Check,
  Calendar,
  Timer,
  PackageCheck,
  Truck
} from 'lucide-react';
import { ENTERPRISE_CATALOG_ITEMS } from '../services/mockData';

export const getDeadlineStatus = (dateStr) => {
  if (!dateStr) return { label: 'Standard (14d)', color: 'bg-slate-100 text-slate-700 border-slate-200', days: 14, urgent: false };
  const target = new Date(dateStr);
  const now = new Date();
  const dTarget = new Date(target.getFullYear(), target.getMonth(), target.getDate());
  const dNow = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round((dTarget - dNow) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { label: `Overdue by ${Math.abs(diffDays)}d`, color: 'bg-rose-100 text-rose-800 border-rose-300 font-bold', days: diffDays, urgent: true };
  } else if (diffDays === 0) {
    return { label: 'Due Today (Critical)', color: 'bg-rose-100 text-rose-800 border-rose-300 font-extrabold animate-pulse', days: 0, urgent: true };
  } else if (diffDays <= 3) {
    return { label: `${diffDays}d left (Urgent SLA)`, color: 'bg-amber-100 text-amber-900 border-amber-300 font-bold', days: diffDays, urgent: true };
  } else if (diffDays <= 7) {
    return { label: `${diffDays}d left (Expedited)`, color: 'bg-sky-100 text-sky-800 border-sky-200 font-medium', days: diffDays, urgent: false };
  } else {
    return { label: `${diffDays}d left (Standard)`, color: 'bg-emerald-50 text-emerald-800 border-emerald-200 font-medium', days: diffDays, urgent: false };
  }
};

const getDefaultRequiredDate = (daysAhead = 14) => {
  const d = new Date(Date.now() + daysAhead * 86400000);
  return d.toISOString().split('T')[0];
};

export default function RequisitionsView({ 
  requisitions = [], 
  onCreatePR, 
  onSelectPR, 
  onConfirmDelivery,
  categories = [], 
  suppliers = [], 
  currentUser 
}) {
  const isRequester = currentUser?.role === 'ROLE_REQUESTER';
  const isAdmin = currentUser?.role === 'ROLE_ADMIN';
  const REQUESTER_ORDER_LIMIT = 1000000; // ₹10,00,000 (10 Lakhs)
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [budgetExceededWarning, setBudgetExceededWarning] = useState(null);

  // Delivery Confirmation Modal State
  const [deliveryModalPR, setDeliveryModalPR] = useState(null);
  const [deliveryDate, setDeliveryDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [deliveryRemarks, setDeliveryRemarks] = useState('');

  const handleConfirmDeliverySubmit = (e) => {
    e.preventDefault();
    if (!deliveryModalPR) return;
    if (onConfirmDelivery) {
      onConfirmDelivery(deliveryModalPR.id, {
        deliveryDate,
        remarks: deliveryRemarks || 'Delivered and verified on-site by recipient.'
      });
    }
    setDeliveryModalPR(null);
    setDeliveryRemarks('');
  };

  // New PR Form State
  const [title, setTitle] = useState('');
  const [justification, setJustification] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [requiredDate, setRequiredDate] = useState(() => getDefaultRequiredDate(14));
  const [selectedCatalogCategory, setSelectedCatalogCategory] = useState('ALL');
  const [catalogSearch, setCatalogSearch] = useState('');

  const [items, setItems] = useState([
    { 
      itemDescription: '', 
      categoryId: categories[0]?.id || 1, 
      quantity: 1, 
      estimatedUnitPrice: 500, 
      preferredSupplierId: suppliers[0]?.id || 1 
    }
  ]);

  const handleAddItem = (catalogItem = null) => {
    if (catalogItem) {
      // If first item is empty, replace it; otherwise append
      if (items.length === 1 && items[0].itemDescription.trim() === '') {
        setItems([{
          itemDescription: catalogItem.name,
          categoryId: catalogItem.categoryId,
          quantity: 1,
          estimatedUnitPrice: catalogItem.estimatedUnitPrice,
          preferredSupplierId: catalogItem.supplierId
        }]);
      } else {
        setItems([
          ...items,
          { 
            itemDescription: catalogItem.name, 
            categoryId: catalogItem.categoryId, 
            quantity: 1, 
            estimatedUnitPrice: catalogItem.estimatedUnitPrice, 
            preferredSupplierId: catalogItem.supplierId 
          }
        ]);
      }
    } else {
      setItems([
        ...items, 
        { 
          itemDescription: '', 
          categoryId: categories[0]?.id || 1, 
          quantity: 1, 
          estimatedUnitPrice: 1000, 
          preferredSupplierId: suppliers[0]?.id || 1 
        }
      ]);
    }
  };

  const handleSelectCatalogDropdown = (index, catalogName) => {
    const found = ENTERPRISE_CATALOG_ITEMS.find(c => c.name === catalogName);
    if (found) {
      const updated = [...items];
      updated[index].itemDescription = found.name;
      updated[index].estimatedUnitPrice = found.estimatedUnitPrice;
      updated[index].categoryId = found.categoryId;
      updated[index].preferredSupplierId = found.supplierId;
      setItems(updated);
    }
  };

  const handleRemoveItem = (index) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const handleItemChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const calculatedSubtotal = items.reduce((acc, curr) => acc + (Number(curr.quantity || 0) * Number(curr.estimatedUnitPrice || 0)), 0);
  const gstEstimate = Math.round(calculatedSubtotal * 0.18);
  const calculatedTotal = calculatedSubtotal + gstEstimate;
  const isOverBudgetLimit = isRequester && calculatedSubtotal > REQUESTER_ORDER_LIMIT;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isOverBudgetLimit) {
      setBudgetExceededWarning({
        amount: calculatedSubtotal,
        limit: REQUESTER_ORDER_LIMIT
      });
      return;
    }

    onCreatePR({
      title,
      justification,
      priority,
      requiredDate: requiredDate || getDefaultRequiredDate(14),
      items: items.map(it => ({
        ...it,
        quantity: Number(it.quantity),
        estimatedUnitPrice: Number(it.estimatedUnitPrice)
      }))
    });
    setShowCreateModal(false);
    setBudgetExceededWarning(null);
    setTitle('');
    setJustification('');
    setRequiredDate(getDefaultRequiredDate(14));
    setItems([
      { 
        itemDescription: '', 
        categoryId: categories[0]?.id || 1, 
        quantity: 1, 
        estimatedUnitPrice: 1000, 
        preferredSupplierId: suppliers[0]?.id || 1 
      }
    ]);
  };

  const filteredPRs = requisitions.filter(pr => {
    const isMine = pr.requester?.username === currentUser?.username || 
                   pr.requester?.fullName === currentUser?.fullName ||
                   pr.requester?.id === currentUser?.id;
    const matchScope = isRequester ? (isMine || !pr.requester) : true;
    const matchSearch = pr.prNumber?.toLowerCase().includes(search.toLowerCase()) || pr.title?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'ALL' || pr.status === filterStatus;
    return matchScope && matchSearch && matchStatus;
  });

  // Filter Catalog Items for quick picker
  const filteredCatalog = ENTERPRISE_CATALOG_ITEMS.filter(item => {
    const matchCat = selectedCatalogCategory === 'ALL' || item.categoryId === Number(selectedCatalogCategory);
    const matchQ = item.name.toLowerCase().includes(catalogSearch.toLowerCase()) || item.categoryName.toLowerCase().includes(catalogSearch.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              {isRequester ? 'My Purchase Requisitions' : 'Purchase Requisitions (PR)'}
            </h1>
            {isRequester && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200">
                Max Budget / PR: ₹10,00,000 (10 Lakhs)
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500">
            {isRequester 
              ? 'Initiate and monitor approval lifecycle for your department requests (Subject to ₹10 Lakhs limit per order)'
              : 'Initiate, route, and track multi-line purchase requests across departments'}
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="group relative flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-md shadow-sky-600/25 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 transition-transform group-hover:rotate-90 duration-200" />
          <span>Create New Requisition</span>
        </button>
      </div>

      {/* Search and Filters Toolbar */}
      <div className="glass-panel p-3.5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by PR Number or Title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-white text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-2xs"
          />
        </div>

        <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {[
            { id: 'ALL', label: 'All Requests' },
            { id: 'PENDING_APPROVAL', label: 'Pending' },
            { id: 'APPROVED', label: 'Approved' },
            { id: 'PO_GENERATED', label: 'PO Issued' },
            { id: 'DELIVERED', label: 'Delivered' },
            { id: 'REJECTED', label: 'Rejected' }
          ].map(st => (
            <button
              key={st.id}
              onClick={() => setFilterStatus(st.id)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                filterStatus === st.id 
                  ? 'bg-slate-900 text-white shadow-sm' 
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200/80'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* PR Enterprise Data Table */}
      <div className="glass-card rounded-2xl overflow-hidden shadow-xs border border-slate-200/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100/70 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">PR Number</th>
                <th className="py-3.5 px-4">Title & Justification</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Priority</th>
                <th className="py-3.5 px-4">Target Deadline</th>
                <th className="py-3.5 px-4 text-right">Total Amount</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredPRs.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-14 text-center text-slate-400 bg-slate-50/40">
                    <FileText className="w-9 h-9 mx-auto text-slate-300 mb-2" />
                    <p className="font-bold text-slate-700 text-xs">No purchase requisitions found</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {isRequester 
                        ? 'Click "+ Create New Requisition" to submit your purchase request.' 
                        : 'No requisitions match your current search or status filters.'}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredPRs.map(pr => (
                  <tr key={pr.id} className="hover:bg-sky-50/40 transition-colors group">
                    <td className="py-3.5 px-4 font-mono font-bold text-sky-700">
                      <span className="bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                        {pr.prNumber}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900 group-hover:text-sky-700 transition-colors">{pr.title}</div>
                      <div className="text-[11px] text-slate-500 truncate max-w-sm">{pr.justification}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 font-medium">
                      {pr.department?.name || 'General'}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                        pr.priority === 'URGENT' ? 'bg-rose-100 text-rose-700 border border-rose-200' :
                        pr.priority === 'HIGH' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                        'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}>
                        {pr.priority}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {(() => {
                        const dl = getDeadlineStatus(pr.requiredDate);
                        return (
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5 font-bold text-slate-800 text-xs">
                              <Calendar className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                              <span>
                                {pr.requiredDate 
                                  ? new Date(pr.requiredDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                                  : 'Standard (14d)'}
                              </span>
                            </div>
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] border ${dl.color}`}>
                              <Timer className="w-2.5 h-2.5" />
                              {dl.label}
                            </span>
                          </div>
                        );
                      })()}
                    </td>
                    <td className="py-3.5 px-4 text-right font-black text-slate-900">
                      ₹{pr.totalAmount ? Number(pr.totalAmount).toLocaleString("en-IN") : 0}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        pr.status === 'DELIVERED' ? 'bg-teal-50 text-teal-800 border-teal-200' :
                        pr.status === 'APPROVED' || pr.status === 'PO_GENERATED' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
                        pr.status === 'PENDING_APPROVAL' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                        pr.status === 'REJECTED' ? 'bg-rose-50 text-rose-800 border-rose-200' :
                        'bg-slate-50 text-slate-700 border-slate-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          pr.status === 'DELIVERED' ? 'bg-teal-500' :
                          pr.status === 'APPROVED' || pr.status === 'PO_GENERATED' ? 'bg-emerald-500' :
                          pr.status === 'PENDING_APPROVAL' ? 'bg-amber-500 animate-pulse' :
                          pr.status === 'REJECTED' ? 'bg-rose-500' : 'bg-slate-400'
                        }`} />
                        {pr.status === 'DELIVERED' ? 'DELIVERED ✓' : pr.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                      {(isRequester || isAdmin) && pr.status === 'PO_GENERATED' && (
                        <button
                          onClick={() => {
                            setDeliveryModalPR(pr);
                            setDeliveryDate(new Date().toISOString().split('T')[0]);
                            setDeliveryRemarks('Received and verified on-site in good condition.');
                          }}
                          className="px-2.5 py-1 text-xs font-bold text-teal-700 hover:text-white bg-teal-50 hover:bg-teal-600 border border-teal-200 rounded-xl transition-all cursor-pointer shadow-2xs inline-flex items-center gap-1"
                          title="Confirm delivery received"
                        >
                          <PackageCheck className="w-3.5 h-3.5" />
                          <span>Confirm Delivered</span>
                        </button>
                      )}
                      <button
                        onClick={() => onSelectPR(pr)}
                        className="px-3 py-1 text-xs font-bold text-sky-700 hover:text-sky-900 bg-sky-50 hover:bg-sky-100 border border-sky-200/80 rounded-xl transition-all cursor-pointer shadow-2xs"
                      >
                        View Details →
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Enhanced Create PR Modal with 28+ Item Standard Catalog Picker */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto p-6 md:p-7 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="p-1 rounded-lg bg-sky-100 text-sky-700">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <h2 className="text-lg font-bold text-slate-900">New Purchase Requisition</h2>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Pick items from our enterprise catalog or add custom specifications
                </p>
              </div>
              <button 
                onClick={() => setShowCreateModal(false)} 
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-sm transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-xs font-bold text-slate-700">Requisition Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Engineering Workstation & AI Infrastructure Refresh"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Priority Level</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none cursor-pointer"
                  >
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                    <option value="URGENT">URGENT</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Business Justification *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Explain why this procurement is needed for operational goals..."
                  value={justification}
                  onChange={(e) => setJustification(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              {/* Delivery Deadline & SLA Target Section */}
              <div className="p-3.5 bg-gradient-to-r from-indigo-50/70 via-sky-50/40 to-slate-50 rounded-2xl border border-indigo-200/80 space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="p-1 rounded-lg bg-indigo-600 text-white shadow-xs">
                      <Clock className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">
                        Required Delivery Deadline (SLA Target) *
                      </span>
                      <span className="text-[10px] text-slate-500">
                        Specify when your department needs these items fulfilled & delivered on-site
                      </span>
                    </div>
                  </div>

                  {/* Date Input */}
                  <div className="flex items-center space-x-2">
                    <label className="text-[11px] font-bold text-slate-600">Pick Date:</label>
                    <input
                      type="date"
                      required
                      min={getDefaultRequiredDate(1)}
                      value={requiredDate}
                      onChange={(e) => setRequiredDate(e.target.value)}
                      className="px-2.5 py-1 text-xs bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 font-bold text-slate-800 cursor-pointer shadow-2xs"
                    />
                  </div>
                </div>

                {/* Quick SLA Presets */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mr-1">Quick Presets:</span>
                  {[
                    { label: '⚡ 3 Days (Critical / Urgent)', days: 3, priority: 'URGENT' },
                    { label: '🚀 7 Days (Expedited)', days: 7, priority: 'HIGH' },
                    { label: '📅 14 Days (Standard)', days: 14, priority: 'MEDIUM' },
                    { label: '🗓️ 30 Days (Extended Buffer)', days: 30, priority: 'LOW' }
                  ].map(preset => {
                    const presetDate = getDefaultRequiredDate(preset.days);
                    const isSelected = requiredDate === presetDate;
                    return (
                      <button
                        key={preset.days}
                        type="button"
                        onClick={() => {
                          setRequiredDate(presetDate);
                          setPriority(preset.priority);
                        }}
                        className={`px-2.5 py-1 text-[11px] rounded-lg font-bold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-600 text-white shadow-xs'
                            : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                {/* Real-time SLA Status chip */}
                {requiredDate && (
                  <div className="flex items-center justify-between text-[11px] bg-white/80 px-3 py-1.5 rounded-xl border border-indigo-100">
                    <span className="text-slate-600">
                      🎯 Target Delivery: <strong className="text-slate-900">{new Date(requiredDate).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</strong>
                    </span>
                    {(() => {
                      const dl = getDeadlineStatus(requiredDate);
                      return (
                        <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] border ${dl.color}`}>
                          {dl.label}
                        </span>
                      );
                    })()}
                  </div>
                )}
              </div>

              {/* ⭐ NEW: Quick Enterprise Catalog Selector Accordion */}
              <div className="p-3.5 bg-gradient-to-r from-sky-50/70 via-indigo-50/40 to-slate-50 rounded-2xl border border-sky-200/80 space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="p-1 rounded-lg bg-sky-600 text-white shadow-xs">
                      <Package className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      Standard Enterprise Catalog ({ENTERPRISE_CATALOG_ITEMS.length} Certified Items)
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      placeholder="Filter catalog items..."
                      value={catalogSearch}
                      onChange={(e) => setCatalogSearch(e.target.value)}
                      className="px-2.5 py-1 text-xs bg-white border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-sky-500"
                    />
                  </div>
                </div>

                {/* Category Pills */}
                <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 text-[11px]">
                  {[
                    { id: 'ALL', label: 'All Items (28)' },
                    { id: '1', label: '🖥️ IT Hardware & Laptops' },
                    { id: '2', label: '☁️ Cloud & Software' },
                    { id: '3', label: '🪑 Office Ergonomics' },
                    { id: '4', label: '⚡ Power & Data Center' }
                  ].map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCatalogCategory(cat.id)}
                      className={`px-2.5 py-0.5 rounded-lg font-semibold transition-all whitespace-nowrap cursor-pointer ${
                        selectedCatalogCategory === cat.id
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Quick Add Catalog Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-h-40 overflow-y-auto pr-1">
                  {filteredCatalog.map(catItem => (
                    <div 
                      key={catItem.id}
                      className="p-2 bg-white rounded-xl border border-slate-200/80 hover:border-sky-300 hover:shadow-xs transition-all flex items-center justify-between gap-2 text-left"
                    >
                      <div className="overflow-hidden flex-1">
                        <div className="text-[11px] font-bold text-slate-800 truncate" title={catItem.name}>
                          {catItem.name}
                        </div>
                        <div className="text-[10px] text-sky-700 font-extrabold">
                          ₹{catItem.estimatedUnitPrice.toLocaleString('en-IN')}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAddItem(catItem)}
                        className="px-2 py-1 text-[10px] font-bold bg-sky-50 hover:bg-sky-600 text-sky-700 hover:text-white border border-sky-200 rounded-lg transition-colors shrink-0 cursor-pointer"
                        title="Add this item to requisition"
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Line Items Builder */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <label className="text-xs font-bold text-slate-800">Requisition Items Configured</label>
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-slate-100 text-slate-600">
                      {items.length} line(s)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAddItem(null)}
                    className="text-xs font-bold text-sky-600 hover:text-sky-800 flex items-center space-x-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Custom Item</span>
                  </button>
                </div>

                <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                  {items.map((item, idx) => (
                    <div key={idx} className="p-3 bg-slate-50/80 rounded-xl border border-slate-200 flex flex-col gap-2">
                      <div className="flex flex-col sm:flex-row items-center gap-2">
                        {/* Catalog quick-select dropdown */}
                        <select
                          value={item.itemDescription}
                          onChange={(e) => handleSelectCatalogDropdown(idx, e.target.value)}
                          className="w-full sm:w-1/3 px-2 py-1.5 text-xs bg-white text-slate-800 border border-slate-200 rounded-lg outline-none cursor-pointer"
                        >
                          <option value="">⚡ Select from Catalog...</option>
                          {ENTERPRISE_CATALOG_ITEMS.map(c => (
                            <option key={c.id} value={c.name}>
                              {c.name} (₹{c.estimatedUnitPrice.toLocaleString('en-IN')})
                            </option>
                          ))}
                        </select>

                        {/* Editable item description */}
                        <input
                          type="text"
                          required
                          placeholder="Or type custom item description / SKU..."
                          value={item.itemDescription}
                          onChange={(e) => handleItemChange(idx, 'itemDescription', e.target.value)}
                          className="flex-1 px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg outline-none w-full"
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div className="flex items-center space-x-2">
                          <div className="w-20">
                            <label className="text-[10px] text-slate-500 font-semibold block">Qty</label>
                            <input
                              type="number"
                              min="1"
                              required
                              value={item.quantity}
                              onChange={(e) => handleItemChange(idx, 'quantity', e.target.value)}
                              className="w-full px-2 py-1 text-xs bg-white border border-slate-200 rounded-lg outline-none font-bold text-center"
                            />
                          </div>
                          <div className="w-32">
                            <label className="text-[10px] text-slate-500 font-semibold block">Unit Price (₹)</label>
                            <input
                              type="number"
                              min="1"
                              required
                              value={item.estimatedUnitPrice}
                              onChange={(e) => handleItemChange(idx, 'estimatedUnitPrice', e.target.value)}
                              className="w-full px-2 py-1 text-xs bg-white border border-slate-200 rounded-lg outline-none font-bold text-right"
                            />
                          </div>
                          <div className="hidden sm:block text-xs text-slate-500 pt-3">
                            = <strong className="text-slate-800">₹{(Number(item.quantity || 0) * Number(item.estimatedUnitPrice || 0)).toLocaleString('en-IN')}</strong>
                          </div>
                        </div>

                        {items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(idx)}
                            className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Real-time Financial Breakdown Card */}
              <div className={`p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition-colors ${
                isOverBudgetLimit 
                  ? 'bg-rose-950/95 text-white border-2 border-rose-500 shadow-lg shadow-rose-900/40' 
                  : 'bg-slate-900 text-white'
              }`}>
                <div>
                  <div className="flex items-center space-x-1.5">
                    {isOverBudgetLimit ? (
                      <span className="p-1 rounded bg-rose-500/20 text-rose-400">
                        <AlertCircle className="w-3.5 h-3.5" />
                      </span>
                    ) : null}
                    <div className="text-[11px] text-slate-400">Financial Authorization Preview</div>
                  </div>
                  <div className={`text-xs font-semibold mt-0.5 ${isOverBudgetLimit ? 'text-rose-300' : 'text-sky-400'}`}>
                    {isOverBudgetLimit 
                      ? '⚠️ Order Exceeds Requester Budget Limit (Max ₹10,00,000 / 10 Lakhs)' 
                      : (calculatedSubtotal <= 10000 ? 'Tier 1: Department Manager Approval' :
                         calculatedSubtotal <= 50000 ? 'Tier 2: Finance Controller Approval' :
                         'Tier 3: Executive Board Signoff Required')}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    Individual Requester cap: <strong className="text-white">₹10,00,000</strong> per purchase requisition.
                  </div>
                </div>
                <div className="text-right self-end sm:self-auto">
                  <div className="text-[11px] text-slate-400">Total Estimated Requisition Value</div>
                  <div className={`text-xl font-black ${isOverBudgetLimit ? 'text-rose-400 animate-pulse' : 'text-emerald-400'}`}>
                    ₹{calculatedSubtotal.toLocaleString('en-IN')}
                  </div>
                  {isOverBudgetLimit && (
                    <div className="text-[10px] text-rose-300 font-bold">
                      Exceeds limit by ₹{(calculatedSubtotal - REQUESTER_ORDER_LIMIT).toLocaleString('en-IN')}
                    </div>
                  )}
                </div>
              </div>

              {/* Warning Alert if exceeded */}
              {isOverBudgetLimit && (
                <div className="p-3.5 bg-rose-50 border border-rose-300 rounded-2xl flex items-start space-x-3 text-rose-900 animate-shake">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <p className="font-extrabold text-rose-800">
                      Policy Violation: Requisition Purchase Limit Exceeded!
                    </p>
                    <p className="text-rose-700 leading-relaxed">
                      Department policy limits individual Requester orders to a maximum of <strong>₹10,00,000 (10 Lakhs)</strong>.
                      This requisition currently totals <strong>₹{calculatedSubtotal.toLocaleString('en-IN')}</strong>.
                      Please reduce the item quantity or split into separate authorized requisitions. Submissions exceeding ₹10 Lakhs are automatically rejected.
                    </p>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateModal(false);
                    setBudgetExceededWarning(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isOverBudgetLimit}
                  className={`px-5 py-2.5 text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer ${
                    isOverBudgetLimit 
                      ? 'bg-slate-400 text-slate-200 cursor-not-allowed opacity-60 shadow-none' 
                      : 'text-white bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 shadow-sky-600/30'
                  }`}
                  title={isOverBudgetLimit ? 'Requisition exceeds 10 Lacs limit' : 'Submit for Authorization'}
                >
                  {isOverBudgetLimit ? 'Order Limit Exceeded (Blocked) 🚫' : 'Submit for Authorization →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delivery Confirmation Modal for Requester & Admin */}
      {budgetExceededWarning && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card bg-white rounded-3xl max-w-md w-full p-6 md:p-7 shadow-2xl border border-rose-200 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-rose-100 text-rose-600 rounded-2xl">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Requisition Rejected</h3>
                <p className="text-xs text-rose-600 font-semibold">Requester Purchase Limit Exceeded</p>
              </div>
            </div>

            <div className="p-4 bg-rose-50/80 rounded-2xl border border-rose-200/80 space-y-2 text-xs">
              <div className="flex justify-between items-center text-slate-600">
                <span>Maximum Allowed Per PR:</span>
                <span className="font-extrabold text-slate-900">₹{budgetExceededWarning.limit.toLocaleString('en-IN')} (10 Lakhs)</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Attempted Order Value:</span>
                <span className="font-extrabold text-rose-700">₹{budgetExceededWarning.amount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center text-rose-700 pt-1 border-t border-rose-200/60 font-bold">
                <span>Over Limit By:</span>
                <span>₹{(budgetExceededWarning.amount - budgetExceededWarning.limit).toLocaleString('en-IN')}</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              In accordance with corporate governance rules, individual requisitions crossing <strong>₹10,00,000</strong> are automatically blocked from submission.
              Please lower the quantities or consult your Procurement Officer (<strong>Suresh</strong>) for a capital expenditure (CapEx) exception.
            </p>

            <div className="flex justify-end pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setBudgetExceededWarning(null)}
                className="px-5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
              >
                Understood & Revise Items
              </button>
            </div>
          </div>
        </div>
      )}

      {deliveryModalPR && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card bg-white rounded-3xl max-w-lg w-full p-6 md:p-7 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2.5">
                <span className="p-2 rounded-xl bg-teal-100 text-teal-700">
                  <PackageCheck className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="text-base font-bold text-slate-900">Confirm Order Delivery</h2>
                  <p className="text-xs text-slate-500">Acknowledge physical receipt of goods on-site</p>
                </div>
              </div>
              <button 
                onClick={() => setDeliveryModalPR(null)} 
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-sm transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Requisition:</span>
                <span className="font-mono font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                  {deliveryModalPR.prNumber}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Item Title:</span>
                <span className="font-bold text-slate-800 truncate max-w-[250px]">{deliveryModalPR.title}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Total Value:</span>
                <span className="font-extrabold text-slate-900">₹{Number(deliveryModalPR.totalAmount || 0).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Target Delivery SLA:</span>
                <span className="font-bold text-indigo-700">{deliveryModalPR.requiredDate || 'Standard (14d)'}</span>
              </div>
            </div>

            <form onSubmit={handleConfirmDeliverySubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Actual Date Received *</label>
                <input
                  type="date"
                  required
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Recipient Inspection / Remarks</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Received in good condition and delivered to department desk."
                  value={deliveryRemarks}
                  onChange={(e) => setDeliveryRemarks(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="p-3 bg-teal-50/80 border border-teal-200 rounded-2xl flex items-center gap-2 text-xs text-teal-900">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>
                  Confirming delivery completes the procurement lifecycle for this order.
                </span>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setDeliveryModalPR(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 rounded-xl shadow-md shadow-teal-600/30 transition-all cursor-pointer flex items-center space-x-1.5"
                >
                  <PackageCheck className="w-4 h-4" />
                  <span>Confirm Goods Received ✓</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
