import { useState, useMemo, useCallback } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle, Lightbulb, Save, SkipForward, Users, FileText, Briefcase, BarChart3, Receipt, TrendingUp, Sparkles } from 'lucide-react';
import { USE_CASES } from '@/data/useCases';
import type { Answer } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import { calculateEstimate } from '@/utils/calculator';
import type { CalculatedEstimate } from '@/utils/calculator';

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string; style?: React.CSSProperties }>> = {
  Users, FileText, Briefcase, BarChart3, Receipt, TrendingUp, Sparkles,
};

interface QuestionnaireProps {
  useCaseId: string;
  existingAnswers?: Answer[];
  onComplete: (useCaseId: string, useCaseName: string, answers: Answer[], estimate: CalculatedEstimate) => void;
  onBack: () => void;
}

export function Questionnaire({ useCaseId, existingAnswers, onComplete, onBack }: QuestionnaireProps) {
  const useCase = USE_CASES.find(uc => uc.id === useCaseId)!;
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    existingAnswers?.forEach(a => {
      initial[a.questionId] = a.answer;
    });
    return initial;
  });
  const [skippedMap, setSkippedMap] = useState<Record<string, boolean>>(() => {
    const skipped: Record<string, boolean> = {};
    existingAnswers?.forEach(a => { if (a.skipped) skipped[a.questionId] = true; });
    return skipped;
  });
  const [direction, setDirection] = useState<'next' | 'back'>('next');
  const [showSummary, setShowSummary] = useState(false);

  const visibleQuestions = useMemo(() => {
    return useCase.questions.filter(q => {
      if (!q.dependsOn) return true;
      return answers[q.dependsOn.questionId] === q.dependsOn.answer;
    });
  }, [useCase.questions, answers]);

  const currentQuestion = visibleQuestions[currentIndex];
  const totalVisible = visibleQuestions.length;
  const isLastQuestion = currentIndex === totalVisible - 1;
  const hasAnswer = currentQuestion
    ? ((answers[currentQuestion.id] || '').trim() !== '' || !!skippedMap[currentQuestion.id])
    : false;

  const answerList: Answer[] = useMemo(() => {
    return useCase.questions
      .filter(q => answers[q.id] !== undefined && answers[q.id].trim() !== '')
      .map(q => ({ questionId: q.id, question: q.question, answer: answers[q.id], skipped: !!skippedMap[q.id] }));
  }, [answers, skippedMap, useCase.questions]);

  const calcAnswers = useMemo(() => answerList.filter(a => !a.skipped), [answerList]);
  const estimate = useMemo(() => calculateEstimate(useCase, calcAnswers), [useCase, calcAnswers]);

  const setAnswer = useCallback((questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    setSkippedMap(prev => ({ ...prev, [questionId]: false }));
  }, []);

  const handleToggleMulti = useCallback((questionId: string, option: string) => {
    setAnswers(prev => {
      const values = prev[questionId] ? prev[questionId].split('||') : [];
      const exists = values.includes(option);
      const updated = exists ? values.filter(v => v !== option) : [...values, option];
      return { ...prev, [questionId]: updated.join('||') };
    });
    setSkippedMap(prev => ({ ...prev, [questionId]: false }));
  }, []);

  const handleSkip = () => {
    if (!currentQuestion) return;
    setSkippedMap(prev => ({ ...prev, [currentQuestion.id]: true }));
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: '' }));
    if (isLastQuestion) { setShowSummary(true); }
    else { setDirection('next'); setCurrentIndex(prev => prev + 1); }
  };

  const handleNext = () => {
    if (isLastQuestion) { setShowSummary(true); }
    else { setDirection('next'); setCurrentIndex(prev => prev + 1); }
  };

  const handleBack = () => {
    if (showSummary) { setShowSummary(false); return; }
    if (currentIndex > 0) { setDirection('back'); setCurrentIndex(prev => prev - 1); }
    else { onBack(); }
  };

  const handleSave = () => { onComplete(useCaseId, useCase.fullName, answerList, estimate); };

  const progressPercent = totalVisible > 0 ? ((currentIndex + (hasAnswer ? 1 : 0)) / totalVisible) * 100 : 0;
  const IconComponent = iconMap[useCase.icon] || Sparkles;

  // ===== SUMMARY =====
  if (showSummary) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: isDark ? '#0A0A0A' : '#F0F2F5', transition: 'background 300ms ease' }}>
        {/* Header */}
        <div style={{ padding: '12px 16px', borderBottom: `1px solid ${isDark ? '#2A2A2A' : '#E0E0E0'}`, display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0, flexWrap: 'wrap' }}>
          <button onClick={handleBack} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', background: isDark ? '#1A1A1A' : '#FFF', border: `1px solid ${isDark ? '#333' : '#DDD'}`, borderRadius: 8, color: 'var(--text-secondary)', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
            <ArrowLeft size={16} /> Back
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, justifyContent: 'center' }}>
            <IconComponent size={18} color={useCase.color} />
            <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{useCase.shortName}</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>— Review</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <CheckCircle size={16} color="#22C55E" />
            <span style={{ fontSize: 13, color: '#22C55E', fontWeight: 600 }}>Complete</span>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 16px' }} className="ey-scrollbar">
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            {/* Estimate */}
            <div style={{ background: isDark ? '#1A1A1A' : '#FFF', border: `1px solid ${isDark ? '#2A2A2A' : '#E0E0E0'}`, borderRadius: 14, padding: '20px', marginBottom: 24 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>RR Kabel — EY Estimate</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 20 }}>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Estimated Timeline</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: useCase.color }}>{estimate.timelineDays} <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)' }}>days</span></div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Base: {estimate.breakdown.baseTimeline}d x {estimate.breakdown.timelineMultiplier}x</div>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Est. Monthly Cost</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: '#E85D04' }}>${estimate.costPerMonth} <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)' }}>/mo</span></div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Base: ${estimate.breakdown.baseCost} x {estimate.breakdown.costMultiplier}x</div>
                </div>
              </div>
              {estimate.breakdown.factors.length > 0 && (
                <div style={{ marginTop: 16, paddingTop: 16, borderTop: `1px solid ${isDark ? '#2A2A2A' : '#E0E0E0'}` }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>Key cost drivers:</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {estimate.breakdown.factors.map((f, i) => (
                      <span key={i} style={{ padding: '4px 10px', background: `${useCase.color}12`, color: useCase.color, borderRadius: 6, fontSize: 11, fontWeight: 600 }}>{f}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Answers */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {answerList.map((a, idx) => (
                <div key={idx} style={{ background: isDark ? '#1A1A1A' : '#FFF', border: `1px solid ${a.skipped ? (isDark ? '#333' : '#E0E0E0') : (isDark ? '#2A2A2A' : '#E0E0E0')}`, borderRadius: 12, padding: '14px 16px', opacity: a.skipped ? 0.6 : 1 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ minWidth: 26, height: 26, borderRadius: '50%', background: a.skipped ? (isDark ? '#333' : '#E0E0E0') : `${useCase.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: a.skipped ? 'var(--text-muted)' : useCase.color, flexShrink: 0 }}>{idx + 1}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>{a.question}</div>
                      {a.skipped ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <SkipForward size={14} color="var(--text-muted)" />
                          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', fontStyle: 'italic' }}>Skipped — not applicable</span>
                        </div>
                      ) : (
                        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', wordBreak: 'break-word' }}>{a.answer.split('||').join(', ')}</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: 12, marginTop: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={handleBack} style={{ padding: '14px 24px', background: 'transparent', border: `1px solid ${isDark ? '#333' : '#DDD'}`, borderRadius: 10, color: 'var(--text-secondary)', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>Edit Answers</button>
              <button onClick={handleSave} style={{ padding: '14px 32px', background: 'linear-gradient(135deg, #E85D04, #F48C06)', color: '#FFF', border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, transition: 'opacity 200ms ease' }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
              >
                <Save size={16} /> Save Use Case
              </button>
            </div>

            <div style={{ textAlign: 'center', marginTop: 20, paddingBottom: 8 }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Built by </span>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#E85D04' }}>Mohit Kumar</span>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}> for RR Kabel</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===== QUESTION WIZARD =====
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: isDark ? '#0A0A0A' : '#F0F2F5', transition: 'background 300ms ease' }}>
      {/* Progress Bar */}
      <div style={{ padding: '12px 16px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10, gap: 8 }}>
          <button onClick={handleBack} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px', background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: 13, fontWeight: 600, flexShrink: 0 }}>
            <ArrowLeft size={16} /> {currentIndex === 0 ? 'Back' : 'Prev'}
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, overflow: 'hidden' }}>
            <IconComponent size={15} color={useCase.color} />
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{useCase.shortName}</span>
          </div>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', flexShrink: 0 }}>{Math.min(currentIndex + 1, totalVisible)}/{totalVisible}</span>
        </div>
        <div style={{ height: 3, background: isDark ? '#1A1A1A' : '#E0E0E0', borderRadius: 2, overflow: 'hidden' }}>
          <div style={{ width: `${progressPercent}%`, height: '100%', background: 'linear-gradient(90deg, #E85D04, #F48C06)', borderRadius: 2, transition: 'width 400ms ease' }} />
        </div>
      </div>

      {/* Scrollable Question Area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 24px' }} className="ey-scrollbar">
        {currentQuestion && (
          <div key={currentQuestion.id} style={{ maxWidth: 640, margin: '0 auto', animation: direction === 'next' ? 'fadeInUp 350ms ease forwards' : 'fadeIn 250ms ease forwards' }}>
            {/* Badge */}
            <div style={{ textAlign: 'center', marginBottom: 14, paddingTop: 16 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 14px', background: `${useCase.color}10`, borderRadius: 20, fontSize: 11, fontWeight: 700, color: useCase.color, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Question {currentIndex + 1} of {totalVisible}
              </span>
            </div>

            {/* Question Text */}
            <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', textAlign: 'center', marginBottom: 6, lineHeight: 1.35, padding: '0 4px' }}>{currentQuestion.question}</h2>
            {currentQuestion.subtitle && <p style={{ fontSize: 14, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 18, padding: '0 4px' }}>{currentQuestion.subtitle}</p>}

            {/* Tip */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 16px', background: isDark ? 'rgba(0,168,181,0.08)' : 'rgba(0,168,181,0.05)', border: `1px solid ${isDark ? 'rgba(0,168,181,0.15)' : 'rgba(0,168,181,0.1)'}`, borderRadius: 10, marginBottom: 20 }}>
              <Lightbulb size={16} color="#00A8B5" style={{ flexShrink: 0, marginTop: 2 }} />
              <span style={{ fontSize: 12, color: isDark ? '#5BC9D4' : '#007B82', lineHeight: 1.5 }}>{currentQuestion.tip}</span>
            </div>

            {/* Controls */}
            <div style={{ marginBottom: 20 }}>
              {currentQuestion.type === 'select' && currentQuestion.options && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {currentQuestion.options.map(opt => {
                    const isSelected = answers[currentQuestion.id] === opt;
                    return (
                      <button key={opt} onClick={() => setAnswer(currentQuestion.id, opt)} style={{
                        width: '100%', padding: '13px 16px',
                        background: isSelected ? `${useCase.color}10` : (isDark ? '#1A1A1A' : '#FFF'),
                        border: `2px solid ${isSelected ? useCase.color : (isDark ? '#2A2A2A' : '#E0E0E0')}`,
                        borderRadius: 10, color: isSelected ? useCase.color : 'var(--text-primary)',
                        cursor: 'pointer', fontSize: 14, fontWeight: isSelected ? 700 : 500,
                        textAlign: 'left', transition: 'all 200ms ease',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
                      }}>{opt}{isSelected && <Check size={16} />}</button>
                    );
                  })}
                </div>
              )}

              {currentQuestion.type === 'yesno' && (
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                  {['Yes', 'No'].map(opt => {
                    const isSelected = answers[currentQuestion.id] === opt;
                    return (
                      <button key={opt} onClick={() => setAnswer(currentQuestion.id, opt)} style={{
                        flex: 1, maxWidth: 160, padding: '16px 24px',
                        background: isSelected ? (opt === 'Yes' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)') : (isDark ? '#1A1A1A' : '#FFF'),
                        border: `2px solid ${isSelected ? (opt === 'Yes' ? '#22C55E' : '#EF4444') : (isDark ? '#2A2A2A' : '#E0E0E0')}`,
                        borderRadius: 12, color: isSelected ? (opt === 'Yes' ? '#22C55E' : '#EF4444') : 'var(--text-primary)',
                        cursor: 'pointer', fontSize: 16, fontWeight: 700, transition: 'all 200ms ease',
                      }}>{opt}</button>
                    );
                  })}
                </div>
              )}

              {currentQuestion.type === 'multiselect' && currentQuestion.options && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 8 }}>
                  {currentQuestion.options.map(opt => {
                    const selectedValues = answers[currentQuestion.id] ? answers[currentQuestion.id].split('||') : [];
                    const isSelected = selectedValues.includes(opt);
                    return (
                      <button key={opt} onClick={() => handleToggleMulti(currentQuestion.id, opt)} style={{
                        padding: '12px 14px', background: isSelected ? `${useCase.color}08` : (isDark ? '#1A1A1A' : '#FFF'),
                        border: `2px solid ${isSelected ? `${useCase.color}50` : (isDark ? '#2A2A2A' : '#E0E0E0')}`,
                        borderRadius: 10, color: isSelected ? useCase.color : 'var(--text-primary)',
                        cursor: 'pointer', fontSize: 13, fontWeight: isSelected ? 600 : 500,
                        textAlign: 'left', transition: 'all 200ms ease', display: 'flex', alignItems: 'center', gap: 10,
                      }}>
                        <div style={{ minWidth: 18, height: 18, borderRadius: 5, border: `2px solid ${isSelected ? useCase.color : (isDark ? '#555' : '#CCC')}`, background: isSelected ? useCase.color : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{isSelected && <Check size={12} color="#FFF" strokeWidth={3} />}</div>
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {currentQuestion.type === 'text' && (
                <textarea value={answers[currentQuestion.id] || ''} onChange={e => setAnswer(currentQuestion.id, e.target.value)}
                  placeholder={currentQuestion.placeholder || 'Type your answer...'} rows={4}
                  style={{ width: '100%', padding: '14px 16px', background: isDark ? '#1A1A1A' : '#FFF', border: `2px solid ${isDark ? '#2A2A2A' : '#E0E0E0'}`, borderRadius: 10, color: 'var(--text-primary)', fontSize: 14, outline: 'none', resize: 'vertical', fontFamily: 'inherit', transition: 'border-color 200ms ease', boxSizing: 'border-box' }}
                  onFocus={e => { e.currentTarget.style.borderColor = useCase.color; }}
                  onBlur={e => { e.currentTarget.style.borderColor = isDark ? '#2A2A2A' : '#E0E0E0'; }}
                />
              )}

              {currentQuestion.type === 'number' && (
                <input type="number" value={answers[currentQuestion.id] || ''} onChange={e => setAnswer(currentQuestion.id, e.target.value)}
                  placeholder={currentQuestion.placeholder || 'Enter a number...'}
                  style={{ width: '100%', padding: '14px 16px', background: isDark ? '#1A1A1A' : '#FFF', border: `2px solid ${isDark ? '#2A2A2A' : '#E0E0E0'}`, borderRadius: 10, color: 'var(--text-primary)', fontSize: 16, outline: 'none', transition: 'border-color 200ms ease', boxSizing: 'border-box' }}
                  onFocus={e => { e.currentTarget.style.borderColor = useCase.color; }} onBlur={e => { e.currentTarget.style.borderColor = isDark ? '#2A2A2A' : '#E0E0E0'; }}
                />
              )}
            </div>

            {/* Navigation Buttons — always visible, never clipped */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, flexWrap: 'wrap', paddingBottom: 8 }}>
              <button onClick={handleSkip} style={{
                padding: '13px 18px', background: 'transparent', color: 'var(--text-muted)',
                border: `1px solid ${isDark ? '#333' : '#DDD'}`, borderRadius: 10,
                cursor: 'pointer', fontSize: 14, fontWeight: 600,
                display: 'flex', alignItems: 'center', gap: 6, transition: 'all 200ms ease',
                whiteSpace: 'nowrap',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#E85D04'; e.currentTarget.style.color = '#E85D04'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = isDark ? '#333' : '#DDD'; e.currentTarget.style.color = 'var(--text-muted)'; }}
              >
                <SkipForward size={15} /> Skip
              </button>
              <button onClick={handleNext} disabled={!hasAnswer} style={{
                padding: '13px 28px',
                background: hasAnswer ? 'linear-gradient(135deg, #E85D04, #F48C06)' : (isDark ? '#2A2A2A' : '#E0E0E0'),
                color: hasAnswer ? '#FFF' : 'var(--text-muted)', border: 'none', borderRadius: 10,
                cursor: hasAnswer ? 'pointer' : 'not-allowed', fontSize: 14, fontWeight: 700,
                display: 'flex', alignItems: 'center', gap: 8, transition: 'opacity 200ms ease',
                whiteSpace: 'nowrap',
              }}
                onMouseEnter={e => { if (hasAnswer) e.currentTarget.style.opacity = '0.9'; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
              >
                {isLastQuestion ? 'Review Answers' : 'Next Question'} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
