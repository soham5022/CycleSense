import type { PeriodEntry, PredictionResult, ConfidenceLevel } from '../types';
import { calculateCycleStatistics, addDays, getDaysDifference } from './cycleAnalytics';

/**
 * Uncertainty-Aware Prediction Engine
 * Replaces fixed 28-day assumptions with Bayesian-style robust interval estimation.
 */
export function calculateNextPeriodPrediction(
  periods: PeriodEntry[],
  todayStr?: string
): PredictionResult {
  const referenceToday = todayStr || new Date().toISOString().split('T')[0];
  const stats = calculateCycleStatistics(periods, referenceToday);
  const now = new Date(referenceToday);

  // If insufficient historical data (< 2 completed cycles)
  if (stats.totalCompletedCycles < 2 || !stats.lastPeriodStartDate) {
    return {
      estimatedStart: null,
      estimatedEnd: null,
      confidence: 'insufficient',
      confidenceScore: 15,
      explanation: 'Log a few more cycles to create a more meaningful pattern estimate.',
      generatedAt: now.toISOString(),
      medianLength: stats.medianLength || 0,
      weightedLength: stats.averageLength || 0,
      iqrLength: stats.iqr || 0,
      stdDev: stats.stdDev || 0,
      windowDaysCount: 0,
      factors: [
        {
          label: 'Historical Data Sample',
          value: `${stats.totalCompletedCycles} cycles logged`,
          impact: 'widening'
        },
        {
          label: 'Pattern Confidence',
          value: 'Baseline learning phase',
          impact: 'neutral'
        }
      ],
      cycleStatusText: 'Building Your Pattern'
    };
  }

  const lengths = stats.cycleLengthsList;
  const n = lengths.length;

  // 1. Exponential Recency Weighting
  let weightedSum = 0;
  let totalWeights = 0;
  lengths.forEach((len, idx) => {
    const weight = Math.pow(1.3, idx);
    weightedSum += len * weight;
    totalWeights += weight;
  });
  const weightedLength = Math.round((weightedSum / totalWeights) * 10) / 10;

  // 2. Base estimation center
  const centerDay = Math.round((stats.medianLength * 0.6) + (weightedLength * 0.4));

  // 3. Determine Interval Spread based on dispersion
  let windowDeltaDays: number;
  let confidence: ConfidenceLevel;
  let confidenceScore: number;

  const spread = Math.max(stats.stdDev, stats.iqr * 0.75, (stats.maxLength - stats.minLength) * 0.35);

  if (n >= 4 && spread <= 3.2) {
    confidence = 'high';
    confidenceScore = 88;
    windowDeltaDays = Math.max(2, Math.round(spread * 0.8));
  } else if (n >= 3 && spread <= 6.5) {
    confidence = 'medium';
    confidenceScore = 65;
    windowDeltaDays = Math.max(4, Math.round(spread * 0.9));
  } else {
    confidence = 'low';
    confidenceScore = 38;
    windowDeltaDays = Math.max(7, Math.round(spread * 1.1));
  }

  windowDeltaDays = Math.min(18, windowDeltaDays);

  // 4. Calculate estimated calendar window
  const expectedCenterOffset = centerDay;
  const estStartOffset = Math.max(1, expectedCenterOffset - windowDeltaDays);
  const estEndOffset = expectedCenterOffset + windowDeltaDays;

  const estimatedStart = addDays(stats.lastPeriodStartDate, estStartOffset);
  const estimatedEnd = addDays(stats.lastPeriodStartDate, estEndOffset);
  const windowDaysCount = getDaysDifference(estimatedStart, estimatedEnd) + 1;

  // 5. Explanation
  let explanation = '';
  if (confidence === 'low') {
    explanation = 'Your cycles vary significantly, so an exact date cannot be reliably predicted. A broader window reflects this natural variability.';
  } else if (confidence === 'medium') {
    explanation = 'Moderate variation observed in your past cycles. A multi-day window provides a balanced estimate.';
  } else {
    explanation = 'Your recent cycle pattern has been relatively consistent, allowing a tighter estimated window.';
  }

  // 6. Algorithm Factors
  const factors = [
    {
      label: 'Recorded History',
      value: `${n} cycles analyzed`,
      impact: n >= 5 ? ('positive' as const) : ('neutral' as const)
    },
    {
      label: 'Observed Range',
      value: `${stats.minLength} – ${stats.maxLength} days`,
      impact: (stats.maxLength - stats.minLength) > 12 ? ('widening' as const) : ('positive' as const)
    },
    {
      label: 'Variability Spread (IQR)',
      value: `±${stats.iqr} days`,
      impact: stats.iqr > 6 ? ('widening' as const) : ('positive' as const)
    },
    {
      label: 'Recency Weighting',
      value: `Centered at ~${centerDay} days`,
      impact: 'neutral' as const
    }
  ];

  return {
    estimatedStart,
    estimatedEnd,
    confidence,
    confidenceScore,
    explanation,
    generatedAt: now.toISOString(),
    medianLength: stats.medianLength,
    weightedLength,
    iqrLength: stats.iqr,
    stdDev: stats.stdDev,
    windowDaysCount,
    factors,
    cycleStatusText: stats.currentStatusText
  };
}
