import { Users, FileText, Briefcase, BarChart3, Receipt, TrendingUp, Sparkles, CheckCircle, ArrowRight, FileDown } from 'lucide-react';
import { USE_CASES } from '@/data/useCases';
import type { UseCaseSession } from '@/types';
import { useTheme } from '@/hooks/useTheme';

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string; style?: React.CSSProperties }>> = {
  Users, FileText, Briefcase, BarChart3, Receipt, TrendingUp, Sparkles,
};

interface DashboardProps {
  sessions: UseCaseSession[];
  onStartUseCase: (useCaseId: string) => void;
  onGoToFinal: () => void;
}

export function Dashboard({ sessions, onStartUseCase, onGoToFinal }: DashboardProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: isDark ? '#0A0A0A' : '#F0F2F5', transition: 'background 300ms ease' }}>
      {/* Hero */}
      <div style={{ padding: '32px 32px 24px', textAlign: 'center' }}>
        {/* RR Kabel Logo */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 12 }}>
          <span style={{ fontSize: 32, fontWeight: 900, color: '#E85D04', letterSpacing: '-1px' }}>RR</span>
          <span style={{ fontSize: 26, fontWeight: 700, color: isDark ? '#FFFFFF' : '#1A1A1A', letterSpacing: '2px' }}>KABEL</span>
          <div style={{ width: 1, height: 28, background: isDark ? '#2A2A2A' : '#E0E0E0', margin: '0 4px' }} />
          <Sparkles size={22} color="#00A8B5" />
        </div>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>AI Use Case Requirements</h1>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto', lineHeight: 1.5 }}>
          Select a use case to begin gathering requirements. Each question includes guidance on why we ask it.
        </p>

        {/* Progress + Report */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginTop: 16, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 180 }}>
            <div style={{ flex: 1, height: 5, background: isDark ? '#1A1A1A' : '#E0E0E0', borderRadius: 3, overflow: 'hidden' }}>
              <div style={{ width: `${(sessions.length / USE_CASES.length) * 100}%`, height: '100%', background: 'linear-gradient(90deg, #E85D04, #F48C06)', borderRadius: 3, transition: 'width 500ms ease' }} />
            </div>
            <span style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600 }}>{sessions.length}/{USE_CASES.length}</span>
          </div>
          {sessions.length > 0 && (
            <button onClick={onGoToFinal} style={{ padding: '8px 18px', background: 'linear-gradient(135deg, #E85D04, #F48C06)', color: '#FFF', border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, transition: 'all 200ms ease' }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <FileDown size={14} /> View Report ({sessions.length})
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 32px 32px' }} className="ey-scrollbar">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14, maxWidth: 1100, margin: '0 auto' }}>
          {USE_CASES.map((uc, index) => {
            const IconComponent = iconMap[uc.icon] || Sparkles;
            const session = sessions.find(s => s.useCaseId === uc.id);
            const isCompleted = !!session;

            return (
              <button
                key={uc.id}
                onClick={() => onStartUseCase(uc.id)}
                className={`anim-fade-in-up stagger-${index + 1}`}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
                  padding: 22,
                  background: isDark ? (isCompleted ? `${uc.color}08` : '#1A1A1A') : (isCompleted ? `${uc.color}06` : '#FFFFFF'),
                  border: `1px solid ${isCompleted ? `${uc.color}35` : (isDark ? '#2A2A2A' : '#E0E0E0')}`,
                  borderLeft: `4px solid ${isCompleted ? uc.color : (isDark ? '#2A2A2A' : '#E0E0E0')}`,
                  borderRadius: 12, cursor: 'pointer', transition: 'all 200ms ease',
                  textAlign: 'left', position: 'relative', overflow: 'hidden',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = isCompleted ? `${uc.color}70` : (isDark ? '#3A3A3A' : '#D0D0D0');
                  e.currentTarget.style.background = isDark ? `${uc.color}10` : `${uc.color}06`;
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = isDark ? `0 8px 24px rgba(0,0,0,0.3)` : `0 8px 24px ${uc.color}12`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = isCompleted ? `${uc.color}35` : (isDark ? '#2A2A2A' : '#E0E0E0');
                  e.currentTarget.style.background = isDark ? (isCompleted ? `${uc.color}08` : '#1A1A1A') : (isCompleted ? `${uc.color}06` : '#FFFFFF');
                  e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {isCompleted && (
                  <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', alignItems: 'center', gap: 4, padding: '3px 8px', background: `${uc.color}15`, borderRadius: 16 }}>
                    <CheckCircle size={11} color={uc.color} />
                    <span style={{ fontSize: 9, fontWeight: 700, color: uc.color }}>Done</span>
                  </div>
                )}
                <div style={{ width: 42, height: 42, borderRadius: 10, background: `${uc.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                  <IconComponent size={18} color={uc.color} />
                </div>
                <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>Use Case {index + 1}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>{uc.shortName}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 12 }}>{uc.description}</div>
                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 5, color: isCompleted ? uc.color : 'var(--text-muted)', fontSize: 11, fontWeight: 600 }}>
                  {isCompleted ? 'Continue Editing' : 'Start'} <ArrowRight size={12} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer Credit */}
        <div style={{ textAlign: 'center', marginTop: 24, padding: '12px' }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Designed & Developed by </span>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#E85D04' }}>Mohit Kumar</span>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}> | Powered by Microsoft AI</span>
        </div>
      </div>
    </div>
  );
}
