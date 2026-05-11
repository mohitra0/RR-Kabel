import { useState } from 'react';
import { Download, RotateCcw, CheckCircle, Users, FileText, Briefcase, BarChart3, Receipt, TrendingUp, Sparkles, ArrowLeft, FileDown, Clock, DollarSign, SkipForward } from 'lucide-react';
import type { UseCaseSession } from '@/types';
import { exportRequirementsPDF } from '@/utils/pdfExport';
import { useTheme } from '@/hooks/useTheme';

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string; style?: React.CSSProperties }>> = {
  Users, FileText, Briefcase, BarChart3, Receipt, TrendingUp, Sparkles,
};

const categoryColors: Record<string, string> = {
  uc1: '#3B82F6', uc2: '#F59E0B', uc3: '#22C55E', uc4: '#EF4444',
  uc5: '#8B5CF6', uc6: '#EC4899', uc7: '#06B6D4',
};

interface FinalReportProps {
  sessions: UseCaseSession[];
  onReset: () => void;
  onBack: () => void;
}

export function FinalReport({ sessions, onReset, onBack }: FinalReportProps) {
  const [isExporting, setIsExporting] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const totalCost = sessions.reduce((sum, s) => sum + s.calculatedCost, 0);
  const maxTimeline = Math.max(...sessions.map(s => s.calculatedTimeline));

  const handleExportPDF = async () => {
    setIsExporting(true);
    try { await exportRequirementsPDF(sessions); } catch (e) { console.error(e); }
    setTimeout(() => setIsExporting(false), 1500);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: isDark ? '#0A0A0A' : '#F0F2F5', transition: 'background 300ms ease' }}>
      {/* Header */}
      <div style={{ padding: '14px 28px', borderBottom: `1px solid ${isDark ? '#2A2A2A' : '#E0E0E0'}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', background: isDark ? '#1A1A1A' : '#FFF', border: `1px solid ${isDark ? '#333' : '#DDD'}`, borderRadius: 8, color: 'var(--text-secondary)', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
          <ArrowLeft size={16} /> Back
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 18, fontWeight: 900, color: '#E85D04' }}>RR</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: isDark ? '#FFF' : '#1A1A1A' }}>KABEL</span>
          </div>
          <div style={{ width: 1, height: 18, background: isDark ? '#333' : '#DDD' }} />
          <FileDown size={16} color="#00A8B5" />
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>Requirements Report</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <CheckCircle size={16} color="#22C55E" />
          <span style={{ fontSize: 13, color: '#22C55E', fontWeight: 600 }}>{sessions.length} Use Cases</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '28px' }} className="ey-scrollbar">
        <div style={{ maxWidth: 900, margin: '0 auto' }}>

          {/* Title */}
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: 28, fontWeight: 900, color: '#E85D04' }}>RR</span>
              <span style={{ fontSize: 22, fontWeight: 700, color: isDark ? '#FFF' : '#1A1A1A', letterSpacing: '2px' }}>KABEL</span>
            </div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>AI Requirements Gathering Report</h1>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Microsoft AI Stack | {new Date().toLocaleDateString()}</p>
            <div style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', background: isDark ? 'rgba(232,93,4,0.1)' : 'rgba(232,93,4,0.06)', borderRadius: 16 }}>
              <span style={{ fontSize: 10, color: '#E85D04', fontWeight: 700 }}>Built by Mohit Kumar</span>
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
            {[
              { label: 'Use Cases', value: sessions.length, color: '#E85D04', icon: <CheckCircle size={18} /> },
              { label: 'Questions', value: sessions.reduce((sum, s) => sum + s.answers.length, 0), color: '#00A8B5', icon: <FileText size={18} /> },
              { label: 'Total Monthly', value: `$${totalCost}`, color: '#22C55E', icon: <DollarSign size={18} /> },
              { label: 'Longest Timeline', value: `${maxTimeline}d`, color: '#F48C06', icon: <Clock size={18} /> },
            ].map((stat, i) => (
              <div key={i} style={{ background: isDark ? '#1A1A1A' : '#FFF', border: `1px solid ${isDark ? '#2A2A2A' : '#E0E0E0'}`, borderRadius: 12, padding: '16px', textAlign: 'center' }}>
                <div style={{ color: stat.color, marginBottom: 6 }}>{stat.icon}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: stat.color, marginBottom: 2 }}>{stat.value}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Use Cases */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {sessions.map((session) => {
              const color = categoryColors[session.useCaseId] || '#E85D04';
              const IconComp = iconMap[session.useCaseId === 'uc1' ? 'Users' : session.useCaseId === 'uc2' ? 'FileText' : session.useCaseId === 'uc3' ? 'Briefcase' : session.useCaseId === 'uc4' ? 'BarChart3' : session.useCaseId === 'uc5' ? 'Receipt' : session.useCaseId === 'uc6' ? 'TrendingUp' : 'Sparkles'] || Sparkles;
              const skippedCount = session.answers.filter(a => a.skipped).length;

              return (
                <div key={session.useCaseId} style={{ background: isDark ? '#1A1A1A' : '#FFF', border: `1px solid ${isDark ? '#2A2A2A' : '#E0E0E0'}`, borderRadius: 12, overflow: 'hidden' }}>
                  {/* UC Header */}
                  <div style={{ padding: '16px 20px', borderBottom: `1px solid ${isDark ? '#2A2A2A' : '#E0E0E0'}`, display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: `${color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <IconComp size={18} color={color} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Use Case {session.useCaseId.replace('uc', '')}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{session.useCaseName}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: 'var(--text-muted)' }}>
                      {skippedCount > 0 && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: 3, padding: '2px 8px', background: isDark ? '#333' : '#F0F0F0', borderRadius: 10 }}>
                          <SkipForward size={10} /> {skippedCount} skipped
                        </span>
                      )}
                      <span>{session.answers.length - skippedCount} answered</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Timeline</div>
                        <div style={{ fontSize: 14, fontWeight: 700, color }}>{session.calculatedTimeline}d</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Cost/mo</div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: '#E85D04' }}>${session.calculatedCost}</div>
                      </div>
                    </div>
                  </div>

                  {/* Answers */}
                  <div style={{ padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {session.answers.map((a, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, opacity: a.skipped ? 0.5 : 1 }}>
                        <div style={{ minWidth: 22, height: 22, borderRadius: '50%', background: a.skipped ? (isDark ? '#333' : '#E0E0E0') : `${color}10`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: a.skipped ? 'var(--text-muted)' : color, flexShrink: 0, marginTop: 1 }}>{idx + 1}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 1 }}>{a.question}</div>
                          {a.skipped ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                              <SkipForward size={12} color="var(--text-muted)" />
                              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', fontStyle: 'italic' }}>Skipped</span>
                            </div>
                          ) : (
                            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{a.answer.split('||').join(', ')}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Grand Total */}
          {sessions.length > 1 && (
            <div style={{ marginTop: 20, padding: '20px 24px', background: isDark ? 'rgba(232,93,4,0.05)' : 'rgba(232,93,4,0.04)', border: `1px solid ${isDark ? 'rgba(232,93,4,0.12)' : 'rgba(232,93,4,0.08)'}`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 4 }}>Combined Estimate</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>{sessions.length} use cases</div>
              </div>
              <div style={{ display: 'flex', gap: 24 }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Total Monthly Cost</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: '#E85D04' }}>${totalCost}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Longest Timeline</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: '#F48C06' }}>{maxTimeline} days</div>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 28, marginBottom: 16 }}>
            <button onClick={onReset} style={{ padding: '14px 24px', background: 'transparent', border: `1px solid ${isDark ? '#333' : '#DDD'}`, borderRadius: 10, color: 'var(--text-secondary)', cursor: 'pointer', fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
              <RotateCcw size={16} /> New Session
            </button>
            <button onClick={handleExportPDF} disabled={isExporting} style={{ padding: '14px 32px', background: 'linear-gradient(135deg, #E85D04, #F48C06)', color: '#FFF', border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Download size={16} /> {isExporting ? 'Generating...' : 'Download PDF'}
            </button>
          </div>

          {/* Footer */}
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Designed & Developed by </span>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#E85D04' }}>Mohit Kumar</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}> for RR Kabel | Microsoft AI Stack</span>
          </div>

        </div>
      </div>
    </div>
  );
}
