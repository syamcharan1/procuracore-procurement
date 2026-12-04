import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ChatbotPanel from './components/ChatbotPanel';
import DashboardView from './pages/DashboardView';
import RequisitionsView from './pages/RequisitionsView';
import ApprovalsView from './pages/ApprovalsView';
import PurchaseOrdersView from './pages/PurchaseOrdersView';
import SuppliersView from './pages/SuppliersView';
import AuditLogsView from './pages/AuditLogsView';
import AuthView from './pages/AuthView';
import { Bot, Sparkles } from 'lucide-react';
import { api } from './services/api';
import { 
  INITIAL_REQUISITIONS, 
  INITIAL_CATEGORIES, 
  INITIAL_SUPPLIERS,
  INITIAL_PURCHASE_ORDERS,
  INITIAL_AUDIT_LOGS,
  INITIAL_METRICS
} from './services/mockData';

function getSavedUser() {
  try {
    const raw = localStorage.getItem('procura_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [currentUser, setCurrentUser] = useState(getSavedUser);
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  const [metrics, setMetrics] = useState(INITIAL_METRICS);
  const [requisitions, setRequisitions] = useState(INITIAL_REQUISITIONS);
  const [pendingPRs, setPendingPRs] = useState(INITIAL_REQUISITIONS.filter(r => r.status === 'PENDING_APPROVAL'));
  const [purchaseOrders, setPurchaseOrders] = useState(INITIAL_PURCHASE_ORDERS);
  const [suppliers, setSuppliers] = useState(INITIAL_SUPPLIERS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);

  // Load platform data for authenticated user
  const loadData = async () => {
    try {
      const [metricsRes, prsRes, pendingRes, posRes, supRes, catRes, logsRes] = await Promise.all([
        api.analytics.getDashboard().catch(() => ({ data: {} })),
        api.requisitions.getAll().catch(() => ({ data: [] })),
        api.approvals.getInbox().catch(() => ({ data: [] })),
        api.orders.getAll().catch(() => ({ data: [] })),
        api.suppliers.getAll().catch(() => ({ data: [] })),
        api.master.getCategories().catch(() => ({ data: [] })),
        api.audit.getLogs().catch(() => ({ data: [] }))
      ]);

      if (metricsRes.data && Object.keys(metricsRes.data).length > 0) setMetrics(metricsRes.data);
      if (prsRes.data && prsRes.data.length > 0) setRequisitions(prsRes.data);
      if (pendingRes.data) setPendingPRs(pendingRes.data);
      if (posRes.data && posRes.data.length > 0) setPurchaseOrders(posRes.data);
      if (supRes.data && supRes.data.length > 0) setSuppliers(supRes.data);
      if (catRes.data && catRes.data.length > 0) setCategories(catRes.data);
      if (logsRes.data) setAuditLogs(logsRes.data);
    } catch (err) {
      console.warn('Backend not yet reachable on http://localhost:8080. Running in live preview mode.', err);
    }
  };

  useEffect(() => {
    if (currentUser) {
      loadData();
    }
  }, [currentUser]);

  const handleAuthSuccess = (user, token) => {
    if (token) {
      localStorage.setItem('procura_token', token);
    } else {
      localStorage.removeItem('procura_token');
    }
    localStorage.setItem('procura_user', JSON.stringify(user));
    setCurrentUser(user);
    setCurrentTab('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('procura_token');
    localStorage.removeItem('procura_user');
    setCurrentUser(null);
    setCurrentTab('dashboard');
    setIsChatbotOpen(false);
  };

  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleCreatePR = async (payload) => {
    // Enforce 10 Lacs Limit for Requester
    const subtotal = (payload.items || []).reduce((acc, curr) => acc + (Number(curr.quantity || 1) * Number(curr.estimatedUnitPrice || 0)), 0);
    if (currentUser?.role === 'ROLE_REQUESTER' && subtotal > 1000000) {
      showToast('Order Rejected: Requisition exceeds maximum limit of ₹10,00,000 (10 Lakhs)!', 'error');
      return;
    }

    try {
      await api.requisitions.create(payload);
      showToast('New Purchase Requisition submitted for approval!', 'success');
      loadData();
      setCurrentTab('requisitions');
    } catch (err) {
      console.warn('Backend server offline, saving requisition in client preview mode:', err);
      const subtotal = (payload.items || []).reduce((acc, curr) => acc + (Number(curr.quantity || 1) * Number(curr.estimatedUnitPrice || 0)), 0);
      const newPR = {
        id: Date.now(),
        prNumber: `PR-202610-${String(requisitions.length + 1).padStart(4, '0')}`,
        title: payload.title,
        justification: payload.justification,
        priority: payload.priority || 'MEDIUM',
        status: 'PENDING_APPROVAL',
        totalAmount: subtotal,
        department: { id: 1, code: 'DEPT-IT', name: 'Information Technology' },
        requester: currentUser,
        currentApprovalLevel: 1,
        requiredDate: payload.requiredDate || new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
        createdAt: new Date().toISOString(),
        approvalSteps: [
          { id: Date.now(), level: 1, stepName: 'Department Manager Review', requiredRole: 'ROLE_APPROVER', status: 'PENDING', comments: null }
        ],
        items: (payload.items || []).map((it, idx) => ({
          id: idx + 1,
          itemDescription: it.itemDescription,
          quantity: it.quantity,
          estimatedUnitPrice: it.estimatedUnitPrice,
          estimatedTotal: it.quantity * it.estimatedUnitPrice
        }))
      };
      setRequisitions([newPR, ...requisitions]);
      setPendingPRs([newPR, ...pendingPRs]);
      showToast('New Purchase Requisition submitted with deadline!', 'success');
      setCurrentTab('requisitions');
    }
  };

  const handleProcessApproval = async (prId, action, comments) => {
    try {
      await api.approvals.process(prId, action, comments);
      showToast(action === 'APPROVE' ? 'Requisition successfully authorized & advanced in workflow!' : 'Requisition rejected.', 'success');
      loadData();
    } catch (err) {
      console.warn('Backend offline, processing approval in preview mode:', err);
      setRequisitions(prev => prev.map(pr => {
        if (pr.id === prId) {
          const nextStatus = action === 'APPROVE' ? 'APPROVED' : 'REJECTED';
          return {
            ...pr,
            status: nextStatus,
            approvalSteps: (pr.approvalSteps || []).map(st => ({
              ...st,
              status: action === 'APPROVE' ? 'APPROVED' : 'REJECTED',
              actionBy: currentUser,
              actionTimestamp: new Date().toISOString(),
              comments: comments || (action === 'APPROVE' ? 'Approved in preview mode' : 'Rejected in preview mode')
            }))
          };
        }
        return pr;
      }));
      setPendingPRs(prev => prev.filter(pr => pr.id !== prId));
      showToast(action === 'APPROVE' ? 'Requisition successfully authorized & advanced in workflow!' : 'Requisition rejected.', 'success');
    }
  };

  const handleRecordGRN = async (poId, data) => {
    try {
      await api.orders.recordReceipt(poId, data);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRegisterSupplier = async (data) => {
    try {
      await api.suppliers.create(data);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateCompliance = async (id, status) => {
    try {
      await api.suppliers.updateCompliance(id, status);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleConfirmDelivery = async (prId, deliveryData = {}) => {
    try {
      await api.requisitions.markDelivered(prId);
      showToast('Order marked as DELIVERED! Goods verified on-site. ✓', 'success');
      loadData();
    } catch (err) {
      console.warn('Backend server offline, persisting delivery confirmation in client preview mode:', err);
      const deliveryDate = deliveryData.deliveryDate || new Date().toISOString().split('T')[0];
      const remarks = deliveryData.remarks || 'Delivered and verified on-site by recipient';

      setRequisitions(prev => prev.map(pr => {
        if (pr.id === prId) {
          return {
            ...pr,
            status: 'DELIVERED',
            deliveredAt: deliveryDate,
            deliveryRemarks: remarks
          };
        }
        return pr;
      }));

      setPurchaseOrders(prev => prev.map(po => {
        if (po.requisition?.id === prId || po.requisition?.prNumber === requisitions.find(r => r.id === prId)?.prNumber) {
          return {
            ...po,
            status: 'FULFILLED',
            actualDeliveryDate: deliveryDate
          };
        }
        return po;
      }));

      const newLog = {
        id: Date.now(),
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        action: 'GOODS_DELIVERED',
        entityType: 'REQUISITION',
        entityId: prId,
        performedBy: currentUser.username,
        userRole: currentUser.role,
        details: `Goods delivery confirmed for Requisition #${prId} by ${currentUser.fullName}`
      };
      setAuditLogs(prev => [newLog, ...prev]);

      showToast('Order marked as DELIVERED! Goods verified on-site. ✓', 'success');
    }
  };

  const [selectedReviewPR, setSelectedReviewPR] = useState(null);

  const handleReviewPR = (pr) => {
    setSelectedReviewPR(pr);
    setCurrentTab('approvals');
  };

  if (!currentUser) {
    return <AuthView onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 relative">
      <Navbar 
        currentUser={currentUser} 
        onLogout={handleLogout}
      />
      
      <div className="flex flex-1">
        <Sidebar 
          currentTab={currentTab} 
          setTab={(tab) => {
            if (tab !== 'approvals') setSelectedReviewPR(null);
            setCurrentTab(tab);
          }} 
          pendingApprovalsCount={pendingPRs.length}
          currentUser={currentUser}
        />

        <main className="flex-1 p-6 max-w-7xl mx-auto w-full overflow-y-auto">
          {toast && (
            <div className={`mb-4 px-4 py-3 rounded-2xl flex items-center justify-between shadow-md transition-all animate-bounce ${
              toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
            }`}>
              <div className="flex items-center space-x-2 text-xs font-bold">
                <span>{toast.type === 'success' ? '✓' : '⚠️'}</span>
                <span>{toast.msg}</span>
              </div>
              <button onClick={() => setToast(null)} className="text-white/80 hover:text-white font-bold text-sm ml-4">✕</button>
            </div>
          )}

          {currentTab === 'dashboard' && (
            <DashboardView 
              metrics={metrics} 
              requisitions={requisitions} 
              onReviewPR={handleReviewPR} 
              currentUser={currentUser}
              onNavigateToCreate={() => setCurrentTab('requisitions')}
              onConfirmDelivery={handleConfirmDelivery}
            />
          )}

          {currentTab === 'requisitions' && (
            <RequisitionsView
              requisitions={requisitions}
              onCreatePR={handleCreatePR}
              onSelectPR={handleReviewPR}
              onConfirmDelivery={handleConfirmDelivery}
              categories={categories}
              suppliers={suppliers}
              currentUser={currentUser}
            />
          )}

          {currentTab === 'approvals' && (
            <ApprovalsView
              pendingPRs={pendingPRs}
              allPRs={requisitions}
              onProcessApproval={handleProcessApproval}
              initialSelectedPR={selectedReviewPR}
              onNavigateToCreate={() => setCurrentTab('requisitions')}
              onNavigateToOrders={() => setCurrentTab('orders')}
            />
          )}

          {currentTab === 'orders' && (
            <PurchaseOrdersView
              purchaseOrders={purchaseOrders}
              onRecordGRN={handleRecordGRN}
              onUpdateStatus={(id, st) => api.orders.updateStatus(id, st).then(loadData)}
              currentUser={currentUser}
            />
          )}

          {currentTab === 'suppliers' && (
            <SuppliersView
              suppliers={suppliers}
              onRegisterSupplier={handleRegisterSupplier}
              onUpdateCompliance={handleUpdateCompliance}
            />
          )}

          {currentTab === 'audit' && (
            <AuditLogsView auditLogs={auditLogs} />
          )}
        </main>
      </div>

      {/* Floating Chatbot Launch Button */}
      {!isChatbotOpen && (
        <button
          onClick={() => setIsChatbotOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-gradient-to-tr from-sky-600 via-indigo-600 to-sky-700 hover:from-sky-500 hover:to-indigo-500 text-white px-4 py-3 rounded-full shadow-2xl shadow-sky-600/40 flex items-center space-x-2.5 transition-all transform hover:scale-105 active:scale-95 border-2 border-white/20 group cursor-pointer"
          title="Open ProcuraBot AI Procurement Assistant"
        >
          <div className="relative">
            <Bot className="w-5 h-5 text-white animate-pulse" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 absolute -top-1 -right-1 border-2 border-slate-900" />
          </div>
          <span className="text-xs font-bold tracking-wide">Ask ProcuraBot</span>
        </button>
      )}

      {/* Sidepanel Chatbot */}
      <ChatbotPanel
        isOpen={isChatbotOpen}
        onClose={() => setIsChatbotOpen(false)}
        currentUser={currentUser}
        requisitions={requisitions}
        purchaseOrders={purchaseOrders}
        suppliers={suppliers}
        metrics={metrics}
        auditLogs={auditLogs}
        onNavigateTab={setCurrentTab}
      />
    </div>
  );
}
