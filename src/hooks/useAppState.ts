import { useState, useCallback } from 'react';
import type { UseCaseSession, Answer } from '@/types';
import type { CalculatedEstimate } from '@/utils/calculator';

export type AppScreen = 'dashboard' | 'journey' | 'final';

export function useAppState() {
  const [screen, setScreen] = useState<AppScreen>('dashboard');
  const [sessions, setSessions] = useState<UseCaseSession[]>([]);
  const [currentUseCaseId, setCurrentUseCaseId] = useState<string | null>(null);

  const startJourney = useCallback((useCaseId: string) => {
    setCurrentUseCaseId(useCaseId);
    setScreen('journey');
  }, []);

  const completeUseCase = useCallback((useCaseId: string, useCaseName: string, answers: Answer[], estimate: CalculatedEstimate) => {
    setSessions(prev => {
      const filtered = prev.filter(s => s.useCaseId !== useCaseId);
      return [...filtered, {
        useCaseId,
        useCaseName,
        answers,
        calculatedTimeline: estimate.timelineDays,
        calculatedCost: estimate.costPerMonth,
        completedAt: new Date().toISOString(),
      }];
    });
    setScreen('dashboard');
  }, []);

  const goToDashboard = useCallback(() => {
    setScreen('dashboard');
    setCurrentUseCaseId(null);
  }, []);

  const goToFinal = useCallback(() => {
    setScreen('final');
  }, []);

  const resetAll = useCallback(() => {
    setSessions([]);
    setCurrentUseCaseId(null);
    setScreen('dashboard');
  }, []);

  return {
    screen,
    sessions,
    currentUseCaseId,
    startJourney,
    completeUseCase,
    goToDashboard,
    goToFinal,
    resetAll,
  };
}
