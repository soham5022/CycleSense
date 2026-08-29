export type FlowIntensity = 'spotting' | 'light' | 'medium' | 'heavy';

export type SymptomCategory = 
  | 'cramps'
  | 'acne'
  | 'fatigue'
  | 'headache'
  | 'mood_changes'
  | 'bloating'
  | 'breast_tenderness'
  | 'pelvic_pain'
  | 'insomnia'
  | 'sugar_cravings'
  | 'hirsutism_notice'
  | 'hair_thinning'
  | 'other';

export type SeverityLevel = 'mild' | 'moderate' | 'severe';

export type ConfidenceLevel = 'high' | 'medium' | 'low' | 'insufficient';

export type VariabilityLevel = 'Regular' | 'Mildly Variable' | 'Highly Variable' | 'Insufficient Data';

export interface SymptomEntry {
  id: string;
  date: string; // YYYY-MM-DD
  type: SymptomCategory;
  severity: SeverityLevel;
  notes?: string;
  cycleId?: string;
}

export interface PeriodEntry {
  id: string;
  userId: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  flow: FlowIntensity;
  symptoms: SymptomCategory[];
  notes?: string;
  temperature?: number; // Optional Basal Body Temperature
  createdAt?: string;
}

export interface ComputedCycle {
  id: string;
  cycleNumber: number;
  startDate: string;   // YYYY-MM-DD (Period start)
  endDate: string;     // YYYY-MM-DD (Day before next period start)
  cycleLength: number; // Days between starts
  periodLength: number; // Days of bleeding
  flow: FlowIntensity;
  symptomsCount: number;
  primarySymptoms: SymptomCategory[];
  isCurrent: boolean;
  notes?: string;
  isOutlier?: boolean;
}

export interface PredictionResult {
  estimatedStart: string | null; // YYYY-MM-DD
  estimatedEnd: string | null;   // YYYY-MM-DD
  confidence: ConfidenceLevel;
  confidenceScore: number; // 0 - 100
  explanation: string;
  generatedAt: string;
  medianLength: number;
  weightedLength: number;
  iqrLength: number;
  stdDev: number;
  windowDaysCount: number;
  factors: {
    label: string;
    value: string;
    impact: 'positive' | 'neutral' | 'widening';
  }[];
  cycleStatusText: string;
}

export interface CycleStatistics {
  totalCompletedCycles: number;
  currentCycleDay: number;
  currentCycleLength: number;
  lastPeriodStartDate: string | null;
  lastPeriodEndDate: string | null;
  averageLength: number;
  medianLength: number;
  minLength: number;
  maxLength: number;
  stdDev: number;
  iqr: number;
  variabilityLevel: VariabilityLevel;
  currentStatusText: string;
  cycleLengthsList: number[];
}

export interface InsightItem {
  id: string;
  category: 'variability' | 'trend' | 'symptom' | 'tracking' | 'clinical';
  title: string;
  description: string;
  significance: 'info' | 'notice' | 'attention';
  highlightText?: string;
  doctorPrompt?: string;
  actionText?: string;
  actionTab?: string;
}

export interface SmartAlert {
  id: string;
  type: 'pattern_change' | 'tracking_reminder' | 'delayed_cycle' | 'followup_guidance';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  severity: 'info' | 'warning';
}

export interface UserProfile {
  id: string;
  name: string;
  ageGroup: 'under_20' | '20_25' | '26_30' | '31_35' | '36_40' | '41_45' | '45_plus';
  menarcheAge?: number;
  knownPCOSDiagnosis: boolean | 'exploring_symptoms' | 'not_diagnosed';
  selfReportedRegularity: 'regular' | 'sometimes_irregular' | 'highly_irregular' | 'unknown';
  commonSymptoms: SymptomCategory[];
  trackingGoals: string[];
  reminderPreferences: {
    periodWindowAlert: boolean;
    symptomCheckIn: boolean;
    unusualDelayAlert: boolean;
  };
  privacyConsent: boolean;
  onboardingCompleted: boolean;
}

export interface DemoPreset {
  id: string;
  name: string;
  tagline: string;
  description: string;
  user: UserProfile;
  periods: PeriodEntry[];
  symptoms: SymptomEntry[];
}
