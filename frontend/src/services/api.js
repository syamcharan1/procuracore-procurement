import axios from 'axios';

export const BACKEND_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8080').replace(/\/$/, '');
const API_BASE = `${BACKEND_URL}/api`;

const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Attach JWT token to requests if present
client.interceptors.request.use(config => {
  const token = localStorage.getItem('procura_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const api = {
  auth: {
    login: (username, password) => client.post('/auth/login', { username, password }),
    signup: (payload) => client.post('/auth/signup', payload),
    me: () => client.get('/auth/me')
  },
  suppliers: {
    getAll: () => client.get('/suppliers'),
    create: (data) => client.post('/suppliers', data),
    updateCompliance: (id, status) => client.patch(`/suppliers/${id}/compliance?status=${status}`)
  },
  requisitions: {
    getAll: () => client.get('/requisitions'),
    getPending: () => client.get('/requisitions/pending'),
    getById: (id) => client.get(`/requisitions/${id}`),
    create: (data) => client.post('/requisitions', data),
    markDelivered: (id) => client.patch(`/requisitions/${id}/deliver`)
  },
  approvals: {
    getInbox: () => client.get('/approvals/inbox'),
    process: (prId, action, comments) => client.post(`/approvals/${prId}/action`, { action, comments })
  },
  orders: {
    getAll: () => client.get('/purchase-orders'),
    getById: (id) => client.get(`/purchase-orders/${id}`),
    updateStatus: (id, status) => client.patch(`/purchase-orders/${id}/status?status=${status}`),
    recordReceipt: (id, data) => client.post(`/purchase-orders/${id}/goods-receipt`, data)
  },
  analytics: {
    getDashboard: () => client.get('/analytics/dashboard')
  },
  audit: {
    getLogs: () => client.get('/audit-logs')
  },
  master: {
    getDepartments: () => client.get('/master-data/departments'),
    getCategories: () => client.get('/master-data/categories'),
    getUsers: () => client.get('/master-data/users')
  }
};
