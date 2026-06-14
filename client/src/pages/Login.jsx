import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const S = {
  page: {
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    minHeight: '100vh', background: '#f0f2f8',
    fontFamily: "'Inter', -apple-system, sans-serif",
  },
  shell: {
    display: 'flex', width: '960px', height: '620px',
    borderRadius: '20px', overflow: 'hidden',
    boxShadow: '0 32px 80px rgba(15,23,42,0.2), 0 0 0 1px rgba(15,23,42,0.06)',
  },

  // ── Left panel ──
  left: {
    width: '420px', background: '#0c1220',
    display: 'flex', flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '44px 48px', position: 'relative',
    overflow: 'hidden', flexShrink: 0,
  },
  glow1: {
    position: 'absolute', top: '-80px', left: '-80px',
    width: '300px', height: '300px',
    background: 'radial-gradient(circle, rgba(52,211,153,0.15) 0%, transparent 65%)',
    pointerEvents: 'none',
  },
  glow2: {
    position: 'absolute', bottom: '-60px', right: '-60px',
    width: '260px', height: '260px',
    background: 'radial-gradient(circle, rgba(52,211,153,0.07) 0%, transparent 65%)',
    pointerEvents: 'none',
  },
  brandName: { fontSize: '20px', fontWeight: '700', color: '#fff', letterSpacing: '-0.4px', position: 'relative', zIndex: 1 },
  brandSub:  { fontSize: '11px', color: 'rgba(255,255,255,0.25)', marginTop: '3px', textTransform: 'uppercase', letterSpacing: '0.6px', position: 'relative', zIndex: 1 },

  leftBody: { position: 'relative', zIndex: 1 },
  headline: { fontSize: '28px', fontWeight: '700', color: '#fff', lineHeight: 1.25, letterSpacing: '-0.6px', marginBottom: '14px' },
  headlineAccent: { color: '#34d399' },
  desc: { fontSize: '13px', color: 'rgba(255,255,255,0.38)', lineHeight: 1.7 },

  statPills: { display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '32px' },
  statPill: {
    display: 'flex', alignItems: 'center', gap: '12px',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '10px', padding: '12px 16px',
  },
  pillIcon: {
    width: '32px', height: '32px', borderRadius: '8px',
    background: 'rgba(52,211,153,0.1)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  pillLabel: { fontSize: '11px', color: 'rgba(255,255,255,0.3)' },
  pillValue: { fontFamily: "'JetBrains Mono', 'Fira Code', monospace", fontSize: '13px', color: '#34d399', fontWeight: '600', marginTop: '1px' },

  leftFooter: { position: 'relative', zIndex: 1, fontSize: '11px', color: 'rgba(255,255,255,0.2)', lineHeight: 1.6 },

  // ── Right panel ──
  right: {
    flex: 1, background: '#fff',
    display: 'flex', flexDirection: 'column', justifyContent: 'center',
    padding: '52px',
  },
  eyebrow: { fontSize: '11px', color: '#34d399', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' },
  formTitle: { fontSize: '22px', fontWeight: '700', color: '#0f172a', letterSpacing: '-0.4px', marginBottom: '6px' },
  formSub:   { fontSize: '13px', color: '#94a3b8', marginBottom: '32px' },

  errorBar: {
    background: '#fff1f2', border: '1px solid #fecdd3',
    borderRadius: '8px', padding: '10px 14px',
    fontSize: '12px', color: '#f43f5e',
    display: 'flex', alignItems: 'center', gap: '8px',
    marginBottom: '20px',
  },

  field: { marginBottom: '18px' },
  fieldRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' },
  label: { display: 'block', fontSize: '12px', fontWeight: '500', color: '#475569', marginBottom: '6px' },
  labelInline: { fontSize: '12px', fontWeight: '500', color: '#475569' },
  forgot: { fontSize: '11px', color: '#34d399', cursor: 'pointer', fontWeight: '500' },

  inputWrap: { position: 'relative' },
  inputIcon: { position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' },
  input: {
    width: '100%', padding: '11px 12px 11px 38px',
    border: '1px solid #e2e8f0', borderRadius: '9px',
    fontSize: '13px', fontFamily: "'Inter', sans-serif",
    color: '#0f172a', background: '#f8fafc', outline: 'none',
    boxSizing: 'border-box',
  },

  btnSubmit: {
    width: '100%', padding: '12px',
    background: '#0f172a', color: '#34d399',
    border: 'none', borderRadius: '9px',
    fontSize: '13px', fontWeight: '600', cursor: 'pointer',
    fontFamily: "'Inter', sans-serif", letterSpacing: '0.2px',
    marginTop: '8px', display: 'flex', alignItems: 'center',
    justifyContent: 'center', gap: '8px',
  },

  divider: { display: 'flex', alignItems: 'center', gap: '12px', margin: '20px 0' },
  dividerLine: { flex: 1, height: '1px', background: '#f1f5f9' },
  dividerText: { fontSize: '11px', color: '#cbd5e1' },

  registerRow: { textAlign: 'center', fontSize: '12px', color: '#94a3b8' },
};

const Login = () => {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const { login }  = useAuth();
  const navigate   = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      login(res.data.user, res.data.token);
      navigate('/dashboard');
    } catch {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div style={S.page}>
      <div style={S.shell}>

        {/* ── Left panel ── */}
        <div style={S.left}>
          <div style={S.glow1} />
          <div style={S.glow2} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={S.brandName}>FinanceIQ</div>
            <div style={S.brandSub}>Personal Dashboard</div>
          </div>

          <div style={S.leftBody}>
            <div style={S.headline}>
              Take control of your <span style={S.headlineAccent}>finances</span> today.
            </div>
            <div style={S.desc}>
              Track income, manage expenses, and understand your spending — all in one clean dashboard.
            </div>

            <div style={S.statPills}>
              <div style={S.statPill}>
                <div style={S.pillIcon}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                  </svg>
                </div>
                <div>
                  <div style={S.pillLabel}>Net Balance</div>
                  <div style={S.pillValue}>PKR 124,500</div>
                </div>
              </div>

              <div style={S.statPill}>
                <div style={S.pillIcon}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
                  </svg>
                </div>
                <div>
                  <div style={S.pillLabel}>Monthly Savings</div>
                  <div style={S.pillValue}>↑ 12% this month</div>
                </div>
              </div>
            </div>
          </div>

          <div style={S.leftFooter}>
            <div>© 2025 FinanceIQ. All rights reserved by Fatima Hussain.</div>
        
          </div>
        </div>

        {/* ── Right panel ── */}
        <div style={S.right}>
          <div style={S.eyebrow}>Welcome back</div>
          <div style={S.formTitle}>Sign in to your account</div>
          <div style={S.formSub}>Enter your credentials to access your dashboard</div>

          {error && (
            <div style={S.errorBar}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div style={S.field}>
              <label style={S.label}>Email address</label>
              <div style={S.inputWrap}>
                <span style={S.inputIcon}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                </span>
                <input
                  type="email" placeholder="Fatima@gmail.com"
                  value={email} onChange={e => setEmail(e.target.value)}
                  required style={S.input}
                />
              </div>
            </div>

            {/* Password */}
            <div style={S.field}>
              <div style={S.fieldRow}>
                <span style={S.labelInline}>Password</span>
                <span style={S.forgot}>Forgot password?</span>
              </div>
              <div style={S.inputWrap}>
                <span style={S.inputIcon}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <input
                  type="password" placeholder="••••••••"
                  value={password} onChange={e => setPassword(e.target.value)}
                  required style={S.input}
                />
              </div>
            </div>

            <button type="submit" style={S.btnSubmit}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>
              </svg>
              Sign in
            </button>
          </form>

          <div style={S.divider}>
            <div style={S.dividerLine} />
            <div style={S.dividerText}>or</div>
            <div style={S.dividerLine} />
          </div>

          <div style={S.registerRow}>
            Don't have an account? <Link to="/register" style={{ color: '#34d399', fontWeight: '600', textDecoration: 'none' }}>Create one free</Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;