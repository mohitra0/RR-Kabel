import { useState } from 'react';
import { useAppState } from '@/hooks/useAppState';
import { Header } from '@/sections/Header';
import { Dashboard } from '@/sections/Dashboard';
import { Questionnaire } from '@/sections/Questionnaire';
import { FinalReport } from '@/sections/FinalReport';
import { Login } from '@/components/Login';

export default function App() {
  const [isAuthed, setIsAuthed] = useState(() => sessionStorage.getItem('rr-auth') === 'true');

  const {
    screen,
    sessions,
    currentUseCaseId,
    startJourney,
    completeUseCase,
    goToDashboard,
    goToFinal,
    resetAll,
  } = useAppState();

  if (!isAuthed) {
    return <Login onSuccess={() => setIsAuthed(true)} />;
  }

  const existingSession = currentUseCaseId
    ? sessions.find(s => s.useCaseId === currentUseCaseId)
    : undefined;

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)', overflow: 'hidden', transition: 'background 300ms ease' }}>
      <Header />

      {screen === 'dashboard' && (
        <Dashboard sessions={sessions} onStartUseCase={startJourney} onGoToFinal={goToFinal} />
      )}

      {screen === 'journey' && currentUseCaseId && (
        <Questionnaire
          useCaseId={currentUseCaseId}
          existingAnswers={existingSession?.answers}
          onComplete={completeUseCase}
          onBack={goToDashboard}
        />
      )}

      {screen === 'final' && (
        <FinalReport sessions={sessions} onReset={resetAll} onBack={goToDashboard} />
      )}
    </div>
  );
}
