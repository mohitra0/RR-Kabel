import { useState } from 'react';

interface LoginProps {
  onSuccess: () => void;
}

export function Login({ onSuccess }: LoginProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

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
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)',
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background decorative circles */}
      <div style={{
        position: 'absolute', width: 400, height: 400, borderRadius: '50%',
        background: 'rgba(255,209,0,0.04)', top: -100, right: -100, pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', width: 300, height: 300, borderRadius: '50%',
        background: 'rgba(255,209,0,0.03)', bottom: -80, left: -80, pointerEvents: 'none'
      }} />

      <div style={{
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 24,
        padding: '48px 40px',
        width: '100%',
        maxWidth: 420,
        boxShadow: '0 32px 64px rgba(0,0,0,0.4)',
        textAlign: 'center',
      }}>
        {/* Logo / Brand */}
        <div style={{
          width: 72, height: 72,
          background: 'linear-gradient(135deg, #FFD100, #FF9900)',
          borderRadius: 20,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 24px',
          boxShadow: '0 8px 24px rgba(255,209,0,0.3)',
          fontSize: 28, fontWeight: 900, color: '#1a1a2e',
          letterSpacing: -1,
        }}>
          RR
        </div>

        <h1 style={{ color: '#fff', fontSize: 26, fontWeight: 700, margin: '0 0 6px', letterSpacing: -0.5 }}>
          RR Kabel
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, margin: '0 0 36px' }}>
          AI Workflow Configurator — Secure Access
        </p>

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: 600, marginBottom: 8, letterSpacing: 0.3 }}>
            PASSWORD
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
                padding: '14px 48px 14px 16px',
                background: 'rgba(255,255,255,0.08)',
                border: error ? '1.5px solid #ff6b6b' : '1.5px solid rgba(255,255,255,0.15)',
                borderRadius: 12,
                color: '#fff',
                fontSize: 15,
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'border 0.2s ease',
                fontFamily: 'inherit',
              }}
              onFocus={e => { if (!error) e.target.style.borderColor = '#FFD100'; }}
              onBlur={e => { if (!error) e.target.style.borderColor = 'rgba(255,255,255,0.15)'; }}
            />
            <button
              type="button"
              onClick={() => setShowPass(v => !v)}
              style={{
                position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'rgba(255,255,255,0.4)', fontSize: 18, padding: 0, lineHeight: 1,
              }}
              title={showPass ? 'Hide' : 'Show'}
            >
              {showPass ? '🙈' : '👁️'}
            </button>
          </div>

          {error && (
            <p style={{
              color: '#ff6b6b', fontSize: 13, margin: '0 0 16px',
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
              background: loading ? 'rgba(255,209,0,0.5)' : 'linear-gradient(135deg, #FFD100, #FF9900)',
              border: 'none',
              borderRadius: 12,
              color: '#1a1a2e',
              fontSize: 15,
              fontWeight: 700,
              cursor: loading || !password ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              fontFamily: 'inherit',
              letterSpacing: 0.3,
              boxShadow: '0 4px 16px rgba(255,209,0,0.25)',
            }}
          >
            {loading ? '⏳ Verifying...' : '🔓 Enter Portal'}
          </button>
        </form>

        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: 12, marginTop: 32 }}>
          Protected access · RR Kabel AI Platform
        </p>
      </div>
    </div>
  );
}
