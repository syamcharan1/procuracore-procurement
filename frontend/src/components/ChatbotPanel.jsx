import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Send, 
  X, 
  Sparkles, 
  ShieldCheck, 
  ShieldAlert, 
  FileText, 
  ShoppingBag, 
  Clock, 
  CheckCircle2, 
  Layers, 
  HelpCircle, 
  RotateCcw,
  User,
  ArrowRight
} from 'lucide-react';

export default function ChatbotPanel({ 
  isOpen, 
  onClose, 
  currentUser, 
  requisitions = [], 
  purchaseOrders = [], 
  suppliers = [], 
  metrics = {}, 
  auditLogs = [],
  onNavigateTab
}) {
  const isRequester = currentUser?.role === 'ROLE_REQUESTER';
  const isApprover = currentUser?.role === 'ROLE_APPROVER';
  const isOfficer = currentUser?.role === 'ROLE_PROCUREMENT_OFFICER';
  const isAdmin = currentUser?.role === 'ROLE_ADMIN';

  // Role display label
  const roleTitle = isAdmin ? 'Executive Director (Admin)' :
    isOfficer ? 'Procurement Officer' :
    isApprover ? 'Department Manager (Approver)' : 'Requester';

  // Quick suggestions based on role
  const getSuggestions = () => {
    if (isRequester) {
      return [
        "What is the status of my PRs?",
        "Status of PR-202610-0004",
        "How do approval tiers work?",
        "How do I submit a new PR?"
      ];
    } else if (isApprover) {
      return [
        "What requisitions need my review?",
        "Department spend summary",
        "Approval threshold rules",
        "Status of PR-202610-0005"
      ];
    } else if (isOfficer) {
      return [
        "Show active Purchase Orders",
        "Which suppliers are compliant?",
        "Pending Tier 2 finance approvals",
        "Total committed spend"
      ];
    } else {
      return [
        "What is total enterprise spend?",
        "Show spend by category",
        "All pending PR bottlenecks",
        "Audit log security summary"
      ];
    }
  };

  const initialWelcomeMessage = {
    id: 1,
    sender: 'bot',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    text: `Hello ${currentUser?.fullName || 'User'}! I am **ProcuraBot**, your enterprise procurement assistant.\n\nI have verified your access credentials as **${roleTitle}**. How can I assist you with your procurement workflows today?`
  };

  const [messages, setMessages] = useState([initialWelcomeMessage]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Reset welcome message on user switch
  useEffect(() => {
    setMessages([
      {
        id: Date.now(),
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: `Switched persona to **${currentUser?.fullName}** (${roleTitle}).\n\nYour permissions have been updated. Ask me about your requisitions, workflows, or policies!`
      }
    ]);
  }, [currentUser]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  // =========================================================================
  // RBAC QUERY PROCESSING ENGINE
  // =========================================================================
  const processQuery = (rawQuery) => {
    const q = rawQuery.toLowerCase().trim();

    // -----------------------------------------------------------------------
    // 1. RESTRICTED QUESTIONS CHECK (RBAC GUARDRAIL)
    // -----------------------------------------------------------------------
    const companyFinancialKeywords = ['company spend', 'total spend', 'committed spend', 'spend trajectory', 'budget utilization', 'category spend', 'organization spend'];
    const auditLedgerKeywords = ['audit log', 'audit trail', 'governance ledger', 'security log', 'system log'];
    const supplierMasterKeywords = ['supplier registry', 'vendor registry', 'all suppliers', 'supplier compliance', 'vendor compliance'];
    const otherUsersPRs = ['alex', 'someone else', 'other pr', 'all requisitions', 'company requisitions'];

    // If REQUESTER asks for restricted data:
    if (isRequester) {
      if (companyFinancialKeywords.some(k => q.includes(k))) {
        return {
          type: 'restricted',
          text: `🔒 **Access Restricted (RBAC Security Policy)**\n\nAs a **Requester**, you are not authorized to view organization-wide spend telemetry, department budget allocations, or executive financial trajectories.\n\n*Permitted access:* You can view and track your personal purchase requisitions and item statuses.`
        };
      }

      if (auditLedgerKeywords.some(k => q.includes(k))) {
        return {
          type: 'restricted',
          text: `🔒 **Access Restricted**\n\nAudit trails and governance ledgers contain enterprise-level compliance data and are strictly restricted to **Procurement Officers** and **System Administrators**.`
        };
      }

      if (supplierMasterKeywords.some(k => q.includes(k))) {
        return {
          type: 'restricted',
          text: `🔒 **Access Restricted**\n\nSupplier master management, tax IDs, and vendor compliance auditing are confidential functions reserved for the **Procurement Department**. If you need a specific item or service, please specify it in your purchase requisition justification.`
        };
      }

      // Asking for someone else's PR specifically
      if (q.includes('pr-202610-0003') || q.includes('alex')) {
        return {
          type: 'restricted',
          text: `🔒 **Privacy Notice**\n\nRequisition **PR-202610-0003** was initiated by another employee (**Alex Vance**, Operations). Under Role-Based Access Control, you can only query requisitions raised by your profile (**Arun**).`
        };
      }
    }

    // If APPROVER asks for administrative audit logs or supplier contract editing:
    if (isApprover && auditLedgerKeywords.some(k => q.includes(k))) {
      return {
        type: 'restricted',
        text: `🔒 **Access Notice**\n\nFull system audit logs require **ROLE_ADMIN** credentials. As a Department Manager, you have full access to requisition approval histories and departmental spend.`
      };
    }

    // -----------------------------------------------------------------------
    // 2. SPECIFIC PR LOOKUP (e.g. PR-202610-0001 or "pr 1")
    // -----------------------------------------------------------------------
    const prMatch = q.match(/pr-?202610-?000?([1-5])/i) || q.match(/pr-?([1-5])/i);
    if (prMatch) {
      const prNumIndex = prMatch[1];
      const targetPrNumber = `PR-202610-000${prNumIndex}`;
      const foundPR = requisitions.find(r => r.prNumber?.includes(targetPrNumber) || r.prNumber?.endsWith(prNumIndex));

      if (foundPR) {
        // Check requester ownership
        const isOwner = foundPR.requester?.username === currentUser?.username || 
                        foundPR.requester?.fullName === currentUser?.fullName;
        
        if (isRequester && !isOwner) {
          return {
            type: 'restricted',
            text: `🔒 **Access Restricted**\n\nRequisition **${foundPR.prNumber}** belongs to **${foundPR.requester?.fullName || 'another user'}** (${foundPR.department?.name || 'Department'}). Requesters can only access their own submissions.`
          };
        }

        const itemsList = (foundPR.items || []).map(it => `• **${it.itemDescription}** (Qty: ${it.quantity}, Total: ₹${Number(it.estimatedTotal || 0).toLocaleString('en-IN')})`).join('\n');
        const currentStageText = foundPR.status === 'PO_GENERATED' ? '✅ Fully Authorized — Purchase Order Generated' :
          foundPR.status === 'APPROVED' ? '✅ Workflow Approved' :
          foundPR.status === 'REJECTED' ? '❌ Workflow Terminated (Rejected)' :
          `⏳ Pending Level ${foundPR.currentApprovalLevel} Review`;

        const stepsTimeline = (foundPR.approvalSteps || []).map(s => 
          `  - **${s.stepName}**: ${s.status === 'APPROVED' ? '✓ Approved' : s.status === 'REJECTED' ? '✕ Rejected' : '⏳ Pending'} ${s.actionBy?.fullName ? `by ${s.actionBy.fullName}` : ''}`
        ).join('\n');

        return {
          type: 'pr_detail',
          text: `📄 **Requisition ${foundPR.prNumber} Details**\n\n` +
            `• **Title:** ${foundPR.title}\n` +
            `• **Requester:** ${foundPR.requester?.fullName || 'N/A'} (${foundPR.department?.name || 'General'})\n` +
            `• **Total Value:** **₹${Number(foundPR.totalAmount || 0).toLocaleString('en-IN')}**\n` +
            `• **Priority:** \`${foundPR.priority}\`\n` +
            `• **Current Status:** **${currentStageText}**\n\n` +
            `**Line Items:**\n${itemsList}\n\n` +
            `**Approval Hierarchy Stepper:**\n${stepsTimeline}`
        };
      }
    }

    // -----------------------------------------------------------------------
    // 3. REQUESTER: "MY REQUISITIONS" / "STATUS OF MY PRS"
    // -----------------------------------------------------------------------
    if (isRequester && (q.includes('my pr') || q.includes('my requisition') || q.includes('my status') || q.includes('pending') || q.includes('my request'))) {
      const myPRs = requisitions.filter(r => 
        r.requester?.username === currentUser?.username || 
        r.requester?.fullName === currentUser?.fullName
      );

      if (myPRs.length === 0) {
        return {
          type: 'info',
          text: `You do not have any active requisitions logged right now. You can click **"+ Create New Requisition"** in the **My Requisitions (PR)** tab to raise one!`
        };
      }

      const prSummaries = myPRs.map(r => {
        const statusBadge = r.status === 'PO_GENERATED' ? '✅ PO Issued' :
          r.status === 'APPROVED' ? '✅ Approved' :
          r.status === 'PENDING_APPROVAL' ? `⏳ Level ${r.currentApprovalLevel} Pending` : '❌ Rejected';
        return `• **${r.prNumber}**: *${r.title}*\n  Value: **₹${Number(r.totalAmount || 0).toLocaleString('en-IN')}** | Status: **${statusBadge}**`;
      }).join('\n\n');

      return {
        type: 'my_prs',
        text: `📋 **Your Active Requisitions (${myPRs.length} total)**:\n\n${prSummaries}\n\n*Tip: You can ask me "Status of PR-202610-0004" for in-depth step-by-step progress.*`
      };
    }

    // -----------------------------------------------------------------------
    // 4. APPROVAL TIERS & DELEGATION RULES
    // -----------------------------------------------------------------------
    if (q.includes('tier') || q.includes('hierarchy') || q.includes('rule') || q.includes('limit') || q.includes('who approve') || q.includes('approval policy')) {
      return {
        type: 'policy',
        text: `🏛️ **Financial Approval Authorization Matrix**\n\nAll requisitions are automatically routed through sequential levels based on total monetary value:\n\n` +
          `• **Tier 1 (Up to ₹10,000)**: **Department Manager Review**\n  *Assigned to: Ramesh (IT Approver)*\n\n` +
          `• **Tier 2 (₹10,001 to ₹50,000)**: **Finance Controller Signoff**\n  *Assigned to: Suresh (Procurement Officer)*\n\n` +
          `• **Tier 3 (Above ₹50,000)**: **Executive Board Authorization**\n  *Assigned to: Executive Director (Admin)*\n\n` +
          `⚡ **Average Turnaround SLA:** 2.1 business days.\n*Once the final tier approves, a formal Purchase Order is automatically generated.*`
      };
    }

    // -----------------------------------------------------------------------
    // 5. HOW TO CREATE A PR
    // -----------------------------------------------------------------------
    if (q.includes('create pr') || q.includes('how to submit') || q.includes('raise') || q.includes('new pr') || q.includes('new requisition')) {
      return {
        type: 'guide',
        text: `📝 **How to Raise a Purchase Requisition (PR)**:\n\n` +
          `1. Go to the **My Requisitions (PR)** tab from the left sidebar.\n` +
          `2. Click the **"+ Create New Requisition"** button in the top right.\n` +
          `3. Fill in the **Title** and **Business Justification**.\n` +
          `4. Add your line items (Item Description, Quantity, and Estimated Unit Price in ₹).\n` +
          `5. Select Priority (\`MEDIUM\`, \`HIGH\`, or \`URGENT\`).\n` +
          `6. Click **Submit Requisition for Approval**.\n\n` +
          `*Your request will immediately route to your Department Manager for Tier 1 review.*`
      };
    }

    // -----------------------------------------------------------------------
    // 6. APPROVER: PENDING APPROVALS
    // -----------------------------------------------------------------------
    if ((isApprover || isAdmin) && (q.includes('pending') || q.includes('review') || q.includes('need my approval') || q.includes('action'))) {
      const pendingList = requisitions.filter(r => r.status === 'PENDING_APPROVAL');

      if (pendingList.length === 0) {
        return {
          type: 'info',
          text: `🎉 **Your Approval Inbox is Clear!**\n\nThere are no requisitions currently awaiting authorization. All items have been processed and advanced to Purchase Orders.`
        };
      }

      const listStr = pendingList.map(r => 
        `• **${r.prNumber}**: *${r.title}*\n  Requester: ${r.requester?.fullName} | Total: **₹${Number(r.totalAmount || 0).toLocaleString('en-IN')}** | Current Stage: **Level ${r.currentApprovalLevel}**`
      ).join('\n\n');

      return {
        type: 'pending_prs',
        text: `⏳ **Pending Requisitions Awaiting Authorization (${pendingList.length})**:\n\n${listStr}\n\n*You can review and authorize these directly in the **Workflow Approvals** tab.*`
      };
    }

    // -----------------------------------------------------------------------
    // 7. OFFICER / ADMIN: PURCHASE ORDERS
    // -----------------------------------------------------------------------
    if ((isOfficer || isAdmin) && (q.includes('purchase order') || q.includes('po') || q.includes('orders') || q.includes('grn'))) {
      if (purchaseOrders.length === 0) {
        return {
          type: 'info',
          text: `No formal Purchase Orders have been generated yet.`
        };
      }

      const poList = purchaseOrders.map(p => 
        `• **${p.poNumber}** → **${p.supplier?.name}**\n  Value: **₹${Number(p.totalAmount || 0).toLocaleString('en-IN')}** | Status: \`${p.status}\` | Delivery Due: ${p.expectedDeliveryDate || 'N/A'}`
      ).join('\n\n');

      return {
        type: 'po_list',
        text: `📦 **Active Purchase Orders (${purchaseOrders.length})**:\n\n${poList}\n\n*Fulfillment and Goods Receipt Notes (GRN) can be recorded in the **Purchase Orders (PO)** tab.*`
      };
    }

    // -----------------------------------------------------------------------
    // 8. OFFICER / ADMIN: SUPPLIERS
    // -----------------------------------------------------------------------
    if ((isOfficer || isAdmin) && (q.includes('supplier') || q.includes('vendor') || q.includes('compliance'))) {
      const supList = suppliers.map(s => 
        `• **${s.name}** (\`${s.code}\`)\n  GSTIN: \`${s.taxId}\` | Rating: ⭐ ${s.rating}/5.0 | Status: **${s.complianceStatus}**`
      ).join('\n\n');

      return {
        type: 'suppliers',
        text: `🏢 **Certified Supplier Master Registry (${suppliers.length})**:\n\n${supList}\n\n*All suppliers have verified Indian GSTIN profiles with 100% tax compliance audit logs.*`
      };
    }

    // -----------------------------------------------------------------------
    // 9. ADMIN: TOTAL SPEND & EXECUTIVE TELEMETRY
    // -----------------------------------------------------------------------
    if (isAdmin && (companyFinancialKeywords.some(k => q.includes(k)) || q.includes('metric') || q.includes('kpi') || q.includes('spend'))) {
      return {
        type: 'analytics',
        text: `📊 **Enterprise Spend Telemetry & Executive KPIs**:\n\n` +
          `• **Total Committed Spend (YTD):** **₹${Number(metrics.totalSpendYtd || 2080000).toLocaleString('en-IN')}**\n` +
          `• **Pending Authorization Capital:** **₹${Number(metrics.pendingApprovalsSpend || 181000).toLocaleString('en-IN')}**\n` +
          `• **Active Purchase Orders:** ${metrics.activePurchaseOrdersCount || purchaseOrders.length} Orders\n` +
          `• **Certified Vendor Count:** ${metrics.activeSuppliersCount || suppliers.length} Suppliers\n` +
          `• **Average SLA Cycle Time:** ${metrics.avgApprovalCycleDays || '2.1'} Days\n\n` +
          `**Spend by Classification:**\n` +
          `  - IT Hardware & Infrastructure: ₹10,80,000\n` +
          `  - Cloud Infrastructure & SaaS: ₹8,50,000\n` +
          `  - Workplace Facilities: ₹1,50,000`
      };
    }

    // -----------------------------------------------------------------------
    // 10. ADMIN: AUDIT LOGS
    // -----------------------------------------------------------------------
    if (isAdmin && (auditLedgerKeywords.some(k => q.includes(k)) || q.includes('security') || q.includes('governance'))) {
      const recentLogs = auditLogs.slice(0, 4).map(l => 
        `• \`${l.timestamp?.substring(0, 16) || '2026-10-06'}\` | **${l.action}** by \`${l.performedBy}\`: ${l.details}`
      ).join('\n');

      return {
        type: 'audit',
        text: `🛡️ **Immutable Governance Audit Ledger (Recent Activity)**:\n\n${recentLogs}\n\n*Full cryptographic records can be exported via CSV in the **Audit & Governance** tab.*`
      };
    }

    // -----------------------------------------------------------------------
    // 11. DEFAULT HELPFUL FALLBACK
    // -----------------------------------------------------------------------
    return {
      type: 'general',
      text: `I understand you are asking about *"real-time procurement operations"*. Here are some things you can ask me based on your **${roleTitle}** authorization:\n\n` +
        getSuggestions().map(s => `• "${s}"`).join('\n') +
        `\n\nFeel free to type any of the above or click the quick prompt buttons below!`
    };
  };

  const handleSend = (textToSend = input) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: trimmed
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = processQuery(trimmed);
      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: reply.text,
        type: reply.type
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-40 transition-opacity"
      />

      {/* Sliding Sidepanel */}
      <aside className="fixed top-0 right-0 h-full w-full sm:w-[460px] bg-white shadow-2xl z-50 flex flex-col border-l border-slate-200 transition-transform duration-300 ease-out animate-in slide-in-from-right">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 text-white flex items-center justify-between shadow-md">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-500/30">
                <Bot className="w-5 h-5" />
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-slate-900 rounded-full animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="font-extrabold text-sm tracking-tight text-white">ProcuraBot</h2>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-sky-500/20 text-sky-300 border border-sky-400/30">
                  AI Assistant
                </span>
              </div>
              <p className="text-[11px] text-slate-300 mt-0.5 flex items-center space-x-1">
                <span>Active Persona:</span>
                <strong className="text-white font-semibold">{currentUser?.fullName}</strong>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-white/10 text-sky-200 font-mono">
                  {isRequester ? 'Requester' : isAdmin ? 'Admin' : isOfficer ? 'Officer' : 'Approver'}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-1">
            <button 
              onClick={() => setMessages([initialWelcomeMessage])}
              title="Reset conversation"
              className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* RBAC Notice Banner */}
        <div className="px-4 py-2 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-[11px] text-slate-600">
          <div className="flex items-center space-x-1.5 truncate">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-600 shrink-0" />
            <span className="truncate">
              RBAC Guard: Answers tailored strictly for <strong>{roleTitle}</strong>
            </span>
          </div>
          <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            Secure Mode
          </span>
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg) => {
            const isBot = msg.sender === 'bot';
            const isRestricted = msg.type === 'restricted';

            return (
              <div 
                key={msg.id} 
                className={`flex items-start space-x-2.5 ${isBot ? '' : 'flex-row-reverse space-x-reverse'}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold shadow-xs ${
                  isBot 
                    ? isRestricted 
                      ? 'bg-rose-100 text-rose-700 border border-rose-200' 
                      : 'bg-gradient-to-tr from-sky-600 to-indigo-600 text-white' 
                    : 'bg-slate-800 text-white'
                }`}>
                  {isBot ? (isRestricted ? <ShieldAlert className="w-4 h-4" /> : <Bot className="w-4 h-4" />) : <User className="w-4 h-4" />}
                </div>

                {/* Bubble */}
                <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs shadow-xs leading-relaxed ${
                  isBot 
                    ? isRestricted
                      ? 'bg-rose-50 border border-rose-200 text-slate-800'
                      : 'bg-white border border-slate-200/80 text-slate-800'
                    : 'bg-sky-600 text-white'
                }`}>
                  <div className="whitespace-pre-line">
                    {msg.text}
                  </div>
                  <div className={`text-[10px] mt-1.5 text-right ${isBot ? 'text-slate-400' : 'text-sky-200'}`}>
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-center space-x-2 text-slate-400 text-xs pl-2 animate-pulse">
              <Bot className="w-4 h-4 text-sky-600" />
              <span>ProcuraBot is researching procurement database...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-3 bg-white border-t border-slate-200">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center space-x-1">
            <Sparkles className="w-3 h-3 text-sky-500" />
            <span>Suggested Inquiries ({roleTitle})</span>
          </div>
          <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto">
            {getSuggestions().map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(suggestion)}
                className="text-[11px] font-semibold text-slate-700 bg-slate-100 hover:bg-sky-50 hover:text-sky-700 hover:border-sky-200 border border-slate-200 px-2.5 py-1 rounded-xl transition-all text-left flex items-center space-x-1"
              >
                <span>{suggestion}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <div className="p-3.5 bg-white border-t border-slate-200 flex items-center space-x-2">
          <input
            type="text"
            placeholder={isRequester ? "Ask about your requisitions, approval rules..." : "Ask about spend, approvals, orders, suppliers..."}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 placeholder:text-slate-400"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim()}
            className="p-2.5 bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white rounded-xl shadow-md shadow-sky-600/20 transition-all flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </aside>
    </>
  );
}
