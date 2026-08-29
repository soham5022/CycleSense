import type { PeriodEntry, SymptomEntry, UserProfile, ComputedCycle, CycleStatistics, PredictionResult } from '../types';
import { calculateCycleStatistics, computeCyclesFromPeriods, formatDate } from './cycleAnalytics';
import { calculateNextPeriodPrediction } from './predictionEngine';
import { SYMPTOM_LABELS } from './insightsEngine';

export interface ClinicalReportData {
  generatedDate: string;
  user: UserProfile;
  stats: CycleStatistics;
  prediction: PredictionResult;
  cycles: ComputedCycle[];
  symptomSummary: {
    name: string;
    count: number;
    percentage: number;
  }[];
  recentPeriods: PeriodEntry[];
  clinicalObservations: string[];
}

export function generateClinicalReportData(
  user: UserProfile,
  periods: PeriodEntry[],
  symptoms: SymptomEntry[]
): ClinicalReportData {
  const todayStr = new Date().toISOString().split('T')[0];
  const stats = calculateCycleStatistics(periods, todayStr);
  const prediction = calculateNextPeriodPrediction(periods, todayStr);
  const cycles = computeCyclesFromPeriods(periods, todayStr);

  const symptomCounts: Record<string, number> = {};
  symptoms.forEach(s => {
    symptomCounts[s.type] = (symptomCounts[s.type] || 0) + 1;
  });

  const totalSymptomLogs = symptoms.length || 1;
  const symptomSummary = Object.entries(symptomCounts)
    .map(([type, count]) => ({
      name: SYMPTOM_LABELS[type] || type,
      count,
      percentage: Math.round((count / totalSymptomLogs) * 100),
    }))
    .sort((a, b) => b.count - a.count);

  const observations: string[] = [];

  if (stats.totalCompletedCycles > 0) {
    observations.push(
      `Patient recorded ${stats.totalCompletedCycles} complete menstrual cycles. Interval range: ${stats.minLength} to ${stats.maxLength} days (Median: ${stats.medianLength} days, Mean: ${stats.averageLength} days, Std Dev: ±${stats.stdDev} days).`
    );
  }

  if (stats.variabilityLevel === 'Highly Variable') {
    observations.push(
      `Marked cycle length variability detected (spread > 7 days / IQR ±${stats.iqr} days). Potential relevance for ovulatory pattern evaluation, metabolic health, or PCOS assessment.`
    );
  }

  if (stats.currentCycleDay > 40) {
    observations.push(
      `Current cycle has extended to Day ${stats.currentCycleDay} since last recorded menses on ${formatDate(stats.lastPeriodStartDate || '')}.`
    );
  }

  if (symptomSummary.length > 0) {
    const top3 = symptomSummary.slice(0, 3).map(s => `${s.name} (${s.count} logs)`).join(', ');
    observations.push(`Most prominent self-reported symptoms: ${top3}.`);
  }

  observations.push(
    'Medical Note: CycleSense is a digital tracking tool for personal pattern recognition. This summary is prepared to facilitate patient-clinician dialogue and does not represent a diagnostic conclusion.'
  );

  return {
    generatedDate: formatDate(todayStr, true),
    user,
    stats,
    prediction,
    cycles,
    symptomSummary,
    recentPeriods: [...periods].sort((a, b) => b.startDate.localeCompare(a.startDate)),
    clinicalObservations: observations,
  };
}
