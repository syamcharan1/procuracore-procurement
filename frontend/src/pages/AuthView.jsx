import React, { useState } from 'react';
import {
  ShieldCheck,
  LogIn,
  UserPlus,
  Eye,
  EyeOff,
  AlertCircle,
  Building2,
  UserCheck,
  Briefcase,
  Crown,
  ClipboardList,
  ArrowRight
} from 'lucide-react';
import { api } from '../services/api';
import { INITIAL_USERS } from '../services/mockData';

const ROLE_OPTIONS = [
  {
    value: 'ROLE_REQUESTER',
    label: 'Requestor',
    description: 'Create & track purchase requisitions',
    icon: ClipboardList,
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  {
    value: 'ROLE_APPROVER',
    label: 'Manager (Approver)',
    description: 'Review & authorize department requests',
    icon: UserCheck,
    badge: 'bg-sky-50 text-sky-700 border-sky-200'
  },
  {
    value: 'ROLE_PROCUREMENT_OFFICER',
    label: 'Procurement Officer',
    description: 'Manage POs, suppliers & finance approvals',
    icon: Briefcase,
    badge: 'bg-amber-50 text-amber-700 border-amber-200'
  },
  {
    value: 'ROLE_ADMIN',
    label: 'Admin',
    description: 'Full governance & executive authorization',
    icon: Crown,
    badge: 'bg-purple-50 text-purple-700 border-purple-200'
  }
];

const DEPARTMENTS = [
  { code: 'DEPT-IT', name: 'Information Technology' },
  { code: 'DEPT-OPS', name: 'Operations & Supply Chain' },
  { code: 'DEPT-FIN', name: 'Corporate Finance' },
  { code: 'DEPT-HR', name: 'Human Resources' },
  { code: 'DEPT-MKT', name: 'Marketing & Branding' }
];

const CUSTOM_USERS_KEY = 'procura_custom_users';

function getStoredCustomUsers() {
  try {
    const raw = localStorage.getItem(CUSTOM_USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveStoredCustomUsers(users) {
  localStorage.setItem(CUSTOM_USERS_KEY, JSON.stringify(users));
}

export default function AuthView({ onAuthSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Login form state
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup form state
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('ROLE_REQUESTER');
  const [departmentCode, setDepartmentCode] = useState('DEPT-IT');

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const handleQuickFill = (user) => {
    setMode('login');
    setError('');
    setLoginUsername(user.username);
    setLoginPassword('password123');
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!loginUsername.trim() || !loginPassword) {
      setError('Please enter both username and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.auth.login(loginUsername.trim(), loginPassword);
      const data = res.data;
      onAuthSuccess(
        {
          id: data.id,
          username: data.username,
          fullName: data.fullName,
          email: data.email,
          role: data.role,
          departmentName: data.departmentName || 'Enterprise'
        },
        data.token
      );
    } catch (err) {
      // If backend responded with an explicit auth error, show it
      if (err.response) {
        setError(err.response.data?.message || 'Invalid username or password.');
        setLoading(false);
        return;
      }

      // Offline/preview fallback against INITIAL_USERS + locally registered users
      const trimmed = loginUsername.trim();
      const customUsers = getStoredCustomUsers();
      const matchedCustom = customUsers.find(
        (u) => u.username === trimmed && u.password === loginPassword
      );
      if (matchedCustom) {
        const { password: _, ...safeUser } = matchedCustom;
        onAuthSuccess(safeUser, null);
        setLoading(false);
        return;
      }

      const matchedMock = INITIAL_USERS.find(
        (u) => u.username === trimmed && loginPassword === 'password123'
      );
      if (matchedMock) {
        onAuthSuccess(matchedMock, null);
        setLoading(false);
        return;
      }

      setError('Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !username.trim() || !email.trim() || !password) {
      setError('Please fill in all required fields.');
      return;
    }
    if (username.trim().length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    const payload = {
      fullName: fullName.trim(),
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password,
      role,
      departmentCode
    };

    try {
      const res = await api.auth.signup(payload);
      const data = res.data;
      onAuthSuccess(
        {
          id: data.id,
          username: data.username,
          fullName: data.fullName,
          email: data.email,
          role: data.role,
          departmentName: data.departmentName || 'Enterprise'
        },
        data.token
      );
    } catch (err) {
      if (err.response) {
        const fieldErrors = err.response.data?.fieldErrors;
        const firstFieldErr = fieldErrors ? Object.values(fieldErrors)[0] : null;
        setError(firstFieldErr || err.response.data?.message || 'Unable to create account.');
        setLoading(false);
        return;
      }

      // Offline/preview fallback: persist locally
      const customUsers = getStoredCustomUsers();
      const existsUsername =
        INITIAL_USERS.some((u) => u.username === payload.username) ||
        customUsers.some((u) => u.username === payload.username);
      if (existsUsername) {
        setError(`Username "${payload.username}" is already taken.`);
        setLoading(false);
        return;
      }
      const existsEmail =
        INITIAL_USERS.some((u) => u.email === payload.email) ||
        customUsers.some((u) => u.email === payload.email);
      if (existsEmail) {
        setError(`Email "${payload.email}" is already registered.`);
        setLoading(false);
        return;
      }

      const deptObj = DEPARTMENTS.find((d) => d.code === departmentCode);
      const newUser = {
        id: Date.now(),
        username: payload.username,
        fullName: payload.fullName,
        email: payload.email,
        password: payload.password,
        role: payload.role,
        departmentName: deptObj ? deptObj.name : 'Enterprise'
      };
      saveStoredCustomUsers([...customUsers, newUser]);
      const { password: _, ...safeUser } = newUser;
      onAuthSuccess(safeUser, null);
    } finally {
      setLoading(false);
    }
  };

  const roleBadgeFor = (r) => {
    switch (r) {
      case 'ROLE_ADMIN':
        return { label: 'Admin', cls: 'bg-purple-100 text-purple-700' };
      case 'ROLE_APPROVER':
        return { label: 'Manager', cls: 'bg-sky-100 text-sky-700' };
      case 'ROLE_PROCUREMENT_OFFICER':
        return { label: 'Officer', cls: 'bg-amber-100 text-amber-700' };
      default:
        return { label: 'Requestor', cls: 'bg-emerald-100 text-emerald-700' };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200/20">
        {/* Left Branding & Quick Accounts Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-sky-500 via-indigo-500 to-sky-400 flex items-center justify-center shadow-lg shadow-sky-500/30">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold tracking-tight">
                  Procura<span className="text-sky-400">Core</span>
                </h1>
                <p className="text-[11px] text-slate-400 font-medium">
                  Enterprise Procurement &amp; Governance
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-extrabold leading-snug mb-2">
              {mode === 'login' ? 'Welcome back to your workspace' : 'Create your ProcuraCore account'}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Role-based procurement workflows for Requestors, Managers, Procurement Officers, and Admins.
            </p>

            {/* Demo Accounts Quick-Fill */}
            <div className="bg-slate-800/60 border border-slate-700/70 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                  Quick Sign-In Accounts
                </span>
                <span className="text-[10px] text-slate-400 font-mono">pwd: password123</span>
              </div>
              <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                {INITIAL_USERS.map((u) => {
                  const badge = roleBadgeFor(u.role);
                  return (
                    <button
                      key={u.username}
                      type="button"
                      onClick={() => handleQuickFill(u)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-slate-700/60 hover:border-sky-500/50 transition-all text-left group cursor-pointer"
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-100 group-hover:text-sky-300 transition-colors">
                          {u.fullName}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          @{u.username} · {u.departmentName}
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badge.cls}`}>
                        {badge.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>3 Requestors · Admin · Officer · Manager</span>
            <span className="text-emerald-400 font-semibold">v1.0</span>
          </div>
        </div>

        {/* Right Auth Form Panel */}
        <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center bg-white">
          {/* Mode Tabs */}
          <div className="flex p-1 bg-slate-100 rounded-2xl mb-6 border border-slate-200/80">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In</span>
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                mode === 'signup'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>Sign Up</span>
            </button>
          </div>

          {error && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Username</label>
                <input
                  type="text"
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  placeholder="e.g. requester.arun or admin"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  autoComplete="username"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent pr-10"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-sky-600/25 flex items-center justify-center space-x-2 transition-all cursor-pointer disabled:opacity-60"
              >
                <span>{loading ? 'Signing in...' : 'Sign In to Portal'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-center text-xs text-slate-500 pt-2">
                New to ProcuraCore?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className="text-sky-600 font-bold hover:underline cursor-pointer"
                >
                  Create an account
                </button>
              </p>

              {/* Bottom Quick-Fill Credential Buttons */}
              <div className="pt-4 mt-4 border-t border-slate-200/80">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Click to Fill Credentials
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Password: password123
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {INITIAL_USERS.map((u) => {
                    const badge = roleBadgeFor(u.role);
                    const isSelected = loginUsername === u.username && loginPassword === 'password123';
                    return (
                      <button
                        key={u.username}
                        type="button"
                        onClick={() => handleQuickFill(u)}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-500/20'
                            : 'border-slate-200 bg-slate-50/70 hover:bg-sky-50/50 hover:border-sky-300'
                        }`}
                      >
                        <div className="min-w-0 pr-2">
                          <div className="text-xs font-bold text-slate-800 truncate">
                            {u.fullName}
                          </div>
                          <div className="text-[10px] text-slate-500 font-mono truncate">
                            {u.username} / password123
                          </div>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${badge.cls}`}>
                          {badge.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSignupSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Priya Sharma"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="requester.priya"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Work Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="priya@procura.in"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min 6 characters"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Department</label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    value={departmentCode}
                    onChange={(e) => setDepartmentCode(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d.code} value={d.code}>
                        {d.name} ({d.code})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Select Role</label>
                <div className="grid grid-cols-2 gap-2">
                  {ROLE_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = role === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setRole(opt.value)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'border-sky-500 bg-sky-50/70 ring-2 ring-sky-500/20'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <Icon className={`w-4 h-4 ${active ? 'text-sky-600' : 'text-slate-400'}`} />
                          <span className="text-xs font-bold text-slate-900">{opt.label}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-0.5 leading-tight">{opt.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-sky-600/25 flex items-center justify-center space-x-2 transition-all cursor-pointer disabled:opacity-60"
              >
                <span>{loading ? 'Creating account...' : 'Create Account & Sign In'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-center text-xs text-slate-500 pt-1">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="text-sky-600 font-bold hover:underline cursor-pointer"
                >
                  Sign in
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
