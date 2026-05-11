import type { UseCaseDefinition, Answer } from '@/types';

export interface CalculatedEstimate {
  timelineDays: number;
  costPerMonth: number;
  breakdown: {
    baseTimeline: number;
    timelineMultiplier: number;
    baseCost: number;
    costMultiplier: number;
    factors: string[];
  };
}

export function calculateEstimate(useCase: UseCaseDefinition, answers: Answer[]): CalculatedEstimate {
  let costMultiplier = 1.0;
  let timelineMultiplier = 1.0;
  const factors: string[] = [];

  answers.forEach(answer => {
    const question = useCase.questions.find(q => q.id === answer.questionId);
    if (!question) return;

    if (question.type === 'multiselect') {
      // For multiselect, apply a cumulative factor based on number of selections
      const selections = answer.answer.split('||').filter(Boolean);
      if (selections.length > 0 && question.costFactor) {
        const factor = question.costFactor['default'] || 1.0;
        // More selections = higher multiplier, but with diminishing returns
        const selectionMultiplier = 1 + (selections.length - 1) * 0.15;
        costMultiplier *= (1 + (factor - 1) * Math.min(selectionMultiplier, 2));
        timelineMultiplier *= (1 + ((question.timelineFactor?.['default'] || 1.0) - 1) * Math.min(selectionMultiplier, 1.8));
        if (selections.length > 3) {
          factors.push(`${question.question.split(' ').slice(0, 4).join(' ')}... (${selections.length} selections)`);
        }
      }
    } else {
      // For single-select answers
      if (question.costFactor && question.costFactor[answer.answer]) {
        costMultiplier *= question.costFactor[answer.answer];
      }
      if (question.timelineFactor && question.timelineFactor[answer.answer]) {
        timelineMultiplier *= question.timelineFactor[answer.answer];
      }
      // Track significant factors (>10% impact)
      if (question.costFactor && question.costFactor[answer.answer] > 1.1) {
        factors.push(`${question.question.split(' ').slice(0, 5).join(' ')}... (${answer.answer})`);
      }
    }
  });

  // Round to reasonable numbers
  const timelineDays = Math.round(useCase.baseTimelineDays * timelineMultiplier);
  const costPerMonth = Math.round(useCase.baseCostPerMonth * costMultiplier);

  return {
    timelineDays,
    costPerMonth,
    breakdown: {
      baseTimeline: useCase.baseTimelineDays,
      timelineMultiplier: Math.round(timelineMultiplier * 100) / 100,
      baseCost: useCase.baseCostPerMonth,
      costMultiplier: Math.round(costMultiplier * 100) / 100,
      factors,
    },
  };
}
