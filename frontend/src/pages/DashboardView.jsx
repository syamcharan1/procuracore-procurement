import React from 'react';
import { 
  IndianRupee, 
  Clock, 
  FileCheck2, 
  Building2, 
  TrendingUp, 
  AlertCircle, 
  ArrowUpRight,
  ShieldCheck, 
  CheckCircle2,
  FileSpreadsheet,
  PlusCircle,
  Layers,
  ArrowRight,
  Sparkles,
  Info,
  ChevronRight,
  Zap,
  BarChart3,
  PieChart as PieChartIcon,
  Calendar
} from 'lucide-react';
import { getDeadlineStatus } from './RequisitionsView';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';

const PALETTE = ['#0284c7', '#6366f1', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

// Custom Glassmorphic Tooltip for Recharts
const GlassTooltip = ({ active, payload, label, unit = '₹' }) => {
  if (active && payload && payload.length) {
    const val = payload[0].value;
    const formatted = typeof val === 'number' ? `${unit}${Number(val).toLocaleString('en-IN')}` : val;
    return (
      <div className="bg-slate-900/95 text-white px-3.5 py-2.5 rounded-xl shadow-2xl border border-slate-700/80 backdrop-blur-md text-xs">
        {label && <div className="font-medium text-slate-400 mb-0.5">{label}</div>}
        <div className="font-extrabold text-sky-400 text-sm tracking-tight">{formatted}</div>
        <div className="text-[10px] text-slate-400 mt-0.5">{payload[0].name || 'Metric Value'}</div>
      </div>
    );
  }
  return null;
};

export default function DashboardView({ 
  metrics = {}, 
  requisitions = [], 
  onReviewPR, 
  currentUser,
  onNavigateToCreate,
  onConfirmDelivery 
}) {
  const isRequester = currentUser?.role === 'ROLE_REQUESTER';

  // If user is requester, calculate their personal PR metrics
  const myPRs = requisitions.filter(r => 
    r.requester?.username === currentUser?.username || 
    r.requester?.fullName === currentUser?.fullName ||
    r.requester?.id === currentUser?.id
  );

  const displayPRs = (isRequester && myPRs.length > 0) ? myPRs : requisitions;
  const myPendingPRs = displayPRs.filter(r => r.status === 'PENDING_APPROVAL');
  const myApprovedPRs = displayPRs.filter(r => r.status === 'APPROVED' || r.status === 'PO_GENERATED');
  const myTotalAmount = displayPRs.reduce((sum, r) => sum + (Number(r.totalAmount) || 0), 0);

  // Urgent PRs for admin/approver review queue
  const urgentPRs = requisitions.filter(r => 
    r.status === 'PENDING_APPROVAL' && (r.priority === 'URGENT' || r.priority === 'HIGH')
  ).slice(0, 4);

  // ==========================================
  // 1. REQUESTER DASHBOARD VIEW
  // ==========================================
  if (isRequester) {
    return (
      <div className="space-y-6">
        {/* Requester Hero Banner */}
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-7 rounded-3xl shadow-xl border border-slate-800/80">
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center space-x-2.5">
                <span className="shimmer-badge px-3 py-1 rounded-full text-[10px] font-extrabold bg-sky-500/20 text-sky-300 border border-sky-400/30 inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                  Requester Workspace
                </span>
                <span className="text-xs text-slate-400 font-medium">Department: {currentUser?.dept || 'Engineering & IT'}</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight mt-2 text-white">
                Welcome back, {currentUser?.fullName || 'Requester'}
              </h1>
              <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
                Monitor your purchase requests, real-time approval milestones, and supplier fulfillment lifecycle.
              </p>
            </div>

            {onNavigateToCreate && (
              <button
                onClick={onNavigateToCreate}
                className="group relative flex items-center space-x-2 px-5 py-3.5 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white text-xs font-bold rounded-2xl shadow-lg shadow-sky-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer self-start md:self-auto"
              >
                <PlusCircle className="w-4 h-4 transition-transform group-hover:rotate-90 duration-300" />
                <span className="tracking-wide">+ Raise New Requisition</span>
              </button>
            )}
          </div>
        </div>

        {/* Requester Metric KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="glass-card glass-card-hover p-5 rounded-2xl relative overflow-hidden group">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>My Total Requests</span>
              <div className="p-2.5 bg-sky-50 text-sky-600 rounded-xl group-hover:scale-110 transition-transform">
                <FileSpreadsheet className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 mt-3">{displayPRs.length}</div>
            <div className="flex items-center space-x-1.5 text-xs text-sky-600 font-semibold mt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
              <span>Department Records</span>
            </div>
          </div>

          <div className="glass-card glass-card-hover p-5 rounded-2xl relative overflow-hidden group">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Awaiting Approval</span>
              <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl group-hover:scale-110 transition-transform">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 mt-3">{myPendingPRs.length}</div>
            <div className="text-xs text-amber-600 font-semibold mt-2">
              {myPendingPRs.length === 0 ? 'All requests cleared ✓' : 'In approval hierarchy'}
            </div>
          </div>

          <div className="glass-card glass-card-hover p-5 rounded-2xl relative overflow-hidden group">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Approved & Orders Issued</span>
              <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl group-hover:scale-110 transition-transform">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 mt-3">{myApprovedPRs.length}</div>
            <div className="text-xs text-emerald-600 font-semibold mt-2">Ready for fulfillment</div>
          </div>

          <div className="glass-card glass-card-hover p-5 rounded-2xl relative overflow-hidden group">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Total Requisition Value</span>
              <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl group-hover:scale-110 transition-transform">
                <IndianRupee className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 mt-3">
              ₹{myTotalAmount.toLocaleString('en-IN')}
            </div>
            <div className="text-xs text-indigo-600 font-semibold mt-2">Cumulative value</div>
          </div>

          <div className="glass-card glass-card-hover p-5 rounded-2xl relative overflow-hidden group border-indigo-200/80 bg-gradient-to-br from-indigo-50/60 via-white to-slate-50">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>PR Order Budget Limit</span>
              <div className="p-2.5 bg-purple-50 text-purple-600 rounded-xl group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-indigo-950 mt-3">₹10 Lakhs</div>
            <div className="text-[11px] text-slate-500 font-medium mt-2 flex items-center justify-between">
              <span>Per PR Limit</span>
              <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">Max Cap</span>
            </div>
          </div>
        </div>

        {/* Requester Detail Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* My Requisitions List */}
          <div className="lg:col-span-2 glass-card p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900 tracking-tight">My Requisitions & Live Tracking</h2>
                <p className="text-xs text-slate-500">Real-time status of your departmental purchase requests</p>
              </div>
              <span className="px-3 py-1 text-xs font-bold rounded-xl bg-slate-100 text-slate-700 border border-slate-200">
                {displayPRs.length} Requests
              </span>
            </div>

            <div className="space-y-3">
              {displayPRs.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs space-y-3 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                  <FileSpreadsheet className="w-10 h-10 mx-auto text-slate-300" />
                  <p className="font-semibold text-slate-600">You haven't submitted any purchase requisitions yet.</p>
                  {onNavigateToCreate && (
                    <button
                      onClick={onNavigateToCreate}
                      className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs transition-all shadow-sm"
                    >
                      + Create Your First PR
                    </button>
                  )}
                </div>
              ) : (
                displayPRs.map(pr => (
                  <div 
                    key={pr.id} 
                    className="p-4 rounded-xl border border-slate-200/80 bg-white/70 hover:bg-white hover:border-sky-300 hover:shadow-md transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-xs font-extrabold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                          {pr.prNumber}
                        </span>
                        <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                          pr.status === 'DELIVERED' ? 'bg-teal-100 text-teal-800 border border-teal-200' :
                          pr.status === 'PO_GENERATED' ? 'bg-indigo-100 text-indigo-800 border border-indigo-200' :
                          pr.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
                          pr.status === 'PENDING_APPROVAL' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                          'bg-rose-100 text-rose-800 border border-rose-200'
                        }`}>
                          {pr.status === 'DELIVERED' ? 'Delivered ✓' : pr.status === 'PO_GENERATED' ? 'PO Issued ✓' : pr.status.replace('_', ' ')}
                        </span>
                        <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                          pr.priority === 'URGENT' ? 'bg-rose-100 text-rose-700' :
                          pr.priority === 'HIGH' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {pr.priority}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                        {pr.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pt-0.5">
                        <span>
                          {pr.items?.length || 1} line item(s) • Total: <strong className="text-slate-800 font-extrabold">₹{pr.totalAmount ? Number(pr.totalAmount).toLocaleString('en-IN') : 0}</strong>
                        </span>
                        {pr.requiredDate && (() => {
                          const dl = getDeadlineStatus(pr.requiredDate);
                          return (
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] border font-bold ${dl.color}`}>
                              <Calendar className="w-3 h-3 text-indigo-500 shrink-0" />
                              <span>Due: {new Date(pr.requiredDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                              <span className="opacity-80">({dl.label})</span>
                            </span>
                          );
                        })()}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 self-end sm:self-auto">
                      {pr.status === 'PO_GENERATED' && onConfirmDelivery && (
                        <button
                          onClick={() => onConfirmDelivery(pr.id)}
                          className="px-3 py-1.5 text-xs font-bold bg-teal-50 hover:bg-teal-600 text-teal-700 hover:text-white border border-teal-200 rounded-xl shadow-xs transition-all flex items-center space-x-1 cursor-pointer"
                          title="Confirm delivery received on-site"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Confirm Delivered</span>
                        </button>
                      )}
                      <button
                        onClick={() => onReviewPR(pr)}
                        className="px-3 py-1.5 text-xs font-bold bg-slate-50 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200 hover:border-sky-300 rounded-xl shadow-xs transition-all flex items-center space-x-1.5 cursor-pointer"
                      >
                        <span>Track Workflow</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Column: Policies & Rules */}
          <div className="space-y-5">
            {/* Approval Hierarchy Threshold Guide */}
            <div className="glass-card p-5 rounded-2xl space-y-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-900">
                <div className="p-1.5 bg-sky-50 text-sky-600 rounded-lg">
                  <Layers className="w-4 h-4" />
                </div>
                <span>Authorization Tiers Guide</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                Requisitions are automatically delegated based on financial authorization limits:
              </p>

              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80 hover:border-sky-200 transition-colors">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>Tier 1: Up to ₹10,000</span>
                    <span className="text-sky-700 text-[11px] font-extrabold bg-sky-50 px-2 py-0.5 rounded border border-sky-100">Level 1</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">Department Manager Signoff</div>
                </div>

                <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80 hover:border-amber-200 transition-colors">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>Tier 2: ₹10,001 - ₹50,000</span>
                    <span className="text-amber-700 text-[11px] font-extrabold bg-amber-50 px-2 py-0.5 rounded border border-amber-100">Level 2</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">Finance Controller Approval</div>
                </div>

                <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80 hover:border-purple-200 transition-colors">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>Tier 3: Above ₹50,000</span>
                    <span className="text-purple-700 text-[11px] font-extrabold bg-purple-50 px-2 py-0.5 rounded border border-purple-100">Level 3</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">Executive Board Authorization</div>
                </div>
              </div>
            </div>

            {/* SLA & Tips */}
            <div className="glass-card p-5 rounded-2xl space-y-2.5 bg-gradient-to-br from-emerald-50/60 to-teal-50/30 border-emerald-200/60">
              <div className="flex items-center space-x-2 text-xs font-bold text-emerald-900">
                <div className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg">
                  <Info className="w-4 h-4" />
                </div>
                <span>Expedited SLA Guidelines</span>
              </div>
              <p className="text-[11px] text-emerald-800 leading-relaxed font-medium">
                Standard requisition turnaround is <strong>2.4 business days</strong>. To ensure rapid authorization:
              </p>
              <ul className="text-[11px] text-emerald-700/90 list-disc list-inside space-y-1">
                <li>Provide specific business operational justification</li>
                <li>Specify accurate unit prices & approved vendor catalog codes</li>
                <li>Set reasonable required delivery dates</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // 2. ADMIN & OFFICER EXECUTIVE DASHBOARD VIEW
  // ==========================================
  return (
    <div className="space-y-6">
      {/* Title & Cosmic Telemetry Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-7 rounded-3xl shadow-xl border border-slate-800/80">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center space-x-2.5">
              <span className="shimmer-badge px-3 py-1 rounded-full text-[10px] font-extrabold bg-sky-500/20 text-sky-300 border border-sky-400/30 inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                Procurement Intelligence
              </span>
              <span className="text-xs text-slate-400 font-medium">Live Telemetry & Multi-Tier Analytics</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight mt-2 text-white">
              Enterprise Spend & Workflow Operations
            </h1>
            <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
              Centralized monitoring of multi-tier approval hierarchies, spend velocity, and automated purchase order lifecycles.
            </p>
          </div>

          <div className="flex items-center space-x-3.5 bg-white/5 backdrop-blur-md px-5 py-3.5 rounded-2xl border border-white/10 self-start md:self-auto">
            <div className="text-right">
              <div className="text-[11px] text-slate-300 font-medium">Avg SLA Approval Time</div>
              <div className="text-xl font-black text-emerald-400 tracking-tight">{metrics.avgApprovalCycleDays || 2.4} Days</div>
            </div>
            <div className="w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Metric KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card glass-card-hover p-5 rounded-2xl relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Committed Spend (YTD)</span>
            <div className="p-2.5 bg-sky-50 text-sky-600 rounded-xl group-hover:scale-110 transition-transform">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 mt-3">
            ₹{metrics.totalSpendYtd ? Number(metrics.totalSpendYtd).toLocaleString('en-IN') : '3,64,500'}
          </div>
          <div className="flex items-center space-x-1.5 text-xs text-emerald-600 font-semibold mt-2">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+14.2% vs budget forecast</span>
          </div>
        </div>

        <div className="glass-card glass-card-hover p-5 rounded-2xl relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Pending Approvals Value</span>
            <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl group-hover:scale-110 transition-transform">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 mt-3">
            ₹{metrics.pendingApprovalsSpend ? Number(metrics.pendingApprovalsSpend).toLocaleString('en-IN') : '0'}
          </div>
          <div className="text-xs text-amber-600 font-semibold mt-2">
            {metrics.pendingApprovalsCount || 0} requisitions in review
          </div>
        </div>

        <div className="glass-card glass-card-hover p-5 rounded-2xl relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Active Purchase Orders</span>
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl group-hover:scale-110 transition-transform">
              <FileCheck2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 mt-3">
            {metrics.activePurchaseOrdersCount || 2}
          </div>
          <div className="text-xs text-indigo-600 font-semibold mt-2">
            Tracked across full lifecycle
          </div>
        </div>

        <div className="glass-card glass-card-hover p-5 rounded-2xl relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Certified Suppliers</span>
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl group-hover:scale-110 transition-transform">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 mt-3">
            {metrics.activeSuppliersCount || 5}
          </div>
          <div className="flex items-center space-x-1 text-xs text-emerald-600 font-semibold mt-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% compliance audit</span>
          </div>
        </div>
      </div>

      {/* Visual Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Spend Trajectory Area Chart */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 tracking-tight">Procurement Spend Trajectory</h2>
              <p className="text-xs text-slate-500">6-Month historical spend trend</p>
            </div>
            <span className="text-xs font-extrabold text-sky-700 bg-sky-50 px-3 py-1 rounded-xl border border-sky-100">
              INR (₹)
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metrics.monthlySpendTrend || []}>
                <defs>
                  <linearGradient id="spendColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284c7" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip content={<GlassTooltip unit="₹" />} />
                <Area type="monotone" dataKey="value" stroke="#0284c7" strokeWidth={3} fillOpacity={1} fill="url(#spendColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Spend by Category Donut Chart */}
        <div className="glass-card p-6 rounded-2xl">
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900 tracking-tight">Spend by Category</h2>
            <p className="text-xs text-slate-500">Breakdown by procurement classification</p>
          </div>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={metrics.spendByCategory || []}
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {(metrics.spendByCategory || []).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PALETTE[index % PALETTE.length]} />
                  ))}
                </Pie>
                <Tooltip content={<GlassTooltip unit="₹" />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Spend by Department & High Priority Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Bar Chart */}
        <div className="glass-card p-6 rounded-2xl">
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900 tracking-tight">Department Budget Utilization</h2>
            <p className="text-xs text-slate-500">Cumulative department spend</p>
          </div>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.spendByDepartment || []}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip content={<GlassTooltip unit="₹" />} />
                <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Action Queue */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 tracking-tight">High-Priority Requisition Queue</h2>
                <p className="text-xs text-slate-500">Requires expedited review and approval</p>
              </div>
              <span className={`px-2.5 py-1 text-xs font-bold rounded-xl border ${
                urgentPRs.length > 0 
                  ? 'bg-amber-50 text-amber-800 border-amber-200' 
                  : 'bg-emerald-50 text-emerald-800 border-emerald-200'
              }`}>
                {urgentPRs.length > 0 ? `${urgentPRs.length} Attention Required` : 'Queue Clear ✓'}
              </span>
            </div>

            <div className="space-y-3">
              {urgentPRs.length === 0 ? (
                <div className="text-center py-10 text-slate-400 text-xs">
                  <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-500 mb-2" />
                  No urgent requisitions pending approval.
                </div>
              ) : (
                urgentPRs.map(pr => (
                  <div 
                    key={pr.id} 
                    className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-sky-300 hover:shadow-sm transition-all flex items-center justify-between group"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-xs font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">
                          {pr.prNumber}
                        </span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 border border-rose-200">
                          {pr.priority}
                        </span>
                        <span className="text-xs font-semibold text-slate-800 truncate max-w-[200px]">
                          {pr.title}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {pr.department?.name || 'IT'} • Requester: {pr.requester?.fullName || 'Arun'}
                      </div>
                    </div>
                    <div className="text-right flex items-center space-x-3">
                      <span className="text-sm font-black text-slate-900">
                        ₹{pr.totalAmount ? Number(pr.totalAmount).toLocaleString("en-IN") : 0}
                      </span>
                      <button
                        onClick={() => onReviewPR(pr)}
                        className="px-3 py-1.5 text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-xs transition-colors cursor-pointer"
                      >
                        Review
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
