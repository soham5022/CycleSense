import type { PeriodEntry, SymptomEntry, InsightItem, SmartAlert } from '../types';
import { calculateCycleStatistics, getDaysDifference } from './cycleAnalytics';

export const SYMPTOM_LABELS: Record<string, string> = {
  cramps: 'Cramps & Pelvic Aches',
  acne: 'Acne / Skin Breakouts',
  fatigue: 'Fatigue & Low Energy',
  headache: 'Headache / Migraine',
  mood_changes: 'Mood Changes / Irritability',
  bloating: 'Bloating & Fluid Retention',
  breast_tenderness: 'Breast Tenderness',
  pelvic_pain: 'Pelvic / Ovulatory Pain',
  insomnia: 'Sleep Disruption / Insomnia',
  sugar_cravings: 'Intense Sugar Cravings',
  hirsutism_notice: 'Noticeable Hair Pattern Changes',
  hair_thinning: 'Scalp Hair Thinning',
  other: 'Other Logged Sensations'
};

/**
 * Generate compassionate, non-diagnostic insights based on logged user data
 */
export function generateUserInsights(
  periods: PeriodEntry[],
  symptoms: SymptomEntry[],
  todayStr?: string
): InsightItem[] {
  const referenceToday = todayStr || new Date().toISOString().split('T')[0];
  const stats = calculateCycleStatistics(periods, referenceToday);
  const insights: InsightItem[] = [];

  // 1. Cycle Variability Insight
  if (stats.totalCompletedCycles >= 2) {
    if (stats.variabilityLevel === 'Highly Variable') {
      insights.push({
        id: 'ins-variability-high',
        category: 'variability',
        title: 'High Cycle Variability Observed',
        description: `Your recorded cycle lengths range between ${stats.minLength} and ${stats.maxLength} days (variability spread of ±${stats.iqr} days). This is common in PCOS/PCOD and post-hormonal transitions.`,
        significance: 'notice',
        highlightText: `${stats.minLength}d – ${stats.maxLength}d range`,
        doctorPrompt: `Ask your doctor: "My cycles range from ${stats.minLength} to ${stats.maxLength} days. Should we investigate metabolic or hormonal markers like LH:FSH, fasting insulin, or thyroid panels?"`,
        actionText: 'View Cycle History',
        actionTab: 'history'
      });
    } else if (stats.variabilityLevel === 'Mildly Variable') {
      insights.push({
        id: 'ins-variability-mild',
        category: 'variability',
        title: 'Mild Cycle Length Fluctuations',
        description: `Your cycle lengths show mild variation around an average of ${stats.averageLength} days. Fluctuations of 4–7 days are normal physiological responses to stress, sleep, and lifestyle.`,
        significance: 'info',
        highlightText: `Average ${stats.averageLength} days`,
        actionText: 'View History',
        actionTab: 'history'
      });
    } else {
      insights.push({
        id: 'ins-variability-regular',
        category: 'variability',
        title: 'Consistent Cycle Baseline',
        description: `Your cycle lengths have remained relatively steady within a standard range (around ${stats.averageLength} days).`,
        significance: 'info',
        highlightText: `Steady ${stats.averageLength} days`,
        actionText: 'View Predictions',
        actionTab: 'prediction'
      });
    }
  }

  // 2. Recent Cycle Progression Insight
  if (stats.lastPeriodStartDate) {
    const currentDays = stats.currentCycleDay;
    if (stats.totalCompletedCycles >= 2 && currentDays > stats.maxLength + 5) {
      insights.push({
        id: 'ins-current-extended',
        category: 'trend',
        title: 'Current Cycle Exceeds Recent Recorded Maximum',
        description: `You are currently on Day ${currentDays} of your cycle, which is longer than your previously logged maximum (${stats.maxLength} days). Extended cycles can reflect delayed ovulation.`,
        significance: 'attention',
        highlightText: `Day ${currentDays} (Previous max: ${stats.maxLength}d)`,
        doctorPrompt: 'If your cycle frequently exceeds 45-60 days without a period, clinical guidelines suggest discussing anovulation screening with your gynecologist.',
        actionText: 'Check Timeline',
        actionTab: 'timeline'
      });
    } else if (stats.totalCompletedCycles >= 2 && currentDays > stats.medianLength + 3) {
      insights.push({
        id: 'ins-current-longer',
        category: 'trend',
        title: 'Cycle Progressing Past Median Length',
        description: `Your current cycle is at Day ${currentDays}, which is past your historical median of ${stats.medianLength} days, but still within your broader recorded variation.`,
        significance: 'info',
        highlightText: `Day ${currentDays} vs Median ${stats.medianLength}d`,
        actionText: 'View Prediction Window',
        actionTab: 'prediction'
      });
    }
  }

  // 3. Symptom Correlation Insight
  if (symptoms.length >= 3 && periods.length >= 2) {
    const counts: Record<string, number> = {};
    symptoms.forEach(s => {
      counts[s.type] = (counts[s.type] || 0) + 1;
    });

    const topSymptoms = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    if (topSymptoms.length > 0) {
      const [topType, count] = topSymptoms[0];
      const topLabel = SYMPTOM_LABELS[topType] || topType;

      let nearPeriodCount = 0;
      symptoms.filter(s => s.type === topType).forEach(s => {
        const isNear = periods.some(p => {
          const diff = Math.abs(getDaysDifference(p.startDate, s.date));
          return diff <= 4;
        });
        if (isNear) nearPeriodCount++;
      });

      if (nearPeriodCount >= 2) {
        insights.push({
          id: 'ins-symptom-cluster',
          category: 'symptom',
          title: `Pre-Period Symptom Pattern: ${topLabel}`,
          description: `You frequently logged ${topLabel.toLowerCase()} within 4 days of period onsets (${nearPeriodCount} recorded instances). This may indicate a predictable luteal-phase pattern.`,
          significance: 'info',
          highlightText: `${count} total logged instances`,
          doctorPrompt: `Ask your doctor: "I notice marked ${topLabel.toLowerCase()} right before bleeding starts. Are there dietary or lifestyle adjustments that support this phase?"`,
          actionText: 'Explore Symptoms',
          actionTab: 'symptoms'
        });
      } else {
        insights.push({
          id: 'ins-symptom-frequent',
          category: 'symptom',
          title: `Most Logged Symptom: ${topLabel}`,
          description: `You have recorded ${topLabel.toLowerCase()} ${count} times across your cycle history. Tracking severity helps build a clearer picture for clinical consultations.`,
          significance: 'info',
          highlightText: `${count} logs recorded`,
          actionText: 'View Symptom Trends',
          actionTab: 'symptoms'
        });
      }
    }
  }

  // 4. Tracking Consistency & Data Quality Insight
  if (stats.totalCompletedCycles >= 4) {
    insights.push({
      id: 'ins-tracking-robust',
      category: 'tracking',
      title: 'Strong Historical Pattern Database',
      description: `You have logged ${stats.totalCompletedCycles} complete cycles with regular symptom tracking. This continuous record provides valuable longitudinal data for personalized pattern recognition.`,
      significance: 'info',
      highlightText: `${stats.totalCompletedCycles} cycles tracked`,
      actionText: 'Export Health Report',
      actionTab: 'timeline'
    });
  } else {
    insights.push({
      id: 'ins-tracking-building',
      category: 'tracking',
      title: 'Pattern Engine Calibrating',
      description: `You have logged ${stats.totalCompletedCycles} completed cycle${stats.totalCompletedCycles === 1 ? '' : 's'}. Each additional logged cycle significantly improves prediction window accuracy and symptom correlation models.`,
      significance: 'info',
      highlightText: `${stats.totalCompletedCycles} of 4+ cycles for full calibration`,
      actionText: 'Log Period',
      actionTab: 'tracker'
    });
  }

  // 5. Clinical Communication Preparation Insight
  insights.push({
    id: 'ins-clinical-prep',
    category: 'clinical',
    title: 'Ready for Clinical Consultations',
    description: 'CycleSense creates structured, objective symptom and cycle records that help OB/GYNs and endocrinologists understand your unique physiology without relying on memory.',
    significance: 'info',
    highlightText: 'Clinical Export Available',
    doctorPrompt: 'Bring your CycleSense Health Report to your next medical appointment to review cycle intervals, duration, and symptom clusters.',
    actionText: 'View Printable Report',
    actionTab: 'timeline'
  });

  return insights;
}

/**
 * Generate smart notifications/alerts
 */
export function generateSmartAlerts(
  periods: PeriodEntry[],
  _symptoms: SymptomEntry[],
  todayStr?: string
): SmartAlert[] {
  const referenceToday = todayStr || new Date().toISOString().split('T')[0];
  const stats = calculateCycleStatistics(periods, referenceToday);
  const alerts: SmartAlert[] = [];
  const now = new Date().toISOString();

  if (stats.totalCompletedCycles >= 2 && stats.currentCycleDay > stats.maxLength + 4) {
    alerts.push({
      id: 'alert-delayed',
      type: 'pattern_change',
      title: 'Pattern Change: Extended Cycle Length',
      message: `Your current cycle is on Day ${stats.currentCycleDay}, which is longer than your recorded history (${stats.minLength}–${stats.maxLength} days). Irregular cycles can fluctuate with stress, sleep, or ovulatory shifts.`,
      timestamp: now,
      isRead: false,
      severity: 'warning'
    });
  }

  if (stats.currentCycleDay > 50) {
    alerts.push({
      id: 'alert-guidance',
      type: 'followup_guidance',
      title: 'Health Guidance: Prolonged Interval',
      message: 'When menstrual cycles reach 50+ days without bleeding, it is often helpful to consult a healthcare provider to check for benign causes like anovulatory cycles or hormonal shifts.',
      timestamp: now,
      isRead: false,
      severity: 'warning'
    });
  }

  if (stats.totalCompletedCycles > 0 && stats.currentCycleDay < 5) {
    alerts.push({
      id: 'alert-early',
      type: 'tracking_reminder',
      title: 'New Cycle Logged',
      message: 'Your recent period start has updated all cycle length calculations and refreshed your future estimated window.',
      timestamp: now,
      isRead: false,
      severity: 'info'
    });
  }

  return alerts;
}
