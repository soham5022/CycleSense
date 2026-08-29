import React, { useState, useEffect } from 'react';
import { useCycle } from '../../context/CycleContext';
import { Modal } from '../common/Modal';
import type { SymptomCategory, SeverityLevel } from '../../types';
import { Plus, Check } from 'lucide-react';

export const SymptomLogModal: React.FC = () => {
  const { isSymptomModalOpen, closeSymptomModal, addSymptom, selectedDateForLog } = useCycle();

  const todayStr = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState(todayStr);
  const [selectedType, setSelectedType] = useState<SymptomCategory>('fatigue');
  const [severity, setSeverity] = useState<SeverityLevel>('moderate');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (selectedDateForLog) {
      setDate(selectedDateForLog);
    }
  }, [selectedDateForLog]);

  const categories: { id: SymptomCategory; label: string; desc: string; icon: string }[] = [
    { id: 'fatigue', label: 'Fatigue & Low Energy', desc: 'Sluggishness, afternoon exhaustion', icon: '🔋' },
    { id: 'cramps', label: 'Cramps & Aches', desc: 'Lower abdomen, pelvis, or back pain', icon: '⚡' },
    { id: 'acne', label: 'Acne / Breakout', desc: 'Jawline, chin, or cystic lesions', icon: '✨' },
    { id: 'bloating', label: 'Bloating & Retention', desc: 'Abdominal distension, fluid buildup', icon: '🫧' },
    { id: 'mood_changes', label: 'Mood / Irritability', desc: 'Anxiety, heightened sensitivity, brain fog', icon: '🌊' },
    { id: 'headache', label: 'Headache / Migraine', desc: 'Tension, temples, or hormonal migraine', icon: '🤕' },
    { id: 'breast_tenderness', label: 'Breast Tenderness', desc: 'Swelling, sensitivity to touch', icon: '🌸' },
    { id: 'sugar_cravings', label: 'Sugar / Carb Cravings', desc: 'Intense metabolic or insulin cravings', icon: '🍫' },
    { id: 'insomnia', label: 'Sleep Disruption', desc: 'Difficulty falling or staying asleep', icon: '🌙' },
    { id: 'pelvic_pain', label: 'Mid-Cycle Pelvic Pain', desc: 'Mittelschmerz / unilateral twinge', icon: '📍' },
    { id: 'hirsutism_notice', label: 'Hair Pattern Changes', desc: 'Coarse facial/body hair notice', icon: '🔍' },
    { id: 'hair_thinning', label: 'Scalp Hair Thinning', desc: 'Noticeable shedding or parting change', icon: '🪮' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !selectedType) return;

    addSymptom({
      date,
      type: selectedType,
      severity,
      notes: notes.trim() || undefined,
    });

    closeSymptomModal();
    setNotes('');
  };

  return (
    <Modal
      isOpen={isSymptomModalOpen}
      onClose={closeSymptomModal}
      title="Log Daily Symptom"
      subtitle="Track physical and mood sensations to uncover cycle patterns"
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Log Date <span className="text-rose-500">*</span>
          </label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-sm font-medium text-slate-800 transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            Select Symptom
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-56 overflow-y-auto pr-1">
            {categories.map((cat) => {
              const isSelected = selectedType === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedType(cat.id)}
                  className={`p-3 rounded-2xl border text-left transition-all flex items-start gap-2.5 ${
                    isSelected
                      ? 'border-brand-500 bg-brand-50/90 text-brand-950 shadow-sm ring-2 ring-brand-200'
                      : 'border-slate-200 hover:border-purple-200 bg-white text-slate-700'
                  }`}
                >
                  <span className="text-xl shrink-0 mt-0.5">{cat.icon}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold leading-tight truncate">{cat.label}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">{cat.desc}</p>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-brand-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            Severity Level
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(
              [
                { id: 'mild', label: 'Mild', desc: 'Noticeable, no daily disruption', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
                { id: 'moderate', label: 'Moderate', desc: 'Impacts focus or energy', color: 'bg-amber-50 text-amber-800 border-amber-200' },
                { id: 'severe', label: 'Severe', desc: 'Requires rest or intervention', color: 'bg-rose-50 text-rose-800 border-rose-200' },
              ] as const
            ).map((sev) => (
              <button
                key={sev.id}
                type="button"
                onClick={() => setSeverity(sev.id)}
                className={`p-3 rounded-2xl border text-center transition-all ${
                  severity === sev.id
                    ? `${sev.color} ring-2 ring-brand-400 font-bold shadow-sm`
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <p className="text-xs font-bold">{sev.label}</p>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">{sev.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Context Notes (Optional)
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., Happened after high-stress day, afternoon coffee, etc."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-xs text-slate-800 transition-all placeholder:text-slate-400"
          />
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={closeSymptomModal}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-soft hover:shadow-soft-lg transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Save Symptom Log</span>
          </button>
        </div>
      </form>
    </Modal>
  );
};
