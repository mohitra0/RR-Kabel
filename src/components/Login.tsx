import { useState } from 'react';
import { useTheme } from '@/hooks/useTheme';

interface LoginProps {
  onSuccess: () => void;
}

export function Login({ onSuccess }: LoginProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTimeout(() => {
      if (password === 'MohitKumar') {
        sessionStorage.setItem('rr-auth', 'true');
        onSuccess();
      } else {
        setError('Incorrect password. Please try again.');
        setPassword('');
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg-primary)',
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      position: 'relative',
      overflow: 'hidden',
      padding: '24px 16px',
      boxSizing: 'border-box',
      transition: 'background 300ms ease',
    }}>
      {/* Decorative gradient orbs */}
      <div style={{
        position: 'absolute', width: 500, height: 500, borderRadius: '50%',
        background: isDark ? 'rgba(232,93,4,0.05)' : 'rgba(232,93,4,0.06)',
        top: -150, right: -150, pointerEvents: 'none', filter: 'blur(40px)',
      }} />
      <div style={{
        position: 'absolute', width: 400, height: 400, borderRadius: '50%',
        background: isDark ? 'rgba(0,168,181,0.04)' : 'rgba(0,168,181,0.05)',
        bottom: -100, left: -100, pointerEvents: 'none', filter: 'blur(40px)',
      }} />

      <div style={{
        background: 'var(--bg-card)',
        backdropFilter: 'blur(20px)',
        border: `1px solid var(--border-color)`,
        borderRadius: 24,
        padding: '40px 32px',
        width: '100%',
        maxWidth: 420,
        boxShadow: isDark
          ? '0 32px 64px rgba(0,0,0,0.5)'
          : '0 24px 56px rgba(0,0,0,0.12)',
        textAlign: 'center',
        boxSizing: 'border-box',
        position: 'relative',
      }}>
        {/* Logo */}
        <div style={{
          width: 72, height: 72,
          background: 'linear-gradient(135deg, #FFD100, #FF9900)',
          borderRadius: 20,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px',
          boxShadow: '0 8px 24px rgba(255,209,0,0.3)',
          fontSize: 28, fontWeight: 900,
          color: '#1a1a2e',
          letterSpacing: -1,
        }}>
          RR
        </div>

        <h1 style={{ color: 'var(--text-primary)', fontSize: 24, fontWeight: 700, margin: '0 0 6px', letterSpacing: -0.5 }}>
          RR Kabel
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, margin: '0 0 32px' }}>
          AI Workflow Configurator — Secure Access
        </p>

        {/* Divider */}
        <div style={{ height: 1, background: 'var(--border-color)', marginBottom: 28 }} />

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <label style={{ display: 'block', color: 'var(--text-secondary)', fontSize: 12, fontWeight: 700, marginBottom: 8, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Password
          </label>

          <div style={{ position: 'relative', marginBottom: 16 }}>
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={e => { setPassword(e.target.value); setError(''); }}
              placeholder="Enter your password"
              autoFocus
              required
              style={{
                width: '100%',
                padding: '13px 48px 13px 16px',
                background: 'var(--bg-input)',
                border: error
                  ? '1.5px solid var(--danger)'
                  : '1.5px solid var(--border-color)',
                borderRadius: 12,
                color: 'var(--text-primary)',
                fontSize: 15,
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s ease',
                fontFamily: 'inherit',
              }}
              onFocus={e => { if (!error) e.target.style.borderColor = '#E85D04'; }}
              onBlur={e => { if (!error) e.target.style.borderColor = 'var(--border-color)'; }}
            />
            <button
              type="button"
              onClick={() => setShowPass(v => !v)}
              style={{
                position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--text-muted)', fontSize: 18, padding: 0, lineHeight: 1,
              }}
              title={showPass ? 'Hide' : 'Show'}
            >
              {showPass ? '🙈' : '👁️'}
            </button>
          </div>

          {error && (
            <p style={{
              color: 'var(--danger)', fontSize: 13, margin: '0 0 16px',
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              ⚠️ {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !password}
            style={{
              width: '100%',
              padding: '14px',
              background: loading || !password
                ? 'var(--bg-hover)'
                : 'linear-gradient(135deg, #E85D04, #F48C06)',
              border: 'none',
              borderRadius: 12,
              color: loading || !password ? 'var(--text-muted)' : '#FFF',
              fontSize: 15,
              fontWeight: 700,
              cursor: loading || !password ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              fontFamily: 'inherit',
              letterSpacing: 0.3,
              boxShadow: loading || !password ? 'none' : '0 4px 16px rgba(232,93,4,0.3)',
            }}
          >
            {loading ? '⏳ Verifying...' : '🔓 Enter Portal'}
          </button>
        </form>

        <p style={{ color: 'var(--text-muted)', fontSize: 12, marginTop: 28, opacity: 0.6 }}>
          Protected access · RR Kabel AI Platform
        </p>
      </div>
    </div>
  );
}
