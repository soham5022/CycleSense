import React, { useState, useEffect } from 'react';
import { useCycle } from '../../context/CycleContext';
import { Modal } from '../common/Modal';
import type { FlowIntensity, SymptomCategory } from '../../types';
import { addDays } from '../../services/cycleAnalytics';
import { Droplet, Sparkles, AlertCircle } from 'lucide-react';

export const PeriodLogModal: React.FC = () => {
  const { isPeriodModalOpen, closePeriodModal, addPeriod, selectedDateForLog } = useCycle();

  const todayStr = new Date().toISOString().split('T')[0];
  const [startDate, setStartDate] = useState(todayStr);
  const [endDate, setEndDate] = useState(todayStr);
  const [flow, setFlow] = useState<FlowIntensity>('medium');
  const [selectedSymptoms, setSelectedSymptoms] = useState<SymptomCategory[]>([]);
  const [notes, setNotes] = useState('');
  const [temperature, setTemperature] = useState<string>('');

  useEffect(() => {
    if (selectedDateForLog) {
      setStartDate(selectedDateForLog);
      setEndDate(addDays(selectedDateForLog, 4));
    }
  }, [selectedDateForLog]);

  const availableSymptoms: { id: SymptomCategory; label: string; icon: string }[] = [
    { id: 'cramps', label: 'Cramps', icon: '⚡' },
    { id: 'fatigue', label: 'Fatigue', icon: '🔋' },
    { id: 'acne', label: 'Acne Breakout', icon: '✨' },
    { id: 'bloating', label: 'Bloating', icon: '🫧' },
    { id: 'headache', label: 'Headache', icon: '🤕' },
    { id: 'mood_changes', label: 'Mood Changes', icon: '🌊' },
    { id: 'breast_tenderness', label: 'Breast Tenderness', icon: '🌸' },
    { id: 'sugar_cravings', label: 'Sugar Cravings', icon: '🍫' },
    { id: 'pelvic_pain', label: 'Pelvic Pain', icon: '📍' },
    { id: 'insomnia', label: 'Insomnia', icon: '🌙' },
    { id: 'other', label: 'Other', icon: '📝' },
  ];

  const toggleSymptom = (symptom: SymptomCategory) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate) return;

    addPeriod({
      startDate,
      endDate: endDate < startDate ? startDate : endDate,
      flow,
      symptoms: selectedSymptoms,
      notes: notes.trim() || undefined,
      temperature: temperature ? parseFloat(temperature) : undefined,
    });

    closePeriodModal();
    setSelectedSymptoms([]);
    setNotes('');
    setTemperature('');
  };

  return (
    <Modal
      isOpen={isPeriodModalOpen}
      onClose={closePeriodModal}
      title="Log Period Entry"
      subtitle="Record bleeding dates, flow intensity, and concurrent symptoms"
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Period Start Date <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              required
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                if (endDate < e.target.value) {
                  setEndDate(addDays(e.target.value, 4));
                }
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-sm font-medium text-slate-800 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Period End Date <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              required
              value={endDate}
              min={startDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-sm font-medium text-slate-800 transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            Flow Intensity
          </label>
          <div className="grid grid-cols-4 gap-2.5">
            {(
              [
                { id: 'spotting', label: 'Spotting', desc: 'Very light droplets', dots: 1 },
                { id: 'light', label: 'Light', desc: 'Minimal bleeding', dots: 2 },
                { id: 'medium', label: 'Medium', desc: 'Standard menses', dots: 3 },
                { id: 'heavy', label: 'Heavy', desc: 'Frequent protection change', dots: 4 },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFlow(item.id)}
                className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
                  flow === item.id
                    ? 'border-brand-500 bg-brand-50/80 text-brand-900 shadow-sm ring-2 ring-brand-200'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                <div className="flex items-center gap-0.5 text-rose-500 mb-0.5">
                  {Array.from({ length: item.dots }).map((_, i) => (
                    <Droplet key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Symptoms Experienced
            </label>
            <span className="text-[11px] text-slate-400">Select all that apply</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {availableSymptoms.map((symptom) => {
              const isSelected = selectedSymptoms.includes(symptom.id);
              return (
                <button
                  key={symptom.id}
                  type="button"
                  onClick={() => toggleSymptom(symptom.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    isSelected
                      ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-purple-300 hover:bg-purple-50/50'
                  }`}
                >
                  <span>{symptom.icon}</span>
                  <span>{symptom.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Personal Notes / Sensations (Optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Felt strong fatigue day before, lighter than usual, etc."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-xs text-slate-800 transition-all placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="w-1/2">
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Basal Body Temp (°C/°F)
              </label>
              <input
                type="number"
                step="0.1"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                placeholder="e.g. 36.6"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-800"
              />
            </div>
            <div className="w-1/2 flex items-center gap-1.5 text-[11px] text-slate-500 pt-5">
              <AlertCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>Helps calibrate future ovulation signs</span>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={closePeriodModal}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-soft hover:shadow-soft-lg transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Save Period & Recalculate</span>
          </button>
        </div>
      </form>
    </Modal>
  );
};
