import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Truck, 
  CheckCircle2, 
  PackageCheck, 
  Printer, 
  FileText,
  Clock,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export default function PurchaseOrdersView({ purchaseOrders = [], onRecordGRN, onUpdateStatus, currentUser }) {
  const [selectedPO, setSelectedPO] = useState(null);
  const [showGRNModal, setShowGRNModal] = useState(false);
  const [deliveryNote, setDeliveryNote] = useState('');
  const [grnRemarks, setGrnRemarks] = useState('');
  const [receivedQtys, setReceivedQtys] = useState({});

  const handleOpenGRN = (po) => {
    setSelectedPO(po);
    const initialMap = {};
    (po.items || []).forEach(it => {
      initialMap[it.id] = (it.orderedQuantity - (it.receivedQuantity || 0));
    });
    setReceivedQtys(initialMap);
    setShowGRNModal(true);
  };

  const handleSaveGRN = (e) => {
    e.preventDefault();
    onRecordGRN(selectedPO.id, {
      deliveryNoteNumber: deliveryNote,
      remarks: grnRemarks,
      receivedQuantities: receivedQtys
    });
    setShowGRNModal(false);
    setDeliveryNote('');
    setGrnRemarks('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1 rounded-lg bg-indigo-100 text-indigo-700">
              <ShoppingBag className="w-4 h-4" />
            </span>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Purchase Order Management (PO)</h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Automated purchase order issuance, vendor fulfillment tracking, and warehouse goods receipts (GRN)
          </p>
        </div>
      </div>

      {/* PO Enterprise Data Table */}
      <div className="glass-card rounded-2xl overflow-hidden shadow-xs border border-slate-200/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100/70 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">PO Number</th>
                <th className="py-3.5 px-4">Supplier & GSTIN</th>
                <th className="py-3.5 px-4">Issue Date</th>
                <th className="py-3.5 px-4">Delivery Due</th>
                <th className="py-3.5 px-4 text-right">Committed Value</th>
                <th className="py-3.5 px-4 text-center">Lifecycle Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {purchaseOrders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-14 text-center text-slate-400 bg-slate-50/40">
                    <ShoppingBag className="w-9 h-9 mx-auto text-slate-300 mb-2" />
                    <p className="font-bold text-slate-700 text-xs">No purchase orders found</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Purchase orders are automatically generated upon final workflow authorization.
                    </p>
                  </td>
                </tr>
              ) : (
                purchaseOrders.map(po => (
                  <tr key={po.id} className="hover:bg-indigo-50/40 transition-colors group">
                    <td className="py-3.5 px-4 font-mono font-bold text-indigo-700">
                      <span className="bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                        {po.poNumber}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                        {po.supplier?.name}
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono">{po.supplier?.code}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{po.issueDate}</td>
                    <td className="py-3.5 px-4 text-slate-600 font-medium">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {po.expectedDeliveryDate || 'N/A'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-black text-slate-900">
                      ₹{po.totalAmount ? Number(po.totalAmount).toLocaleString("en-IN") : 0}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        po.status === 'FULFILLED' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
                        po.status === 'PARTIALLY_FULFILLED' ? 'bg-indigo-50 text-indigo-800 border-indigo-200' :
                        po.status === 'ACKNOWLEDGED' ? 'bg-sky-50 text-sky-800 border-sky-200' :
                        'bg-amber-50 text-amber-800 border-amber-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          po.status === 'FULFILLED' ? 'bg-emerald-500' :
                          po.status === 'PARTIALLY_FULFILLED' ? 'bg-indigo-500 animate-pulse' :
                          po.status === 'ACKNOWLEDGED' ? 'bg-sky-500' : 'bg-amber-500'
                        }`} />
                        {po.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      {po.status !== 'FULFILLED' && currentUser?.role !== 'ROLE_REQUESTER' && (
                        <button
                          onClick={() => handleOpenGRN(po)}
                          className="px-2.5 py-1 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 rounded-xl transition-all cursor-pointer shadow-2xs"
                        >
                          Record GRN
                        </button>
                      )}
                      <button
                        onClick={() => setSelectedPO(po)}
                        className="px-3 py-1 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all cursor-pointer"
                      >
                        View PO →
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* PO Detail / Printable Modal */}
      {selectedPO && !showGRNModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card bg-white rounded-3xl max-w-3xl w-full p-6 md:p-7 shadow-2xl border border-slate-200 space-y-4 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-sky-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-600/25">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 tracking-tight">Purchase Order — {selectedPO.poNumber}</h2>
                  <p className="text-xs text-slate-500">Official enterprise contract issued to {selectedPO.supplier?.name}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedPO(null)} 
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-sm transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50/80 rounded-2xl text-xs border border-slate-100">
              <div>
                <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Vendor Details:</span>
                <div className="font-bold text-slate-900 mt-1">{selectedPO.supplier?.name}</div>
                <div className="text-slate-500">{selectedPO.supplier?.address}</div>
                <div className="text-slate-500 font-mono text-[11px]">{selectedPO.supplier?.email}</div>
              </div>
              <div className="text-right">
                <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Order Terms:</span>
                <div className="font-bold text-slate-900 mt-1">{selectedPO.supplier?.paymentTerms}</div>
                <div className="text-slate-500">Issue Date: {selectedPO.issueDate}</div>
                <div className="text-slate-500 font-semibold text-sky-700">Delivery Due: {selectedPO.expectedDeliveryDate}</div>
              </div>
            </div>

            {/* Items table */}
            <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] text-slate-500 uppercase border-b border-slate-200 font-bold">
                  <tr>
                    <th className="p-3">Description</th>
                    <th className="p-3 text-center">Ordered</th>
                    <th className="p-3 text-center">Delivered</th>
                    <th className="p-3 text-right">Unit Price</th>
                    <th className="p-3 text-right">Line Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(selectedPO.items || []).map((it, i) => (
                    <tr key={i}>
                      <td className="p-3 font-medium text-slate-800">{it.itemDescription}</td>
                      <td className="p-3 text-center font-bold">{it.orderedQuantity}</td>
                      <td className="p-3 text-center font-bold text-emerald-600">{it.receivedQuantity || 0}</td>
                      <td className="p-3 text-right">₹{it.unitPrice ? Number(it.unitPrice).toLocaleString("en-IN") : 0}</td>
                      <td className="p-3 text-right font-black text-slate-900">₹{it.lineTotal ? Number(it.lineTotal).toLocaleString("en-IN") : 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Goods Receipts Log if present */}
            {selectedPO.goodsReceipts?.length > 0 && (
              <div className="p-3.5 bg-emerald-50/80 border border-emerald-200 rounded-xl space-y-1.5 text-xs">
                <span className="font-bold text-emerald-900 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Recorded Deliveries (GRN):</span>
                </span>
                {selectedPO.goodsReceipts.map(grn => (
                  <div key={grn.id} className="text-emerald-800 flex justify-between font-medium">
                    <span>{grn.grnNumber} (DN: {grn.deliveryNoteNumber})</span>
                    <span>Received: {grn.receivedDate?.substring(0, 10)}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <div className="text-xs text-slate-500">
                Payment Terms: <span className="font-semibold text-slate-700">{selectedPO.termsAndConditions}</span>
              </div>
              <div className="text-xl font-black text-slate-900">
                ₹{selectedPO.totalAmount ? Number(selectedPO.totalAmount).toLocaleString("en-IN") : 0}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Record Goods Receipt Modal */}
      {showGRNModal && selectedPO && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card bg-white rounded-3xl max-w-lg w-full p-6 md:p-7 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 tracking-tight">Goods Receipt Note (GRN)</h2>
                <p className="text-xs text-slate-500">Acknowledge delivered items for {selectedPO.poNumber}</p>
              </div>
              <button 
                onClick={() => setShowGRNModal(false)} 
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-sm transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveGRN} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Supplier Delivery Note # *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. DN-DELL-98214"
                  value={deliveryNote}
                  onChange={(e) => setDeliveryNote(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Confirm Received Quantities</label>
                {selectedPO.items?.map(it => (
                  <div key={it.id} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl text-xs border border-slate-100">
                    <span className="font-medium text-slate-800 truncate max-w-[220px]">{it.itemDescription}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-[11px] text-slate-400">Qty:</span>
                      <input
                        type="number"
                        min="0"
                        max={it.orderedQuantity}
                        value={receivedQtys[it.id] || 0}
                        onChange={(e) => setReceivedQtys({ ...receivedQtys, [it.id]: Number(e.target.value) })}
                        className="w-16 px-2 py-1 text-xs bg-white border border-slate-200 rounded-lg text-center font-bold"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Inspection & Condition Remarks</label>
                <input
                  type="text"
                  placeholder="e.g. Inspected packages; zero transit damage verified."
                  value={grnRemarks}
                  onChange={(e) => setGrnRemarks(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowGRNModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md shadow-emerald-600/30 transition-all cursor-pointer"
                >
                  Record Delivery
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
