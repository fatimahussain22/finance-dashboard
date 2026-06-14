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
  wrap: {
    width: '640px',
  },
  topBar: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    marginBottom: '24px',
  },
  brandName: { fontSize: '17px', fontWeight: '700', color: '#0c1220', letterSpacing: '-0.4px' },
  brandSub: { fontSize: '10px', color: '#94a3b8', letterSpacing: '2px', marginLeft: '10px', textTransform: 'uppercase' },
  signInHint: { fontSize: '12px', color: '#64748b' },
  signInLink: { color: '#34d399', fontWeight: '600', textDecoration: 'none' },

  shell: {
    background: '#fff', borderRadius: '20px', overflow: 'hidden',
    boxShadow: '0 24px 60px rgba(15,23,42,0.12), 0 0 0 1px rgba(15,23,42,0.05)',
  },

  header: {
    background: '#0c1220', padding: '32px 40px',
    position: 'relative', overflow: 'hidden',
  },
  headerGlow: {
    position: 'absolute', top: '-60px', right: '-60px',
    width: '200px', height: '200px',
    background: 'radial-gradient(circle, rgba(52,211,153,0.12) 0%, transparent 65%)',
    pointerEvents: 'none',
  },
  eyebrow: {
    fontSize: '11px', fontWeight: '600', color: '#34d399',
    letterSpacing: '1.5px', textTransform: 'uppercase',
    margin: '0 0 8px', position: 'relative', zIndex: 1,
  },
  formTitle: {
    fontSize: '24px', fontWeight: '700', color: '#fff',
    letterSpacing: '-0.5px', margin: '0 0 6px', lineHeight: 1.2,
    position: 'relative', zIndex: 1,
  },
  formSub: {
    fontSize: '13px', color: 'rgba(255,255,255,0.38)',
    margin: 0, position: 'relative', zIndex: 1,
  },
  formSubAccent: { color: '#34d399' },

  body: { padding: '32px 40px' },

  twoCol: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' },
  field: { marginBottom: '16px' },
  label: {
    fontSize: '11px', fontWeight: '600', color: '#475569',
    letterSpacing: '0.4px', textTransform: 'uppercase',
    display: 'block', marginBottom: '6px',
  },
  inputWrap: {
    display: 'flex', alignItems: 'center', gap: '8px',
    background: '#f8fafc', border: '1px solid #e2e8f0',
    borderRadius: '9px', padding: '10px 12px',
  },
  input: {
    flex: 1, border: 'none', outline: 'none', background: 'transparent',
    fontSize: '13px', color: '#0f172a',
    fontFamily: "'Inter', sans-serif",
  },
  iconColor: { color: '#94a3b8', fontSize: '15px' },

  errorBar: {
    background: '#fff1f2', border: '1px solid #fecdd3',
    borderRadius: '8px', padding: '10px 14px',
    fontSize: '12px', color: '#f43f5e',
    display: 'flex', alignItems: 'center', gap: '8px',
    marginBottom: '16px',
  },

  perks: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px', marginBottom: '24px' },
  perkCard: {
    background: '#f0fdf8', border: '1px solid #bbf7e0',
    borderRadius: '10px', padding: '12px 14px', textAlign: 'center',
  },
  perkTitle: { fontSize: '11px', color: '#065f46', fontWeight: '600', margin: '6px 0 2px' },
  perkSub: { fontSize: '10px', color: '#6ee7b7', margin: 0 },

  btnSubmit: {
    width: '100%', background: '#0f172a', border: 'none',
    borderRadius: '10px', padding: '13px',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
    cursor: 'pointer', fontFamily: "'Inter', sans-serif",
  },
  btnText: { fontSize: '13px', fontWeight: '600', color: '#34d399', letterSpacing: '0.2px' },

  footer: { textAlign: 'center', fontSize: '11px', color: '#94a3b8', margin: '16px 0 0' },
};

const Register = () => {
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [error, setError]       = useState('');
  const { login }  = useAuth();
  const navigate   = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', { name, email, password });
      login(res.data.user, res.data.token);
      navigate('/dashboard');
    } catch {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <div style={S.page}>
      <div style={S.wrap}>

        {/* Top bar */}
        <div style={S.topBar}>
          <div>
            <span style={S.brandName}>FinanceIQ</span>
            <span style={S.brandSub}>Personal Dashboard</span>
          </div>
          <span style={S.signInHint}>
            Already have an account?{' '}
            <Link to="/login" style={S.signInLink}>Sign in</Link>
          </span>
        </div>

        {/* Card */}
        <div style={S.shell}>

          {/* Dark header */}
          <div style={S.header}>
            <div style={S.headerGlow} />
            <div style={S.eyebrow}>Get started</div>
            <div style={S.formTitle}>Create your account</div>
            <div style={S.formSub}>
              Join FinanceIQ and take control of your{' '}
              <span style={S.formSubAccent}>finances</span> today.
            </div>
          </div>

          {/* Form body */}
          <div style={S.body}>

            {error && (
              <div style={S.errorBar}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              {/* Name + Email side by side */}
              <div style={S.twoCol}>
                <div>
                  <label style={S.label}>Full name</label>
                  <div style={S.inputWrap}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                    </svg>
                    <input
                      type="text" placeholder="Fatima Hussain"
                      value={name} onChange={e => setName(e.target.value)}
                      required style={S.input}
                    />
                  </div>
                </div>
                <div>
                  <label style={S.label}>Email address</label>
                  <div style={S.inputWrap}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                    <input
                      type="email" placeholder="Fatima@gmail.com"
                      value={email} onChange={e => setEmail(e.target.value)}
                      required style={S.input}
                    />
                  </div>
                </div>
              </div>

              {/* Password */}
              <div style={S.field}>
                <label style={S.label}>Password</label>
                <div style={S.inputWrap}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                  <input
                    type={showPw ? 'text' : 'password'} placeholder="••••••••"
                    value={password} onChange={e => setPassword(e.target.value)}
                    required style={S.input}
                  />
                  <svg
                    onClick={() => setShowPw(p => !p)}
                    width="15" height="15" viewBox="0 0 24 24" fill="none"
                    stroke={showPw ? '#34d399' : '#cbd5e1'} strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round"
                    style={{ cursor: 'pointer', flexShrink: 0 }}
                  >
                    {showPw
                      ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>
                      : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
                    }
                  </svg>
                </div>
              </div>

              {/* Perk badges */}
              <div style={S.perks}>
                {[
                  { icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>, title: 'Secure', sub: 'Bank-level encryption' },
                  { icon: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>, title: 'Instant', sub: 'Ready in 60 seconds' },
                  { icon: <><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></>, title: 'Free', sub: 'No credit card needed' },
                ].map(({ icon, title, sub }) => (
                  <div key={title} style={S.perkCard}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
                    <p style={S.perkTitle}>{title}</p>
                    <p style={S.perkSub}>{sub}</p>
                  </div>
                ))}
              </div>

              <button type="submit" style={S.btnSubmit}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/>
                </svg>
                <span style={S.btnText}>Create account</span>
              </button>

            </form>

            <p style={S.footer}>© 2025 FinanceIQ. All rights reserved by Fatima Hussain.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;