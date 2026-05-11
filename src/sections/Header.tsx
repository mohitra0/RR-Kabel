import { Bot, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <header
      style={{
        height: 56,
        background: isDark ? '#0A0A0A' : '#FFFFFF',
        borderBottom: `1px solid ${isDark ? '#2A2A2A' : '#E0E0E0'}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        flexShrink: 0,
        transition: 'background 300ms ease, border-color 300ms ease',
      }}
    >
      {/* Left: Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* RR Kabel Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <span style={{ fontSize: 22, fontWeight: 900, color: '#E85D04', letterSpacing: '-1px' }}>RR</span>
          <span style={{ fontSize: 18, fontWeight: 700, color: isDark ? '#FFFFFF' : '#1A1A1A', letterSpacing: '1px', transition: 'color 300ms ease' }}>KABEL</span>
        </div>
        <div style={{ width: 1, height: 24, background: isDark ? '#2A2A2A' : '#E0E0E0', transition: 'background 300ms ease' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Bot size={16} color="#00A8B5" />
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', transition: 'color 300ms ease' }}>
            AI Requirements
          </span>
        </div>
      </div>

      {/* Center: Built by */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '4px 12px',
          background: isDark ? 'rgba(232,93,4,0.1)' : 'rgba(232,93,4,0.06)',
          border: `1px solid ${isDark ? 'rgba(232,93,4,0.2)' : 'rgba(232,93,4,0.12)'}`,
          borderRadius: 20,
        }}
      >
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#E85D04' }} />
        <span style={{ fontSize: 11, fontWeight: 600, color: '#E85D04', letterSpacing: '0.02em' }}>
          Built by Mohit Kumar
        </span>
      </div>

      {/* Right: Theme Toggle */}
      <button
        onClick={toggleTheme}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          width: 34, height: 34, borderRadius: 8,
          border: `1px solid ${isDark ? '#2A2A2A' : '#E0E0E0'}`,
          background: isDark ? '#1A1A1A' : '#F5F5F7',
          color: isDark ? '#00A8B5' : '#555',
          cursor: 'pointer', transition: 'all 300ms ease',
        }}
        title={isDark ? 'Switch to Light' : 'Switch to Dark'}
      >
        {isDark ? <Sun size={15} /> : <Moon size={15} />}
      </button>
    </header>
  );
}
