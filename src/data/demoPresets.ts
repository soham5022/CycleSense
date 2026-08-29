import type { DemoPreset, PeriodEntry, SymptomEntry, UserProfile } from '../types';

// Helper to get relative date from today
const getRelativeDate = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

// PRESET 1: Irregular PCOS Pattern (34 -> 39 -> 42 -> 61 -> 37 days, Day 42 current)
const createPCOSPreset = (): DemoPreset => {
  const user: UserProfile = {
    id: 'user-ananya',
    name: 'Ananya Sharma',
    ageGroup: '26_30',
    menarcheAge: 13,
    knownPCOSDiagnosis: 'exploring_symptoms',
    selfReportedRegularity: 'highly_irregular',
    commonSymptoms: ['fatigue', 'cramps', 'acne', 'bloating', 'mood_changes', 'sugar_cravings'],
    trackingGoals: ['Understand irregular pattern', 'Prepare for appointments', 'Identify symptom triggers'],
    reminderPreferences: {
      periodWindowAlert: true,
      symptomCheckIn: true,
      unusualDelayAlert: true,
    },
    privacyConsent: true,
    onboardingCompleted: true,
  };

  const p1Start = getRelativeDate(254);
  const p1End = getRelativeDate(249);

  const p2Start = getRelativeDate(220); // 34d
  const p2End = getRelativeDate(215);

  const p3Start = getRelativeDate(181); // 39d
  const p3End = getRelativeDate(176);

  const p4Start = getRelativeDate(139); // 42d
  const p4End = getRelativeDate(133);

  const p5Start = getRelativeDate(78);  // 61d
  const p5End = getRelativeDate(73);

  const p6Start = getRelativeDate(41);  // 37d, Day 42 today
  const p6End = getRelativeDate(36);

  const periods: PeriodEntry[] = [
    {
      id: 'p-1',
      userId: user.id,
      startDate: p1Start,
      endDate: p1End,
      flow: 'heavy',
      symptoms: ['cramps', 'fatigue', 'bloating'],
      notes: 'Heavy flow on day 2 and 3 with pelvic cramping.',
    },
    {
      id: 'p-2',
      userId: user.id,
      startDate: p2Start,
      endDate: p2End,
      flow: 'medium',
      symptoms: ['acne', 'headache', 'mood_changes'],
      notes: 'Skin breakout right before start. Moderate flow.',
    },
    {
      id: 'p-3',
      userId: user.id,
      startDate: p3Start,
      endDate: p3End,
      flow: 'heavy',
      symptoms: ['fatigue', 'cramps', 'sugar_cravings'],
      notes: 'Strong sugar cravings and fatigue 3 days prior.',
    },
    {
      id: 'p-4',
      userId: user.id,
      startDate: p4Start,
      endDate: p4End,
      flow: 'medium',
      symptoms: ['bloating', 'breast_tenderness', 'fatigue'],
      notes: 'Noticeable breast tenderness and sluggishness during luteal phase.',
    },
    {
      id: 'p-5',
      userId: user.id,
      startDate: p5Start,
      endDate: p5End,
      flow: 'heavy',
      symptoms: ['cramps', 'fatigue', 'insomnia', 'acne'],
      notes: 'Very long 61-day interval. Heaviest day 2.',
    },
    {
      id: 'p-6',
      userId: user.id,
      startDate: p6Start,
      endDate: p6End,
      flow: 'medium',
      symptoms: ['fatigue', 'cramps', 'mood_changes'],
      notes: 'Most recent period. Flow lasted 6 days.',
    },
  ];

  const symptoms: SymptomEntry[] = [
    { id: 's-1', date: getRelativeDate(43), type: 'fatigue', severity: 'moderate', notes: 'Feeling drained in afternoon' },
    { id: 's-2', date: getRelativeDate(42), type: 'cramps', severity: 'moderate', notes: 'Lower back and pelvic aches' },
    { id: 's-3', date: getRelativeDate(41), type: 'bloating', severity: 'severe', notes: 'Fluid retention noticeable' },
    { id: 's-4', date: getRelativeDate(25), type: 'acne', severity: 'mild', notes: 'Jawline breakout' },
    { id: 's-5', date: getRelativeDate(18), type: 'sugar_cravings', severity: 'moderate', notes: 'Carb and sweet cravings' },
    { id: 's-6', date: getRelativeDate(12), type: 'fatigue', severity: 'moderate', notes: 'Low energy despite 8h sleep' },
    { id: 's-7', date: getRelativeDate(5), type: 'mood_changes', severity: 'mild', notes: 'Heightened sensitivity' },
    { id: 's-8', date: getRelativeDate(2), type: 'cramps', severity: 'mild', notes: 'Mild twinges, noting down' },
    { id: 's-9', date: getRelativeDate(0), type: 'fatigue', severity: 'moderate', notes: 'Today: Afternoon low energy' },
  ];

  return {
    id: 'preset-pcos',
    name: 'PCOS / Irregular Pattern (Sample User)',
    tagline: '34 → 39 → 42 → 61 → 37 Days (Day 42 active)',
    description: 'Realistic irregular pattern with high cycle variability, pre-period fatigue correlations, and low-confidence prediction window.',
    user,
    periods,
    symptoms,
  };
};

// PRESET 2: Post-Birth Control / Rebalancing Pattern
const createPostPillPreset = (): DemoPreset => {
  const user: UserProfile = {
    id: 'user-elena',
    name: 'Elena Rostova',
    ageGroup: '26_30',
    menarcheAge: 12,
    knownPCOSDiagnosis: 'not_diagnosed',
    selfReportedRegularity: 'sometimes_irregular',
    commonSymptoms: ['acne', 'headache', 'mood_changes'],
    trackingGoals: ['Track cycle recovery', 'Identify natural rhythm'],
    reminderPreferences: { periodWindowAlert: true, symptomCheckIn: true, unusualDelayAlert: true },
    privacyConsent: true,
    onboardingCompleted: true,
  };

  const p1Start = getRelativeDate(144);
  const p1End = getRelativeDate(140);
  const p2Start = getRelativeDate(116);
  const p2End = getRelativeDate(112);
  const p3Start = getRelativeDate(81);
  const p3End = getRelativeDate(76);
  const p4Start = getRelativeDate(33);
  const p4End = getRelativeDate(28);

  const periods: PeriodEntry[] = [
    { id: 'pp-1', userId: user.id, startDate: p1Start, endDate: p1End, flow: 'light', symptoms: ['headache'] },
    { id: 'pp-2', userId: user.id, startDate: p2Start, endDate: p2End, flow: 'medium', symptoms: ['acne', 'mood_changes'] },
    { id: 'pp-3', userId: user.id, startDate: p3Start, endDate: p3End, flow: 'medium', symptoms: ['fatigue', 'cramps'] },
    { id: 'pp-4', userId: user.id, startDate: p4Start, endDate: p4End, flow: 'heavy', symptoms: ['cramps', 'bloating'] },
  ];

  const symptoms: SymptomEntry[] = [
    { id: 's-pp-1', date: getRelativeDate(35), type: 'acne', severity: 'moderate' },
    { id: 's-pp-2', date: getRelativeDate(20), type: 'mood_changes', severity: 'mild' },
    { id: 's-pp-3', date: getRelativeDate(6), type: 'headache', severity: 'moderate' },
  ];

  return {
    id: 'preset-post-pill',
    name: 'Post-Contraceptive Rebalancing',
    tagline: '28 → 35 → 48 → 33 Days (Day 33 active)',
    description: 'Lengthening and fluctuating cycles after stopping oral contraceptives.',
    user,
    periods,
    symptoms,
  };
};

// PRESET 3: Consistent Baseline Pattern
const createRegularPreset = (): DemoPreset => {
  const user: UserProfile = {
    id: 'user-maya',
    name: 'Maya Chen',
    ageGroup: '31_35',
    menarcheAge: 13,
    knownPCOSDiagnosis: 'not_diagnosed',
    selfReportedRegularity: 'regular',
    commonSymptoms: ['cramps', 'breast_tenderness'],
    trackingGoals: ['Routine cycle maintenance'],
    reminderPreferences: { periodWindowAlert: true, symptomCheckIn: false, unusualDelayAlert: true },
    privacyConsent: true,
    onboardingCompleted: true,
  };

  const p1Start = getRelativeDate(118);
  const p1End = getRelativeDate(114);
  const p2Start = getRelativeDate(89);
  const p2End = getRelativeDate(85);
  const p3Start = getRelativeDate(59);
  const p3End = getRelativeDate(55);
  const p4Start = getRelativeDate(31);
  const p4End = getRelativeDate(27);
  const p5Start = getRelativeDate(12);
  const p5End = getRelativeDate(8);

  const periods: PeriodEntry[] = [
    { id: 'pr-1', userId: user.id, startDate: p1Start, endDate: p1End, flow: 'medium', symptoms: ['cramps'] },
    { id: 'pr-2', userId: user.id, startDate: p2Start, endDate: p2End, flow: 'medium', symptoms: ['breast_tenderness'] },
    { id: 'pr-3', userId: user.id, startDate: p3Start, endDate: p3End, flow: 'heavy', symptoms: ['cramps'] },
    { id: 'pr-4', userId: user.id, startDate: p4Start, endDate: p4End, flow: 'medium', symptoms: ['mood_changes'] },
    { id: 'pr-5', userId: user.id, startDate: p5Start, endDate: p5End, flow: 'medium', symptoms: ['cramps'] },
  ];

  const symptoms: SymptomEntry[] = [
    { id: 's-pr-1', date: getRelativeDate(13), type: 'cramps', severity: 'mild' },
    { id: 's-pr-2', date: getRelativeDate(1), type: 'breast_tenderness', severity: 'mild' },
  ];

  return {
    id: 'preset-regular',
    name: 'Consistent Baseline Pattern',
    tagline: '29 → 30 → 28 → 31 Days (High Confidence)',
    description: 'Steady 29-day baseline with high statistical confidence and narrow prediction window.',
    user,
    periods,
    symptoms,
  };
};

// PRESET 4: Clean New User Slate
const createBlankPreset = (): DemoPreset => {
  const user: UserProfile = {
    id: 'user-new',
    name: 'New Tracker',
    ageGroup: '26_30',
    menarcheAge: 13,
    knownPCOSDiagnosis: 'exploring_symptoms',
    selfReportedRegularity: 'highly_irregular',
    commonSymptoms: [],
    trackingGoals: ['Understand my cycle'],
    reminderPreferences: { periodWindowAlert: true, symptomCheckIn: true, unusualDelayAlert: true },
    privacyConsent: true,
    onboardingCompleted: false,
  };

  return {
    id: 'preset-blank',
    name: 'Fresh Account (Empty State)',
    tagline: '0 Cycles Logged — Onboarding Ready',
    description: 'Start from scratch to test the onboarding wizard and initial logging state.',
    user,
    periods: [],
    symptoms: [],
  };
};

export const DEMO_PRESETS: DemoPreset[] = [
  createPCOSPreset(),
  createPostPillPreset(),
  createRegularPreset(),
  createBlankPreset(),
];
