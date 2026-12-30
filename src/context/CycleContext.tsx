import { workspace, profile as activeProfile } from '../workspace'
import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type {
  UserProfile,
  PeriodEntry,
  SymptomEntry,
  ComputedCycle,
  CycleStatistics,
  PredictionResult,
  InsightItem,
  SmartAlert,
  DemoPreset
} from '../types';
import { DEMO_PRESETS } from '../data/demoPresets';
import { computeCyclesFromPeriods, calculateCycleStatistics } from '../services/cycleAnalytics';
import { calculateNextPeriodPrediction } from '../services/predictionEngine';
import { generateUserInsights, generateSmartAlerts } from '../services/insightsEngine';

interface CycleContextType {
  user: UserProfile;
  periods: PeriodEntry[];
  symptoms: SymptomEntry[];
  activePresetId: string;
  cycles: ComputedCycle[];
  stats: CycleStatistics;
  prediction: PredictionResult;
  insights: InsightItem[];
  alerts: SmartAlert[];
  presets: DemoPreset[];
  
  // Modals & UI
  isPeriodModalOpen: boolean;
  isSymptomModalOpen: boolean;
  isReportModalOpen: boolean;
  isDisclaimerModalOpen: boolean;
  selectedDateForLog: string | null;
  
  // Actions
  addPeriod: (period: Omit<PeriodEntry, 'id' | 'userId'>) => void;
  updatePeriod: (period: PeriodEntry) => void;
  deletePeriod: (id: string) => void;
  addSymptom: (symptom: Omit<SymptomEntry, 'id'>) => void;
  deleteSymptom: (id: string) => void;
  updateUserProfile: (updates: Partial<UserProfile>) => void;
  loadPreset: (presetId: string) => void;
  resetToDefault: () => void;
  exportDataJSON: () => string;
  importDataJSON: (jsonStr: string) => boolean;
  
  openPeriodModal: (date?: string) => void;
  closePeriodModal: () => void;
  openSymptomModal: (date?: string) => void;
  closeSymptomModal: () => void;
  openReportModal: () => void;
  closeReportModal: () => void;
  openDisclaimerModal: () => void;
  closeDisclaimerModal: () => void;
  markAlertAsRead: (alertId: string) => void;
}

const STORAGE_KEY_USER = 'cyclesense_user_v1';
const STORAGE_KEY_PERIODS = 'cyclesense_periods_v1';
const STORAGE_KEY_SYMPTOMS = 'cyclesense_symptoms_v1';
const STORAGE_KEY_PRESET = 'cyclesense_preset_id_v1';

const CycleContext = createContext<CycleContextType | undefined>(undefined);

export const CycleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const person = activeProfile()
  const defaultPreset = person ? DEMO_PRESETS.find(p => p.id === 'preset-blank')! : DEMO_PRESETS[0];

  const [activePresetId, setActivePresetId] = useState<string>(() => {
    return workspace.getItem(STORAGE_KEY_PRESET) || defaultPreset.id;
  });

  const [user, setUser] = useState<UserProfile>(() => {
    const saved = workspace.getItem(STORAGE_KEY_USER);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return person ? { ...defaultPreset.user, name: person.name, id: person.id } : defaultPreset.user;
  });

  const [periods, setPeriods] = useState<PeriodEntry[]>(() => {
    const saved = workspace.getItem(STORAGE_KEY_PERIODS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return defaultPreset.periods;
  });

  const [symptoms, setSymptoms] = useState<SymptomEntry[]>(() => {
    const saved = workspace.getItem(STORAGE_KEY_SYMPTOMS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return defaultPreset.symptoms;
  });

  const [isPeriodModalOpen, setIsPeriodModalOpen] = useState(false);
  const [isSymptomModalOpen, setIsSymptomModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isDisclaimerModalOpen, setIsDisclaimerModalOpen] = useState(false);
  const [selectedDateForLog, setSelectedDateForLog] = useState<string | null>(null);
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);

  useEffect(() => {
    workspace.setItem(STORAGE_KEY_USER, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    workspace.setItem(STORAGE_KEY_PERIODS, JSON.stringify(periods));
  }, [periods]);

  useEffect(() => {
    workspace.setItem(STORAGE_KEY_SYMPTOMS, JSON.stringify(symptoms));
  }, [symptoms]);

  useEffect(() => {
    workspace.setItem(STORAGE_KEY_PRESET, activePresetId);
  }, [activePresetId]);

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  const cycles = useMemo(() => {
    return computeCyclesFromPeriods(periods, todayStr);
  }, [periods, todayStr]);

  const stats = useMemo(() => {
    return calculateCycleStatistics(periods, todayStr);
  }, [periods, todayStr]);

  const prediction = useMemo(() => {
    return calculateNextPeriodPrediction(periods, todayStr);
  }, [periods, todayStr]);

  const insights = useMemo(() => {
    return generateUserInsights(periods, symptoms, todayStr);
  }, [periods, symptoms, todayStr]);

  const alerts = useMemo(() => {
    const rawAlerts = generateSmartAlerts(periods, symptoms, todayStr);
    return rawAlerts.map(a => ({
      ...a,
      isRead: dismissedAlerts.includes(a.id)
    }));
  }, [periods, symptoms, todayStr, dismissedAlerts]);

  const addPeriod = (newPeriodData: Omit<PeriodEntry, 'id' | 'userId'>) => {
    const newEntry: PeriodEntry = {
      ...newPeriodData,
      id: `p-${Date.now()}`,
      userId: user.id,
      createdAt: new Date().toISOString(),
    };
    setPeriods(prev => [...prev, newEntry].sort((a, b) => a.startDate.localeCompare(b.startDate)));
  };

  const updatePeriod = (updated: PeriodEntry) => {
    setPeriods(prev => prev.map(p => (p.id === updated.id ? updated : p)).sort((a, b) => a.startDate.localeCompare(b.startDate)));
  };

  const deletePeriod = (id: string) => {
    setPeriods(prev => prev.filter(p => p.id !== id));
  };

  const addSymptom = (newSymptomData: Omit<SymptomEntry, 'id'>) => {
    const newEntry: SymptomEntry = {
      ...newSymptomData,
      id: `s-${Date.now()}`,
    };
    setSymptoms(prev => [...prev, newEntry].sort((a, b) => a.date.localeCompare(b.date)));
  };

  const deleteSymptom = (id: string) => {
    setSymptoms(prev => prev.filter(s => s.id !== id));
  };

  const updateUserProfile = (updates: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  const loadPreset = (presetId: string) => {
    const found = DEMO_PRESETS.find(p => p.id === presetId);
    if (found) {
      if (person && !confirm('Replace this profile with the selected example? Export your data first.')) return
      setActivePresetId(found.id);
      setUser(found.user);
      setPeriods(found.periods);
      setSymptoms(found.symptoms);
      setDismissedAlerts([]);
    }
  };

  const resetToDefault = () => {
    loadPreset(DEMO_PRESETS[0].id);
  };

  const exportDataJSON = (): string => {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        user,
        periods,
        symptoms,
      },
      null,
      2
    );
  };

  const importDataJSON = (jsonStr: string): boolean => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.periods && Array.isArray(data.periods)) {
        if (data.user) setUser(data.user);
        setPeriods(data.periods);
        if (data.symptoms && Array.isArray(data.symptoms)) setSymptoms(data.symptoms);
        return true;
      }
      return false;
    } catch (e) {
      console.error('Import error:', e);
      return false;
    }
  };

  const openPeriodModal = (date?: string) => {
    setSelectedDateForLog(date || todayStr);
    setIsPeriodModalOpen(true);
  };

  const closePeriodModal = () => {
    setIsPeriodModalOpen(false);
    setSelectedDateForLog(null);
  };

  const openSymptomModal = (date?: string) => {
    setSelectedDateForLog(date || todayStr);
    setIsSymptomModalOpen(true);
  };

  const closeSymptomModal = () => {
    setIsSymptomModalOpen(false);
    setSelectedDateForLog(null);
  };

  const openReportModal = () => setIsReportModalOpen(true);
  const closeReportModal = () => setIsReportModalOpen(false);

  const openDisclaimerModal = () => setIsDisclaimerModalOpen(true);
  const closeDisclaimerModal = () => setIsDisclaimerModalOpen(false);

  const markAlertAsRead = (alertId: string) => {
    setDismissedAlerts(prev => [...prev, alertId]);
  };

  return (
    <CycleContext.Provider
      value={{
        user,
        periods,
        symptoms,
        activePresetId,
        cycles,
        stats,
        prediction,
        insights,
        alerts,
        presets: DEMO_PRESETS,
        isPeriodModalOpen,
        isSymptomModalOpen,
        isReportModalOpen,
        isDisclaimerModalOpen,
        selectedDateForLog,
        addPeriod,
        updatePeriod,
        deletePeriod,
        addSymptom,
        deleteSymptom,
        updateUserProfile,
        loadPreset,
        resetToDefault,
        exportDataJSON,
        importDataJSON,
        openPeriodModal,
        closePeriodModal,
        openSymptomModal,
        closeSymptomModal,
        openReportModal,
        closeReportModal,
        openDisclaimerModal,
        closeDisclaimerModal,
        markAlertAsRead,
      }}
    >
      {children}
    </CycleContext.Provider>
  );
};

export const useCycle = () => {
  const context = useContext(CycleContext);
  if (!context) {
    throw new Error('useCycle must be used within a CycleProvider');
  }
  return context;
};
