import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// ── SVG Icons ────────────────────────────────────────────────────────────────
const icons = {
  overview: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
      <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
    </svg>
  ),
  transactions: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15">
      <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
      <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
      <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
    </svg>
  ),
  analytics: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15">
      <line x1="18" y1="20" x2="18" y2="10"/>
      <line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  ),
  settings: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  ),
  plus: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="13" height="13">
      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  ),
  trash: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="13" height="13">
      <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
      <path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
    </svg>
  ),
};

const categoryIcons = {
  Food: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
      <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
      <line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>
    </svg>
  ),
  Transport: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
      <rect x="1" y="3" width="15" height="13" rx="2"/>
      <path d="M16 8h4l3 3v5h-7V8z"/>
      <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
    </svg>
  ),
  Shopping: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  ),
  Bills: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
    </svg>
  ),
  Health: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  ),
  Entertainment: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
      <rect x="2" y="2" width="20" height="20" rx="2.18"/>
      <line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/>
      <line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/>
      <line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/>
      <line x1="17" y1="7" x2="22" y2="7"/>
    </svg>
  ),
  Salary: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
      <rect x="2" y="7" width="20" height="14" rx="2"/>
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
      <line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>
    </svg>
  ),
  Other: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  ),
};

// ── Helpers ───────────────────────────────────────────────────────────────────
const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
};

const fmt = (n) => n.toLocaleString('en-PK');

const navItems = [
  { id: 'overview',      label: 'Overview',      icon: 'overview' },
  { id: 'transactions',  label: 'Transactions',   icon: 'transactions' },
  { id: 'analytics',     label: 'Analytics',      icon: 'analytics' },
];

// ── Styles ────────────────────────────────────────────────────────────────────
const S = {
  shell: {
    display: 'flex', height: '100vh',
    fontFamily: "'Inter', -apple-system, sans-serif",
    overflow: 'hidden', background: '#f0f2f8',
  },

  // Sidebar
  sidebar: {
    width: '220px', background: '#0c1220',
    display: 'flex', flexDirection: 'column',
    padding: '28px 0 24px', flexShrink: 0,
    position: 'relative', overflow: 'hidden',
  },
  sidebarGlow: {
    position: 'absolute', top: '-60px', left: '-60px',
    width: '200px', height: '200px',
    background: 'radial-gradient(circle, rgba(52,211,153,0.08) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  brand: { padding: '0 22px 32px' },
  brandName: { fontSize: '15px', fontWeight: '700', color: '#fff', letterSpacing: '-0.3px' },
  brandSub: { fontSize: '10px', color: 'rgba(255,255,255,0.25)', marginTop: '2px', letterSpacing: '0.5px', textTransform: 'uppercase' },
  navGroupLabel: { fontSize: '9px', color: 'rgba(255,255,255,0.18)', padding: '0 22px 8px', letterSpacing: '1.2px', textTransform: 'uppercase' },
  navItem: (active) => ({
    display: 'flex', alignItems: 'center', gap: '10px',
    padding: '10px 22px', fontSize: '13px', cursor: 'pointer',
    color: active ? '#34d399' : 'rgba(255,255,255,0.38)',
    borderLeft: active ? '2px solid #34d399' : '2px solid transparent',
    background: active ? 'linear-gradient(90deg, rgba(52,211,153,0.08) 0%, transparent 100%)' : 'transparent',
    marginBottom: '2px',
  }),
  navDivider: { height: '1px', background: 'rgba(255,255,255,0.05)', margin: '12px 22px' },
  sidebarBottom: { marginTop: 'auto', padding: '0 22px' },
  userCard: {
    display: 'flex', alignItems: 'center', gap: '10px',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '10px', padding: '10px 12px',
  },
  avatar: {
    width: '32px', height: '32px', borderRadius: '8px',
    background: 'linear-gradient(135deg, #34d399, #059669)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '13px', fontWeight: '700', color: '#fff', flexShrink: 0,
  },
  userName: { fontSize: '12px', fontWeight: '600', color: '#fff' },
  userLogout: { fontSize: '10px', color: 'rgba(255,255,255,0.25)', marginTop: '1px', cursor: 'pointer' },

  // Main
  main: { flex: 1, background: '#f0f2f8', display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  topbar: {
    background: '#fff', borderBottom: '1px solid #e4e8f0',
    padding: '0 28px', height: '60px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0,
  },
  greeting: { fontSize: '14px', fontWeight: '500', color: '#0f172a' },
  greetingSub: { color: '#94a3b8', fontWeight: '400' },
  topbarRight: { display: 'flex', alignItems: 'center', gap: '12px' },
  topbarDate: { fontSize: '11px', color: '#94a3b8' },
  btnAdd: {
    background: '#0f172a', color: '#34d399', border: 'none',
    borderRadius: '8px', padding: '8px 16px', fontSize: '12px',
    fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit',
    letterSpacing: '0.2px', display: 'flex', alignItems: 'center', gap: '6px',
  },

  content: { flex: 1, overflowY: 'auto', padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '20px' },

  // Stat cards
  statRow: { display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', gap: '16px' },
  statCardBalance: {
    borderRadius: '14px', padding: '22px',
    background: '#0f172a', position: 'relative', overflow: 'hidden',
  },
  statCardLight: (color) => ({
    borderRadius: '14px', padding: '22px',
    background: '#fff', border: '1px solid #e4e8f0',
    boxShadow: '0 2px 8px rgba(15,23,42,0.04)',
  }),
  statGlow: {
    position: 'absolute', top: '-40px', right: '-40px',
    width: '160px', height: '160px',
    background: 'radial-gradient(circle, rgba(52,211,153,0.2) 0%, transparent 65%)',
    pointerEvents: 'none',
  },
  statLabel: (dark) => ({
    fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.8px',
    marginBottom: '12px', color: dark ? 'rgba(255,255,255,0.3)' : '#94a3b8',
  }),
  statAmount: (color) => ({
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    fontSize: '26px', fontWeight: '600', letterSpacing: '-1px', lineHeight: 1, color,
  }),
  statCurrency: { fontSize: '13px', fontWeight: '400', opacity: 0.6, marginRight: '2px' },
  statSub: (dark) => ({
    marginTop: '10px', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '5px',
    color: dark ? 'rgba(255,255,255,0.25)' : '#94a3b8',
  }),
  badgeUp: { fontSize: '10px', padding: '2px 6px', borderRadius: '4px', fontWeight: '600', background: 'rgba(16,185,129,0.12)', color: '#10b981' },
  badgeDown: { fontSize: '10px', padding: '2px 6px', borderRadius: '4px', fontWeight: '600', background: 'rgba(244,63,94,0.1)', color: '#f43f5e' },

  // Cards
  bottomGrid: { display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '16px' },
  card: {
    background: '#fff', border: '1px solid #e4e8f0',
    borderRadius: '14px', padding: '20px',
    boxShadow: '0 2px 8px rgba(15,23,42,0.04)',
  },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
  cardTitle: { fontSize: '13px', fontWeight: '600', color: '#0f172a' },
  cardLink: { fontSize: '11px', color: '#34d399', cursor: 'pointer', fontWeight: '500' },

  // Transaction rows
  txItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f5f9' },
  txLeft: { display: 'flex', alignItems: 'center', gap: '11px' },
  txIconBox: {
    width: '36px', height: '36px', borderRadius: '10px',
    background: '#f5f6fa', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  txTitle: { fontSize: '13px', fontWeight: '500', color: '#0f172a' },
  txMeta: { fontSize: '11px', color: '#94a3b8', marginTop: '2px' },
  txAmount: (inc) => ({
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    fontSize: '13px', fontWeight: '600', letterSpacing: '-0.3px',
    color: inc ? '#10b981' : '#f43f5e',
  }),
  btnDelete: {
    background: '#fff1f2', color: '#f43f5e', border: 'none',
    borderRadius: '6px', padding: '5px 8px', fontSize: '12px',
    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px',
  },

  // Form
  formCard: { background: '#fff', border: '1px solid #e4e8f0', borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(15,23,42,0.04)' },
  formTitle: { fontSize: '14px', fontWeight: '600', color: '#0f172a', marginBottom: '16px' },
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' },
  input: {
    width: '100%', padding: '10px 12px', borderRadius: '8px',
    border: '1px solid #e2e8f0', fontSize: '13px',
    outline: 'none', background: '#f8fafc', fontFamily: 'inherit',
    color: '#0f172a',
  },
  formActions: { display: 'flex', gap: '10px', marginTop: '4px' },
  btnSave: {
    background: '#0f172a', color: '#34d399', border: 'none',
    borderRadius: '8px', padding: '10px 20px', fontSize: '13px',
    cursor: 'pointer', fontWeight: '600', fontFamily: 'inherit',
  },
  btnCancel: {
    background: '#f1f5f9', color: '#64748b', border: 'none',
    borderRadius: '8px', padding: '10px 20px', fontSize: '13px',
    cursor: 'pointer', fontFamily: 'inherit',
  },

  empty: { color: '#94a3b8', fontSize: '13px', textAlign: 'center', padding: '40px 0' },
};

// ── Component ─────────────────────────────────────────────────────────────────
const Dashboard = () => {
  const { user, token, logout } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('Food');
  const [description, setDescription] = useState('');
  const [activePage, setActivePage] = useState('overview');
  const [showForm, setShowForm] = useState(false);

  const fetchTransactions = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/transactions', {
        headers: { Authorization: token },
      });
      setTransactions(res.data);
    } catch (err) { console.log(err); }
  };

  useEffect(() => { fetchTransactions(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/transactions',
        { title, amount: parseFloat(amount), type, category, description },
        { headers: { Authorization: token } }
      );
      setTitle(''); setAmount(''); setDescription('');
      setShowForm(false);
      fetchTransactions();
    } catch (err) { console.log(err); }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/transactions/${id}`, {
        headers: { Authorization: token },
      });
      fetchTransactions();
    } catch (err) { console.log(err); }
  };

  const totalIncome  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const categoryData = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      const ex = acc.find(i => i.name === t.category);
      if (ex) ex.value += t.amount;
      else acc.push({ name: t.category, value: t.amount });
      return acc;
    }, []);

  const today = new Date().toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div style={S.shell}>

      {/* ── Sidebar ── */}
      <div style={S.sidebar}>
        <div style={S.sidebarGlow} />

        <div style={S.brand}>
          <div style={S.brandName}>FinanceIQ</div>
          <div style={S.brandSub}>Personal Dashboard</div>
        </div>

        <div style={S.navGroupLabel}>Main</div>
        {navItems.map(item => (
          <div key={item.id} onClick={() => setActivePage(item.id)} style={S.navItem(activePage === item.id)}>
            <span style={{ width: '18px', height: '18px', display: 'flex', alignItems: 'center' }}>
              {icons[item.icon]}
            </span>
            {item.label}
          </div>
        ))}

        <div style={S.navDivider} />
        <div style={S.navGroupLabel}>Account</div>
        <div style={S.navItem(false)}>
          <span style={{ width: '18px', height: '18px', display: 'flex', alignItems: 'center' }}>{icons.settings}</span>
          Settings
        </div>

        <div style={S.sidebarBottom}>
          <div style={S.userCard}>
            <div style={S.avatar}>{user?.name?.charAt(0).toUpperCase()}</div>
            <div>
              <div style={S.userName}>{user?.name}</div>
              <div onClick={logout} style={S.userLogout}>Logout</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main ── */}
      <div style={S.main}>

        {/* Topbar */}
        <div style={S.topbar}>
          <div style={S.greeting}>
            {getGreeting()}, {user?.name} <span style={S.greetingSub}>— here's your overview</span>
          </div>
          <div style={S.topbarRight}>
            <div style={S.topbarDate}>{today}</div>
            <button style={S.btnAdd} onClick={() => setShowForm(!showForm)}>
              {icons.plus} Add transaction
            </button>
          </div>
        </div>

        {/* Content */}
        <div style={S.content}>

          {/* Add Transaction Form */}
          {showForm && (
            <div style={S.formCard}>
              <div style={S.formTitle}>New Transaction</div>
              <form onSubmit={handleAdd}>
                <div style={S.formGrid}>
                  <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required style={S.input} />
                  <input placeholder="Amount (PKR)" type="number" value={amount} onChange={e => setAmount(e.target.value)} required style={S.input} />
                  <select value={type} onChange={e => setType(e.target.value)} style={S.input}>
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                  <select value={category} onChange={e => setCategory(e.target.value)} style={S.input}>
                    {['Food','Transport','Shopping','Bills','Health','Entertainment','Salary','Other'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <input placeholder="Description (optional)" value={description} onChange={e => setDescription(e.target.value)} style={{ ...S.input, marginBottom: '12px' }} />
                <div style={S.formActions}>
                  <button type="submit" style={S.btnSave}>Save</button>
                  <button type="button" onClick={() => setShowForm(false)} style={S.btnCancel}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          {/* ── Overview ── */}
          {activePage === 'overview' && (
            <>
              {/* Stat Cards */}
              <div style={S.statRow}>
                <div style={S.statCardBalance}>
                  <div style={S.statGlow} />
                  <div style={S.statLabel(true)}>Net Balance</div>
                  <div style={S.statAmount('#34d399')}>
                    <span style={S.statCurrency}>PKR</span> {fmt(balance)}
                  </div>
                  <div style={S.statSub(true)}>
                    <span style={S.badgeUp}>Your net worth</span>
                  </div>
                </div>
                <div style={S.statCardLight()}>
                  <div style={S.statLabel(false)}>Total Income</div>
                  <div style={S.statAmount('#10b981')}>
                    <span style={S.statCurrency}>PKR</span> {fmt(totalIncome)}
                  </div>
                  <div style={S.statSub(false)}>All time earnings</div>
                </div>
                <div style={S.statCardLight()}>
                  <div style={S.statLabel(false)}>Total Expenses</div>
                  <div style={S.statAmount('#f43f5e')}>
                    <span style={S.statCurrency}>PKR</span> {fmt(totalExpense)}
                  </div>
                  <div style={S.statSub(false)}>All time spending</div>
                </div>
              </div>

              {/* Bottom Row */}
              <div style={S.bottomGrid}>
                {/* Recent Transactions */}
                <div style={S.card}>
                  <div style={S.cardHeader}>
                    <div style={S.cardTitle}>Recent transactions</div>
                    <div style={S.cardLink} onClick={() => setActivePage('transactions')}>View all →</div>
                  </div>
                  {transactions.length === 0 ? (
                    <div style={S.empty}>No transactions yet — add one above</div>
                  ) : (
                    transactions.slice(0, 5).map((t, i) => (
                      <div key={t._id} style={{ ...S.txItem, borderBottom: i === Math.min(4, transactions.length - 1) ? 'none' : '1px solid #f1f5f9' }}>
                        <div style={S.txLeft}>
                          <div style={S.txIconBox}>{categoryIcons[t.category] || categoryIcons.Other}</div>
                          <div>
                            <div style={S.txTitle}>{t.title}</div>
                            <div style={S.txMeta}>{t.category} · {new Date(t.date).toLocaleDateString()}</div>
                          </div>
                        </div>
                        <div style={S.txAmount(t.type === 'income')}>
                          {t.type === 'income' ? '+' : '−'} PKR {fmt(t.amount)}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Bar Chart */}
                <div style={S.card}>
                  <div style={S.cardHeader}>
                    <div style={S.cardTitle}>Spending by category</div>
                  </div>
                  {categoryData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={categoryData} barSize={28}>
                        <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8', fontFamily: 'Inter, sans-serif' }} axisLine={false} tickLine={false} />
                        <YAxis hide />
                        <Tooltip
                          formatter={(v) => [`PKR ${fmt(v)}`, 'Spent']}
                          contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '8px', fontSize: '12px', color: '#34d399', fontFamily: 'Inter, sans-serif' }}
                          cursor={{ fill: 'rgba(52,211,153,0.06)' }}
                        />
                        <Bar dataKey="value" fill="#34d399" radius={[5, 5, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div style={S.empty}>Add expenses to see chart</div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* ── Transactions ── */}
          {activePage === 'transactions' && (
            <div style={S.card}>
              <div style={S.cardHeader}>
                <div style={S.cardTitle}>All transactions</div>
                <div style={{ fontSize: '11px', color: '#94a3b8' }}>{transactions.length} total</div>
              </div>
              {transactions.length === 0 ? (
                <div style={S.empty}>No transactions yet — add one above</div>
              ) : (
                transactions.map((t, i) => (
                  <div key={t._id} style={{ ...S.txItem, borderBottom: i === transactions.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                    <div style={S.txLeft}>
                      <div style={S.txIconBox}>{categoryIcons[t.category] || categoryIcons.Other}</div>
                      <div>
                        <div style={S.txTitle}>{t.title}</div>
                        <div style={S.txMeta}>{t.category} · {new Date(t.date).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={S.txAmount(t.type === 'income')}>
                        {t.type === 'income' ? '+' : '−'} PKR {fmt(t.amount)}
                      </div>
                      <button onClick={() => handleDelete(t._id)} style={S.btnDelete}>
                        {icons.trash} Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ── Analytics ── */}
          {activePage === 'analytics' && (
            <div style={S.card}>
              <div style={S.cardHeader}>
                <div style={S.cardTitle}>Spending analytics</div>
              </div>
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height={380}>
                  <BarChart data={categoryData} barSize={36}>
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8', fontFamily: 'Inter, sans-serif' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#94a3b8', fontFamily: 'Inter, sans-serif' }} axisLine={false} tickLine={false} tickFormatter={(v) => `PKR ${fmt(v)}`} />
                    <Tooltip
                      formatter={(v) => [`PKR ${fmt(v)}`, 'Spent']}
                      contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '8px', fontSize: '12px', color: '#34d399', fontFamily: 'Inter, sans-serif' }}
                      cursor={{ fill: 'rgba(52,211,153,0.06)' }}
                    />
                    <Bar dataKey="value" fill="#34d399" radius={[5, 5, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ ...S.empty, padding: '80px 0' }}>Add transactions to see analytics</div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Dashboard;