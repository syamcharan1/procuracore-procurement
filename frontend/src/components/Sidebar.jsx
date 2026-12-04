import React from 'react';
import { 
  LayoutDashboard, 
  FileSpreadsheet, 
  CheckSquare, 
  ShoppingBag, 
  Truck, 
  History, 
  FileText,
  Lock,
  ChevronRight,
  ShieldCheck,
  Building
} from 'lucide-react';

export default function Sidebar({ currentTab, setTab, pendingApprovalsCount = 0, currentUser }) {
  const isRequester = currentUser?.role === 'ROLE_REQUESTER';

  const navItems = [
    { 
      id: 'dashboard', 
      label: isRequester ? 'My Workspace' : 'Executive Dashboard', 
      icon: LayoutDashboard,
      visible: true 
    },
    { 
      id: 'requisitions', 
      label: isRequester ? 'My Requisitions (PR)' : 'Purchase Requests (PR)', 
      icon: FileSpreadsheet,
      visible: true 
    },
    { 
      id: 'approvals', 
      label: 'Workflow Approvals', 
      icon: CheckSquare, 
      badge: pendingApprovalsCount,
      visible: !isRequester
    },
    { 
      id: 'orders', 
      label: 'Purchase Orders (PO)', 
      icon: ShoppingBag,
      visible: true 
    },
    { 
      id: 'suppliers', 
      label: 'Supplier Registry', 
      icon: Truck,
      visible: !isRequester
    },
    { 
      id: 'audit', 
      label: 'Audit & Governance', 
      icon: History,
      visible: !isRequester
    }
  ].filter(item => item.visible);

  return (
    <aside className="w-64 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-slate-300 flex flex-col justify-between shrink-0 h-[calc(100vh-4rem)] sticky top-16 select-none border-r border-slate-800/80 shadow-xl">
      <div className="p-4 space-y-2">
        {/* Workspace Hub Header */}
        <div className="px-3 py-2 flex items-center justify-between">
          <span className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">
            {isRequester ? 'Requester Operations' : 'Procurement Control'}
          </span>
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
        </div>

        {/* Navigation Item List */}
        <div className="space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`w-full group flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-bold shadow-lg shadow-sky-600/25 ring-1 ring-white/10' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-1.5 rounded-lg transition-colors ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400 group-hover:text-white group-hover:bg-slate-700'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="tracking-tight">{item.label}</span>
                </div>

                {item.badge > 0 && (
                  <span className={`px-2 py-0.5 text-[10px] font-black rounded-full shadow-sm ${
                    isActive ? 'bg-white text-sky-700' : 'bg-amber-400 text-slate-950 animate-pulse'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Security & Audit Ledger Box at Bottom */}
      <div className="p-4 m-3 rounded-2xl bg-gradient-to-b from-slate-800/80 to-slate-900/90 border border-slate-700/60 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 rounded-full blur-xl pointer-events-none" />
        
        <div className="flex items-center space-x-2 text-xs font-bold text-white mb-1.5">
          <div className="p-1 rounded-md bg-sky-500/20 text-sky-400">
            <Lock className="w-3.5 h-3.5" />
          </div>
          <span>Enterprise Security</span>
        </div>
        
        <p className="text-[11px] text-slate-400 leading-relaxed font-normal">
          {isRequester
            ? 'Requisitions routed through automated tier validation & budget checks.'
            : 'Multi-signature approvals enforced with SHA-256 tamper-proof ledger.'}
        </p>

        <div className="mt-3 pt-2.5 border-t border-slate-700/60 flex items-center justify-between text-[10px] font-medium text-slate-400">
          <span className="flex items-center space-x-1 text-emerald-400">
            <ShieldCheck className="w-3 h-3" />
            <span>Audit Trail Verified</span>
          </span>
          <span className="font-mono text-[9px] text-slate-500">RBAC Active</span>
        </div>
      </div>
    </aside>
  );
}
