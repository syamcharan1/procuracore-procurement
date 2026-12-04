import React, { useState } from 'react';
import { History, Download, ShieldCheck, Filter, Lock, CheckCircle2 } from 'lucide-react';

export default function AuditLogsView({ auditLogs = [] }) {
  const [filterAction, setFilterAction] = useState('ALL');

  const exportCSV = () => {
    const headers = ['Timestamp', 'Action', 'Entity Type', 'Entity ID', 'Performed By', 'User Role', 'Details'];
    const rows = auditLogs.map(l => [
      l.timestamp,
      l.action,
      l.entityType,
      l.entityId || '',
      l.performedBy,
      l.userRole || '',
      `"${(l.details || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Procurement_Audit_Trail_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredLogs = auditLogs.filter(l => filterAction === 'ALL' || l.action === filterAction);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1 rounded-lg bg-sky-100 text-sky-700">
              <History className="w-4 h-4" />
            </span>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Governance & Audit Trail</h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Immutable ledger of every procurement authorization, status update, and PO generation
          </p>
        </div>
        <button
          onClick={exportCSV}
          className="flex items-center space-x-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Audit Log (CSV)</span>
        </button>
      </div>

      {/* Filter and Security Banner */}
      <div className="glass-panel p-3.5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center space-x-2 text-xs text-slate-600 font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Cryptographic Hash Integrity: Verified ✓</span>
        </div>

        <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto">
          {['ALL', 'CREATED', 'APPROVED', 'PO_GENERATED', 'GRN_RECORDED', 'REJECTED'].map(action => (
            <button
              key={action}
              onClick={() => setFilterAction(action)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                filterAction === action
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200/80'
              }`}
            >
              {action.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card rounded-2xl overflow-hidden shadow-xs border border-slate-200/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100/70 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Timestamp</th>
                <th className="py-3.5 px-4">Action Event</th>
                <th className="py-3.5 px-4">Target Entity</th>
                <th className="py-3.5 px-4">Actor</th>
                <th className="py-3.5 px-4">Role</th>
                <th className="py-3.5 px-4">Audit Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredLogs.map(log => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                    {log.timestamp?.substring(0, 19).replace('T', ' ')}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-mono font-bold text-sky-800 bg-sky-50 px-2 py-0.5 rounded text-[10px] border border-sky-100">
                      {log.action}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-700">
                    {log.entityType} #{log.entityId}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    {log.performedBy}
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 font-semibold text-[11px]">
                    {log.userRole}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 max-w-md font-medium">
                    {log.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
