import React from 'react';
import { BACKEND_URL } from '../services/api';
import { 
  ShieldCheck, 
  ExternalLink, 
  Database, 
  BookOpen, 
  LogOut
} from 'lucide-react';

const ROLE_STYLES = {
  ROLE_ADMIN: { label: 'Admin', color: 'from-purple-500 to-indigo-600', badge: 'bg-purple-50 text-purple-700 border-purple-200' },
  ROLE_APPROVER: { label: 'Manager', color: 'from-sky-500 to-blue-600', badge: 'bg-sky-50 text-sky-700 border-sky-200' },
  ROLE_PROCUREMENT_OFFICER: { label: 'Officer', color: 'from-amber-500 to-orange-600', badge: 'bg-amber-50 text-amber-700 border-amber-200' },
  ROLE_REQUESTER: { label: 'Requestor', color: 'from-emerald-500 to-teal-600', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' }
};

export default function Navbar({ currentUser, onLogout }) {
  const roleStyle = ROLE_STYLES[currentUser?.role] || ROLE_STYLES.ROLE_REQUESTER;

  return (
    <header className="h-16 glass-panel px-6 flex items-center justify-between sticky top-0 z-30 select-none border-b border-slate-200/80">
      {/* Brand Identity */}
      <div className="flex items-center space-x-3.5">
        <div className="relative group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-600 via-indigo-600 to-sky-500 flex items-center justify-center text-white shadow-md shadow-sky-500/25 transition-transform group-hover:scale-105 duration-200">
            <ShieldCheck className="w-5 h-5 drop-shadow" />
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white animate-pulse-dot" />
        </div>

        <div>
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-lg text-slate-900 tracking-tight">
              Procura<span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">Core</span>
            </span>
            <span className="shimmer-badge px-2.5 py-0.5 text-[10px] font-bold bg-sky-50 text-sky-700 rounded-full border border-sky-200/70 inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
              Enterprise v1.0
            </span>
          </div>
          <p className="text-[11px] text-slate-500 font-medium hidden md:block">
            Next-Gen Autonomous Procurement & Workflow Governance
          </p>
        </div>
      </div>

      {/* Controls & Tools */}
      <div className="flex items-center space-x-3.5">

        {/* Quick Links for Evaluators */}
        <div className="hidden lg:flex items-center space-x-1.5 border-r border-slate-200/80 pr-3.5">
          <a
            href={`${BACKEND_URL}/swagger-ui.html`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-1 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:text-sky-700 bg-slate-100/80 hover:bg-sky-50 rounded-lg border border-slate-200/60 transition-colors"
            title="Interactive OpenAPI 3.0 Documentation"
          >
            <BookOpen className="w-3 h-3 text-sky-500" />
            <span>OpenAPI Docs</span>
            <ExternalLink className="w-2.5 h-2.5 opacity-50" />
          </a>
          <a
            href={`${BACKEND_URL}/h2-console`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-1 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:text-indigo-700 bg-slate-100/80 hover:bg-indigo-50 rounded-lg border border-slate-200/60 transition-colors"
            title="Direct In-Memory Database Console"
          >
            <Database className="w-3 h-3 text-indigo-500" />
            <span>H2 Console</span>
            <ExternalLink className="w-2.5 h-2.5 opacity-50" />
          </a>
        </div>

        {/* Logged-in User Profile & Logout */}
        <div className="flex items-center space-x-2.5 pl-1">
          <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${roleStyle.color} text-white flex items-center justify-center font-extrabold text-xs shadow-sm ring-2 ring-white`}>
            {currentUser?.fullName ? currentUser.fullName.substring(0, 2).toUpperCase() : 'PC'}
          </div>
          <div className="hidden sm:block text-left">
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-bold text-slate-900 leading-tight">{currentUser?.fullName}</span>
              <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full border ${roleStyle.badge}`}>
                {roleStyle.label}
              </span>
            </div>
            <div className="text-[10px] font-semibold text-slate-500">
              {currentUser?.departmentName || currentUser?.dept || 'Enterprise'}
            </div>
          </div>
          {onLogout && (
            <button
              onClick={onLogout}
              className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-bold text-slate-600 hover:text-rose-700 bg-slate-100 hover:bg-rose-50 rounded-xl border border-slate-200 hover:border-rose-200 transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Sign Out</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
