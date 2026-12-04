import React, { useState, useEffect } from 'react';
import { 
  CheckSquare, 
  AlertCircle, 
  CheckCircle, 
  XCircle, 
  ArrowRight, 
  ShieldCheck, 
  UserCheck, 
  History, 
  Sparkles, 
  Clock, 
  FileCheck2, 
  PlusCircle, 
  ShoppingBag,
  ExternalLink,
  Layers,
  Check,
  Calendar
} from 'lucide-react';
import { getDeadlineStatus } from './RequisitionsView';

export default function ApprovalsView({ 
  pendingPRs = [], 
  allPRs = [], 
  onProcessApproval, 
  initialSelectedPR,
  onNavigateToCreate,
  onNavigateToOrders
}) {
  const [selectedPR, setSelectedPR] = useState(initialSelectedPR || null);
  const [comment, setComment] = useState('');
  
  // Calculate completed / approved PRs
  const completedPRs = allPRs.filter(r => r.status !== 'PENDING_APPROVAL');

  // If pendingPRs is empty but completedPRs has items and no initial selection, default tab accordingly
  const [activeTab, setActiveTab] = useState(
    initialSelectedPR?.status && initialSelectedPR.status !== 'PENDING_APPROVAL' 
      ? 'history' 
      : (pendingPRs.length === 0 && completedPRs.length > 0 ? 'history' : 'pending')
  );

  useEffect(() => {
    if (initialSelectedPR) {
      setSelectedPR(initialSelectedPR);
      if (initialSelectedPR.status !== 'PENDING_APPROVAL') {
        setActiveTab('history');
      } else {
        setActiveTab('pending');
      }
    }
  }, [initialSelectedPR]);

  const handleAction = (prId, action) => {
    onProcessApproval(prId, action, comment);
    setSelectedPR(null);
    setComment('');
  };

  const isPending = selectedPR && selectedPR.status === 'PENDING_APPROVAL';

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1 rounded-lg bg-sky-100 text-sky-700">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Procurement Workflow Authorization Engine
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Multi-tier sequential approval hierarchy with financial limits and immutable audit ledger
          </p>
        </div>

        {onNavigateToCreate && (
          <button
            onClick={onNavigateToCreate}
            className="group flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-md shadow-sky-600/25 transition-all cursor-pointer self-start md:self-auto"
          >
            <PlusCircle className="w-4 h-4 transition-transform group-hover:rotate-90 duration-200" />
            <span>+ Create New Requisition</span>
          </button>
        )}
      </div>

      {/* Workflow Tabs (Pending vs History) */}
      <div className="flex items-center space-x-2 border-b border-slate-200/80 pb-2">
        <button
          onClick={() => setActiveTab('pending')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'pending'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Pending Approvals</span>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
            activeTab === 'pending' ? 'bg-sky-500 text-white' : 'bg-slate-200 text-slate-700'
          }`}>
            {pendingPRs.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'history'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <History className="w-3.5 h-3.5" />
          <span>Approval History & Authorized</span>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
            activeTab === 'history' ? 'bg-emerald-500 text-white' : 'bg-emerald-100 text-emerald-800'
          }`}>
            {completedPRs.length}
          </span>
        </button>
      </div>

      {/* Tab 1: Pending Approvals Grid */}
      {activeTab === 'pending' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pendingPRs.length === 0 ? (
            <div className="col-span-full glass-card p-12 text-center rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-xs border border-emerald-100">
                <CheckCircle className="w-9 h-9" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">Your Approval Inbox is Clear</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  All purchase requisitions matching your authorization tier have been reviewed and advanced.
                </p>
              </div>

              {completedPRs.length > 0 && (
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => setActiveTab('history')}
                    className="px-4 py-2.5 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-sm transition-colors flex items-center space-x-2 cursor-pointer"
                  >
                    <History className="w-3.5 h-3.5" />
                    <span>View Approved Requisitions ({completedPRs.length}) →</span>
                  </button>
                  {onNavigateToCreate && (
                    <button
                      onClick={onNavigateToCreate}
                      className="px-4 py-2.5 text-xs font-bold bg-sky-50 text-sky-700 hover:bg-sky-100 rounded-xl transition-colors flex items-center space-x-1.5 cursor-pointer"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      <span>Submit New PR</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : (
            pendingPRs.map(pr => (
              <div 
                key={pr.id} 
                className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between border border-slate-200/80 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                      {pr.prNumber}
                    </span>
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      pr.priority === 'URGENT' ? 'bg-rose-100 text-rose-700 border border-rose-200' :
                      pr.priority === 'HIGH' ? 'bg-amber-100 text-amber-700 border border-amber-200' : 
                      'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}>
                      {pr.priority}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-sky-700 transition-colors">
                      {pr.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{pr.justification}</p>
                  </div>

                  <div className="p-3 bg-slate-50/80 rounded-xl space-y-1.5 text-xs border border-slate-100">
                    <div className="flex justify-between text-slate-500">
                      <span>Department:</span>
                      <span className="font-bold text-slate-800">{pr.department?.name || 'IT'}</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Requester:</span>
                      <span className="font-bold text-slate-800">{pr.requester?.fullName}</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Workflow Stage:</span>
                      <span className="font-extrabold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 text-[10px]">
                        Level {pr.currentApprovalLevel} of {pr.approvalSteps?.length || 2}
                      </span>
                    </div>
                    {pr.requiredDate && (() => {
                      const dl = getDeadlineStatus(pr.requiredDate);
                      return (
                        <div className="flex justify-between items-center text-slate-500 pt-1 border-t border-slate-200/60">
                          <span className="flex items-center gap-1 font-medium">
                            <Clock className="w-3 h-3 text-indigo-500" />
                            Target Delivery:
                          </span>
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${dl.color}`}>
                            {new Date(pr.requiredDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} ({dl.label})
                          </span>
                        </div>
                      );
                    })()}
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-medium">Requisition Total</span>
                    <span className="text-lg font-black text-slate-900">
                      ₹{pr.totalAmount ? Number(pr.totalAmount).toLocaleString("en-IN") : 0}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  <button
                    onClick={() => setSelectedPR(pr)}
                    className="w-full py-2.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-md shadow-sky-600/20 transition-all cursor-pointer"
                  >
                    Review & Authorize →
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Approval History & Completed */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          {completedPRs.length === 0 ? (
            <div className="glass-card p-12 text-center rounded-3xl border border-slate-200 text-slate-400 text-xs">
              No requisitions have completed approval yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {completedPRs.map(pr => (
                <div 
                  key={pr.id} 
                  className="glass-card glass-card-hover rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                        {pr.prNumber}
                      </span>
                      <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                        pr.status === 'PO_GENERATED' ? 'bg-indigo-100 text-indigo-700 border border-indigo-200' :
                        pr.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                        'bg-rose-100 text-rose-700 border border-rose-200'
                      }`}>
                        {pr.status === 'PO_GENERATED' ? 'PO Generated ✓' : pr.status}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-sky-700 transition-colors">
                        {pr.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">{pr.justification}</p>
                    </div>

                    {/* Progress steps mini timeline */}
                    <div className="p-3 bg-slate-50/80 rounded-xl space-y-2 text-xs border border-slate-100">
                      <div className="flex justify-between text-slate-500 text-[11px] font-bold uppercase tracking-wider">
                        <span>Workflow Tiers</span>
                        <span className="text-emerald-600 font-bold">All Approved ✓</span>
                      </div>
                      <div className="space-y-1">
                        {(pr.approvalSteps || []).map((step, idx) => (
                          <div key={idx} className="flex items-center justify-between text-[11px]">
                            <div className="flex items-center space-x-1.5 text-slate-700 font-medium">
                              <span className="w-3.5 h-3.5 rounded-full bg-emerald-100 text-emerald-700 text-[9px] font-black flex items-center justify-center">✓</span>
                              <span>{step.stepName}</span>
                            </div>
                            <span className="text-[10px] text-slate-400 capitalize">
                              {step.actionBy?.fullName || 'Authorized'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-medium">Authorized Amount</span>
                      <span className="text-lg font-black text-slate-900">
                        ₹{pr.totalAmount ? Number(pr.totalAmount).toLocaleString("en-IN") : 0}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => setSelectedPR(pr)}
                      className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors flex items-center justify-center space-x-1 cursor-pointer"
                    >
                      <span>View Full Audit Trail</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Audit & Authorization Modal */}
      {selectedPR && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card bg-white rounded-3xl max-w-2xl w-full p-6 md:p-7 shadow-2xl border border-slate-200 space-y-5 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                  <span className="font-mono text-xs font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                    {selectedPR.prNumber}
                  </span>
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                    selectedPR.status === 'PO_GENERATED' ? 'bg-indigo-100 text-indigo-700 border border-indigo-200' :
                    selectedPR.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                    selectedPR.status === 'PENDING_APPROVAL' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                    'bg-rose-100 text-rose-700 border border-rose-200'
                  }`}>
                    {selectedPR.status.replace('_', ' ')}
                  </span>
                  {selectedPR.requiredDate && (() => {
                    const dl = getDeadlineStatus(selectedPR.requiredDate);
                    return (
                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${dl.color}`}>
                        <Clock className="w-2.5 h-2.5" />
                        Deadline: {new Date(selectedPR.requiredDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} ({dl.label})
                      </span>
                    );
                  })()}
                </div>
                <h2 className="text-base font-bold text-slate-900 mt-1">{selectedPR.title}</h2>
              </div>
              <button 
                onClick={() => setSelectedPR(null)} 
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-sm transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Status Highlight Banner for Approved PRs */}
            {!isPending && (
              <div className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-2xl flex items-start space-x-3 text-xs">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-emerald-900">Workflow Authorization Complete</div>
                  <div className="text-emerald-800 mt-0.5 leading-relaxed font-medium">
                    This requisition has successfully satisfied all required approval levels. 
                    {selectedPR.status === 'PO_GENERATED' && ' A formal Purchase Order has been automatically generated.'}
                  </div>
                </div>
              </div>
            )}

            {/* Approval Stepper Timeline */}
            <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-3">
                Sequential Workflow Progression & Audit Trail
              </span>
              <div className="space-y-3">
                {(selectedPR.approvalSteps || []).map((step, idx) => (
                  <div key={step.id || idx} className="flex items-start space-x-3 bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-xs">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                      step.status === 'APPROVED' ? 'bg-emerald-500 text-white' :
                      step.status === 'REJECTED' ? 'bg-rose-500 text-white' :
                      step.level === selectedPR.currentApprovalLevel ? 'bg-amber-500 text-white ring-4 ring-amber-100 animate-pulse' :
                      'bg-slate-200 text-slate-600'
                    }`}>
                      {step.status === 'APPROVED' ? '✓' : step.level}
                    </div>
                    <div className="flex-1 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{step.stepName}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          step.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-700' :
                          step.status === 'REJECTED' ? 'bg-rose-50 text-rose-700' :
                          'bg-amber-50 text-amber-700'
                        }`}>
                          {step.status}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1 flex flex-wrap gap-x-3">
                        <span>Required Role: <strong className="text-slate-700">{step.requiredRole}</strong></span>
                        {step.actionBy && <span>Action By: <strong className="text-slate-700">{step.actionBy.fullName}</strong></span>}
                        {step.actionTimestamp && <span>Timestamp: <strong className="text-slate-700">{new Date(step.actionTimestamp).toLocaleString('en-IN')}</strong></span>}
                      </div>
                      {step.comments && (
                        <div className="mt-2 p-2 bg-slate-50 rounded-lg text-[11px] text-slate-600 border border-slate-100">
                          <span className="font-bold text-slate-700">Remarks: </span>
                          "{step.comments}"
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Line items table */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Requisition Line Items</span>
              <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-[10px] text-slate-500 uppercase border-b border-slate-200 font-bold">
                    <tr>
                      <th className="p-2.5">Description</th>
                      <th className="p-2.5 text-center">Qty</th>
                      <th className="p-2.5 text-right">Unit Price</th>
                      <th className="p-2.5 text-right">Line Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(selectedPR.items || []).map((it, i) => (
                      <tr key={i}>
                        <td className="p-2.5 font-medium text-slate-800">{it.itemDescription}</td>
                        <td className="p-2.5 text-center">{it.quantity}</td>
                        <td className="p-2.5 text-right">₹{it.estimatedUnitPrice ? Number(it.estimatedUnitPrice).toLocaleString("en-IN") : 0}</td>
                        <td className="p-2.5 text-right font-bold text-slate-900">₹{it.estimatedTotal ? Number(it.estimatedTotal).toLocaleString("en-IN") : 0}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Decision Comments Input (Only if Pending) */}
            {isPending && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Audit Remarks / Authorization Notes</label>
                <input
                  type="text"
                  placeholder="e.g. Budget verified against operational allocation. Approved for PO generation."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            )}

            {/* Modal Bottom Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Total Requisition Value</div>
                <span className="text-xl font-black text-slate-900">
                  ₹{selectedPR.totalAmount ? Number(selectedPR.totalAmount).toLocaleString("en-IN") : 0}
                </span>
              </div>

              {isPending ? (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handleAction(selectedPR.id, 'REJECT')}
                    className="px-4 py-2.5 text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl transition-colors cursor-pointer"
                  >
                    Reject Requisition
                  </button>
                  <button
                    onClick={() => handleAction(selectedPR.id, 'APPROVE')}
                    className="px-5 py-2.5 text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl shadow-md shadow-emerald-600/30 transition-all cursor-pointer"
                  >
                    Authorize & Advance Workflow →
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  {onNavigateToOrders && selectedPR.status === 'PO_GENERATED' && (
                    <button
                      onClick={() => {
                        setSelectedPR(null);
                        onNavigateToOrders();
                      }}
                      className="px-4 py-2.5 text-xs font-bold bg-sky-50 text-sky-700 hover:bg-sky-100 rounded-xl transition-colors flex items-center space-x-1.5 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>View Generated PO →</span>
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedPR(null)}
                    className="px-5 py-2.5 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-xl transition-colors cursor-pointer"
                  >
                    Close Details
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
