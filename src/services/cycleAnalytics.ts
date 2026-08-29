import type { PeriodEntry, ComputedCycle, CycleStatistics, VariabilityLevel } from '../types';

/**
 * Difference in full calendar days between two YYYY-MM-DD strings (b - a)
 */
export function getDaysDifference(dateStrA: string, dateStrB: string): number {
  const dateA = new Date(dateStrA + 'T00:00:00');
  const dateB = new Date(dateStrB + 'T00:00:00');
  const diffTime = dateB.getTime() - dateA.getTime();
  return Math.round(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Add days to a YYYY-MM-DD string
 */
export function addDays(dateStr: string, days: number): string {
  const date = new Date(dateStr + 'T00:00:00');
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

/**
 * Format date string into human friendly format (e.g. '15 Sep 2026' or 'Sep 15')
 */
export function formatDate(dateStr: string, includeYear = true): string {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(includeYear ? { year: 'numeric' } : {})
  });
}

/**
 * Compute chronological cycles from list of period entries
 */
export function computeCyclesFromPeriods(periods: PeriodEntry[], todayStr?: string): ComputedCycle[] {
  if (!periods || periods.length === 0) return [];

  const sorted = [...periods].sort((a, b) => a.startDate.localeCompare(b.startDate));
  const cycles: ComputedCycle[] = [];
  const referenceToday = todayStr || new Date().toISOString().split('T')[0];

  for (let i = 0; i < sorted.length; i++) {
    const currentPeriod = sorted[i];
    const periodLength = Math.max(1, getDaysDifference(currentPeriod.startDate, currentPeriod.endDate) + 1);
    
    if (i < sorted.length - 1) {
      const nextPeriod = sorted[i + 1];
      const cycleLength = getDaysDifference(currentPeriod.startDate, nextPeriod.startDate);
      const cycleEndDate = addDays(nextPeriod.startDate, -1);

      cycles.push({
        id: `cycle-${i + 1}`,
        cycleNumber: i + 1,
        startDate: currentPeriod.startDate,
        endDate: cycleEndDate,
        cycleLength,
        periodLength,
        flow: currentPeriod.flow,
        symptomsCount: currentPeriod.symptoms?.length || 0,
        primarySymptoms: currentPeriod.symptoms || [],
        isCurrent: false,
        notes: currentPeriod.notes,
      });
    } else {
      const currentDaysElapsed = Math.max(1, getDaysDifference(currentPeriod.startDate, referenceToday) + 1);
      
      cycles.push({
        id: `cycle-current`,
        cycleNumber: sorted.length,
        startDate: currentPeriod.startDate,
        endDate: referenceToday,
        cycleLength: currentDaysElapsed,
        periodLength,
        flow: currentPeriod.flow,
        symptomsCount: currentPeriod.symptoms?.length || 0,
        primarySymptoms: currentPeriod.symptoms || [],
        isCurrent: true,
        notes: currentPeriod.notes,
      });
    }
  }

  if (cycles.length >= 3) {
    const completedLengths = cycles.filter(c => !c.isCurrent).map(c => c.cycleLength);
    if (completedLengths.length > 0) {
      const sortedLengths = [...completedLengths].sort((a, b) => a - b);
      const median = sortedLengths[Math.floor(sortedLengths.length / 2)];
      cycles.forEach(c => {
        if (!c.isCurrent && (c.cycleLength > median * 1.6 || c.cycleLength < 21)) {
          c.isOutlier = true;
        }
      });
    }
  }

  return cycles;
}

/**
 * Calculate statistical cycle summaries
 */
export function calculateCycleStatistics(
  periods: PeriodEntry[],
  todayStr?: string
): CycleStatistics {
  const referenceToday = todayStr || new Date().toISOString().split('T')[0];
  const cycles = computeCyclesFromPeriods(periods, referenceToday);
  const completedCycles = cycles.filter(c => !c.isCurrent);
  const currentCycle = cycles.find(c => c.isCurrent);

  if (completedCycles.length === 0) {
    const currentDays = currentCycle ? currentCycle.cycleLength : 0;
    return {
      totalCompletedCycles: 0,
      currentCycleDay: currentDays,
      currentCycleLength: currentDays,
      lastPeriodStartDate: currentCycle ? currentCycle.startDate : null,
      lastPeriodEndDate: currentCycle ? periods[periods.length - 1]?.endDate : null,
      averageLength: 0,
      medianLength: 0,
      minLength: 0,
      maxLength: 0,
      stdDev: 0,
      iqr: 0,
      variabilityLevel: 'Insufficient Data',
      currentStatusText: 'Building your baseline pattern',
      cycleLengthsList: [],
    };
  }

  const lengths = completedCycles.map(c => c.cycleLength);
  const sortedLengths = [...lengths].sort((a, b) => a - b);
  const n = lengths.length;

  const sum = lengths.reduce((acc, val) => acc + val, 0);
  const averageLength = Math.round((sum / n) * 10) / 10;

  let medianLength: number;
  if (n % 2 === 0) {
    medianLength = Math.round(((sortedLengths[n / 2 - 1] + sortedLengths[n / 2]) / 2) * 10) / 10;
  } else {
    medianLength = sortedLengths[Math.floor(n / 2)];
  }

  const minLength = sortedLengths[0];
  const maxLength = sortedLengths[n - 1];

  const variance = lengths.reduce((acc, val) => acc + Math.pow(val - averageLength, 2), 0) / (n > 1 ? n - 1 : 1);
  const stdDev = Math.round(Math.sqrt(variance) * 10) / 10;

  const q1 = sortedLengths[Math.floor(n * 0.25)];
  const q3 = sortedLengths[Math.floor(n * 0.75)];
  const iqr = q3 - q1;

  let variabilityLevel: VariabilityLevel = 'Regular';
  if (n < 2) {
    variabilityLevel = 'Insufficient Data';
  } else if (stdDev > 7 || iqr > 9 || (maxLength - minLength) > 14) {
    variabilityLevel = 'Highly Variable';
  } else if (stdDev > 3 || (maxLength - minLength) > 6) {
    variabilityLevel = 'Mildly Variable';
  } else {
    variabilityLevel = 'Regular';
  }

  const currentDays = currentCycle ? currentCycle.cycleLength : 0;
  const lastStartDate = currentCycle ? currentCycle.startDate : completedCycles[completedCycles.length - 1].startDate;
  const lastPeriodObj = periods[periods.length - 1];

  let currentStatusText = 'Within recent typical range';
  if (currentDays > maxLength + 4) {
    currentStatusText = 'Longer than your recorded range';
  } else if (currentDays > medianLength + 5) {
    currentStatusText = 'Longer than your recent pattern';
  } else if (currentDays >= minLength - 2 && currentDays <= maxLength + 2) {
    currentStatusText = 'Within observed variability window';
  } else if (currentDays < 14) {
    currentStatusText = 'Early follicular phase';
  }

  return {
    totalCompletedCycles: n,
    currentCycleDay: currentDays,
    currentCycleLength: currentDays,
    lastPeriodStartDate: lastStartDate,
    lastPeriodEndDate: lastPeriodObj ? lastPeriodObj.endDate : null,
    averageLength,
    medianLength,
    minLength,
    maxLength,
    stdDev,
    iqr,
    variabilityLevel,
    currentStatusText,
    cycleLengthsList: lengths,
  };
}
