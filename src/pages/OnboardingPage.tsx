import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCycle } from '../context/CycleContext';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  HelpCircle, 
  Calendar, 
  Activity, 
  Heart,
  Droplet
} from 'lucide-react';
import type { SymptomCategory, UserProfile } from '../types';

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateUserProfile, addPeriod } = useCycle();

  const [step, setStep] = useState<number>(1);
  const totalSteps = 6;

  // Onboarding form state
  const [name, setName] = useState(user.name === 'Ananya Sharma' ? '' : user.name);
  const [ageGroup, setAgeGroup] = useState<UserProfile['ageGroup']>(user.ageGroup || '26_30');
  const [menarcheAge, setMenarcheAge] = useState<number>(user.menarcheAge || 13);
  const [regularity, setRegularity] = useState<UserProfile['selfReportedRegularity']>(
    user.selfReportedRegularity || 'highly_irregular'
  );
  const [knownPCOS, setKnownPCOS] = useState<UserProfile['knownPCOSDiagnosis']>(
    user.knownPCOSDiagnosis || 'exploring_symptoms'
  );
  const [recentPeriodStart, setRecentPeriodStart] = useState<string>('');
  const [recentPeriodEnd, setRecentPeriodEnd] = useState<string>('');
  const [recentFlow, setRecentFlow] = useState<'light' | 'medium' | 'heavy'>('medium');
  const [selectedSymptoms, setSelectedSymptoms] = useState<SymptomCategory[]>(
    user.commonSymptoms || ['fatigue', 'cramps', 'acne', 'bloating']
  );
  const [goals] = useState<string[]>([
    'Understand irregular pattern',
    'Identify symptom triggers',
  ]);

  const toggleSymptom = (sym: SymptomCategory) => {
    setSelectedSymptoms(prev =>
      prev.includes(sym) ? prev.filter(s => s !== sym) : [...prev, sym]
    );
  };

  const handleFinish = () => {
    updateUserProfile({
      name: name.trim() || 'Cycle Tracker',
      ageGroup,
      menarcheAge: Number(menarcheAge) || 13,
      selfReportedRegularity: regularity,
      knownPCOSDiagnosis: knownPCOS,
      commonSymptoms: selectedSymptoms,
      trackingGoals: goals,
      onboardingCompleted: true,
    });

    if (recentPeriodStart) {
      addPeriod({
        startDate: recentPeriodStart,
        endDate: recentPeriodEnd || recentPeriodStart,
        flow: recentFlow,
        symptoms: selectedSymptoms.slice(0, 3),
        notes: 'Initial logged period during onboarding',
      });
    }

    navigate('/dashboard');
  };

  const symptomList: { id: SymptomCategory; label: string; icon: string }[] = [
    { id: 'cramps', label: 'Cramps & Pelvic Aches', icon: '⚡' },
    { id: 'fatigue', label: 'Fatigue / Low Energy', icon: '🔋' },
    { id: 'acne', label: 'Acne / Breakouts', icon: '✨' },
    { id: 'bloating', label: 'Bloating & Fluid Retention', icon: '🫧' },
    { id: 'mood_changes', label: 'Mood Changes / Brain Fog', icon: '🌊' },
    { id: 'headache', label: 'Headaches / Migraine', icon: '🤕' },
    { id: 'breast_tenderness', label: 'Breast Tenderness', icon: '🌸' },
    { id: 'sugar_cravings', label: 'Sugar & Carb Cravings', icon: '🍫' },
    { id: 'insomnia', label: 'Insomnia / Sleep Disruption', icon: '🌙' },
    { id: 'hair_thinning', label: 'Hair Thinning', icon: '🪮' },
    { id: 'hirsutism_notice', label: 'Facial/Body Hair Changes', icon: '🔍' },
  ];

  return (
    <div className="min-h-[90vh] py-10 px-4 sm:px-6 max-w-3xl mx-auto flex flex-col justify-center">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          <span>Step {step} of {totalSteps}</span>
          <span className="text-brand-600 font-semibold">{Math.round((step / totalSteps) * 100)}% Completed</span>
        </div>
        <div className="w-full h-2 bg-purple-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-600 via-brand-500 to-rose-400 transition-all duration-300 rounded-full"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Step Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 shadow-soft-xl border border-purple-100/90 relative">
        {step === 1 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mb-3">
                <Heart className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold font-display text-slate-900">
                Let&apos;s get to know you
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                We design CycleSense around you, not a generic 28-day template.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  What should we call you?
                </label>
                <input
                  type="text"
                  placeholder="Your preferred name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-sm font-medium text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Age Group
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'under_20', label: '< 20 years' },
                    { id: '20_25', label: '20 – 25' },
                    { id: '26_30', label: '26 – 30' },
                    { id: '31_35', label: '31 – 35' },
                    { id: '36_40', label: '36 – 40' },
                    { id: '41_45', label: '41 – 45' },
                    { id: '45_plus', label: '45+ years' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAgeGroup(item.id as UserProfile['ageGroup'])}
                      className={`p-3 rounded-2xl border text-xs font-bold transition-all ${
                        ageGroup === item.id
                          ? 'border-brand-500 bg-brand-50 text-brand-900 ring-2 ring-brand-200'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-purple-50/60 rounded-xl border border-purple-100 text-xs text-slate-600 flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Why we ask:</strong> Natural hormonal variability shifts across life stages (menarche, reproductive years, perimenopause). This helps calibrate baseline expectations.
                </span>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-3">
                <Activity className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold font-display text-slate-900">
                Your Menstrual Context
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Optional historical details to enrich your health timeline.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Approximate age of first period (menarche)
                </label>
                <input
                  type="number"
                  min="8"
                  max="22"
                  value={menarcheAge}
                  onChange={(e) => setMenarcheAge(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-sm font-medium text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Have you been diagnosed with PCOS / PCOD or exploring symptoms?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 'exploring_symptoms', label: 'Exploring Symptoms', desc: 'Experiencing irregular cycles or androgen signs' },
                    { id: true, label: 'Diagnosed by Doctor', desc: 'Clinical diagnosis via ultrasound or bloodwork' },
                    { id: 'not_diagnosed', label: 'No Diagnosis', desc: 'Just irregular or tracking natural rhythm' },
                  ].map((item) => (
                    <button
                      key={String(item.id)}
                      type="button"
                      onClick={() => setKnownPCOS(item.id as UserProfile['knownPCOSDiagnosis'])}
                      className={`p-3.5 rounded-2xl border text-left transition-all ${
                        knownPCOS === item.id
                          ? 'border-brand-500 bg-brand-50 text-brand-900 ring-2 ring-brand-200'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <p className="text-xs font-bold">{item.label}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{item.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-600">
                🔒 <strong>Privacy pledge:</strong> CycleSense operates privately. We never sell or share sensitive menstrual records.
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-3">
                <Calendar className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold font-display text-slate-900">
                How would you describe your typical cycles?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                We adapt our prediction confidence models based on your perceived pattern.
              </p>
            </div>

            <div className="space-y-3">
              {[
                {
                  id: 'highly_irregular',
                  title: 'Highly Variable / Unpredictable',
                  desc: 'Cycles frequently vary by 7+ days, skip months, or range from 30 to 60+ days.',
                  badge: 'Wide Adaptive Window',
                },
                {
                  id: 'sometimes_irregular',
                  title: 'Occasionally Variable',
                  desc: 'Cycles usually arrive within a 4–7 day window, with occasional longer delays.',
                  badge: 'Moderate Confidence Window',
                },
                {
                  id: 'regular',
                  title: 'Mostly Consistent',
                  desc: 'Cycles are predictable within 2–3 days (around 27–32 days).',
                  badge: 'Tight Estimated Window',
                },
                {
                  id: 'unknown',
                  title: 'Unsure / Recently Stopped Contraception',
                  desc: 'Hormonal patterns are currently rebalancing or transitioning.',
                  badge: 'Learning Phase',
                },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRegularity(item.id as UserProfile['selfReportedRegularity'])}
                  className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start justify-between gap-3 ${
                    regularity === item.id
                      ? 'border-brand-500 bg-brand-50/90 text-brand-950 ring-2 ring-brand-200 shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-white border border-purple-200 text-brand-700 font-semibold shrink-0">
                    {item.badge}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-3">
                <Droplet className="w-5 h-5 fill-current" />
              </div>
              <h2 className="text-2xl font-bold font-display text-slate-900">
                When was your last recorded period?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                This sets your active cycle day counter (you can also skip and log later).
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Start Date of Bleeding
                  </label>
                  <input
                    type="date"
                    value={recentPeriodStart}
                    onChange={(e) => setRecentPeriodStart(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-xs font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    End Date of Bleeding
                  </label>
                  <input
                    type="date"
                    min={recentPeriodStart}
                    value={recentPeriodEnd}
                    onChange={(e) => setRecentPeriodEnd(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-xs font-medium text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Flow Intensity
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(['light', 'medium', 'heavy'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setRecentFlow(f)}
                      className={`p-3 rounded-2xl border text-xs font-bold capitalize transition-all ${
                        recentFlow === f
                          ? 'border-rose-500 bg-rose-50 text-rose-900 ring-2 ring-rose-200'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {f} Flow
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mb-3">
                <Activity className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold font-display text-slate-900">
                What symptoms do you experience most often?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                We will track these across cycle phases to uncover meaningful correlations.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-60 overflow-y-auto pr-1">
              {symptomList.map((sym) => {
                const isSelected = selectedSymptoms.includes(sym.id);
                return (
                  <button
                    key={sym.id}
                    type="button"
                    onClick={() => toggleSymptom(sym.id)}
                    className={`p-3 rounded-2xl border text-left transition-all flex items-start gap-2 ${
                      isSelected
                        ? 'border-brand-500 bg-brand-50/90 text-brand-950 ring-2 ring-brand-200'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-lg shrink-0">{sym.icon}</span>
                    <span className="text-xs font-bold leading-tight mt-0.5">{sym.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-6 text-center animate-fadeIn py-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-brand-500 to-rose-400 text-white flex items-center justify-center mx-auto shadow-soft-lg animate-pulse-subtle">
              <Sparkles className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
                Calibration Complete
              </span>
              <h2 className="text-3xl font-extrabold font-display text-slate-900">
                Your CycleSense profile is ready.
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                We have configured your uncertainty-aware prediction engine, symptom correlation models, and health timeline.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs space-y-2 max-w-md mx-auto">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Pattern Mode:</span>
                <span className="font-bold text-slate-800 capitalize">{regularity.replace('_', ' ')}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Tracked Symptoms:</span>
                <span className="font-bold text-brand-700">{selectedSymptoms.length} Selected</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Prediction Engine:</span>
                <span className="font-bold text-emerald-700">Adaptive Interval Range</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 italic">
              “Your body doesn&apos;t run on a calendar. Your tracker shouldn&apos;t either.”
            </p>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(prev => prev - 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              Cancel
            </button>
          )}

          {step < totalSteps ? (
            <button
              type="button"
              onClick={() => setStep(prev => prev + 1)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-soft transition-all"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold shadow-soft-lg hover:shadow-soft-xl hover:scale-[1.02] transition-all"
            >
              <span>Launch Dashboard</span>
              <Sparkles className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
