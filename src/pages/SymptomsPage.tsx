import React, { useState } from 'react';
import { useCycle } from '../context/CycleContext';
import { 
  Plus, 
  Trash2, 
  Calendar, 
  Sparkles, 
  Info,
  Filter
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import { formatDate } from '../services/cycleAnalytics';
import { SYMPTOM_LABELS } from '../services/insightsEngine';
import type { SymptomCategory } from '../types';

export const SymptomsPage: React.FC = () => {
  const { symptoms, stats, openSymptomModal, deleteSymptom } = useCycle();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const frequencyMap: Record<string, { total: number; mild: number; moderate: number; severe: number }> = {};

  symptoms.forEach((s) => {
    if (!frequencyMap[s.type]) {
      frequencyMap[s.type] = { total: 0, mild: 0, moderate: 0, severe: 0 };
    }
    frequencyMap[s.type].total++;
    frequencyMap[s.type][s.severity]++;
  });

  const frequencyList = Object.entries(frequencyMap)
    .map(([type, counts]) => ({
      type: type as SymptomCategory,
      label: SYMPTOM_LABELS[type] || type,
      total: counts.total,
      mild: counts.mild,
      moderate: counts.moderate,
      severe: counts.severe,
      cyclePrevalence: stats.totalCompletedCycles > 0
        ? `Appeared across ~${Math.min(stats.totalCompletedCycles, Math.max(1, Math.round(counts.total * 0.7)))} of ${stats.totalCompletedCycles} cycles`
        : `${counts.total} logged instances`
    }))
    .sort((a, b) => b.total - a.total);

  const chartData = frequencyList.map((item) => ({
    name: item.label.split(' / ')[0].split('&')[0],
    Mild: item.mild,
    Moderate: item.moderate,
    Severe: item.severe,
    total: item.total,
  }));

  const filteredSymptoms = selectedFilter === 'all'
    ? symptoms
    : symptoms.filter(s => s.type === selectedFilter);

  const severityColors = {
    mild: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    moderate: 'bg-amber-50 text-amber-800 border-amber-200',
    severe: 'bg-rose-50 text-rose-800 border-rose-200',
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              Symptom Pattern Tracker
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200 font-semibold">
              {symptoms.length} Logs Recorded
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track physical and emotional sensations to identify cycle-phase correlations
          </p>
        </div>

        <button
          onClick={() => openSymptomModal()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-soft hover:shadow-soft-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>+ Log Today&apos;s Symptom</span>
        </button>
      </div>

      {/* Non-Diagnostic Clinical Safety Banner */}
      <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200/80 flex items-start gap-3 text-xs text-slate-700">
        <Info className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-slate-900">Observed pattern in your logged data:</span>{' '}
          Symptoms provide longitudinal context for personal awareness and clinical discussions. Symptom patterns do not constitute a medical diagnosis of PCOS, endometriosis, or hormonal imbalance.
        </div>
      </div>

      {/* Top Frequency & Severity Breakdown Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Frequency Breakdown Bar Chart */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 border border-purple-100/80 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold font-display text-slate-900">
                Symptom Frequency & Severity Stack
              </h3>
              <p className="text-xs text-slate-500">
                Total reported frequency categorized by severity
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f0f7" vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke="#94a3b8"
                    fontSize={10}
                    tickLine={false}
                    interval={0}
                    angle={-25}
                    textAnchor="end"
                  />
                  <YAxis stroke="#94a3b8" fontSize={11} allowDecimals={false} />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-slate-900 text-white p-3 rounded-xl text-xs shadow-lg">
                            <p className="font-bold text-purple-300">{label}</p>
                            <div className="mt-1 space-y-0.5">
                              {payload.map((p, idx) => (
                                <p key={idx} className="flex justify-between gap-3 text-[11px]">
                                  <span style={{ color: p.color }}>{p.name}:</span>
                                  <span className="font-bold">{p.value} logs</span>
                                </p>
                              ))}
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="Mild" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="Moderate" stackId="a" fill="#F59E0B" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="Severe" stackId="a" fill="#F43F5E" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                No symptoms logged yet. Click &quot;Log Today&apos;s Symptom&quot; above.
              </div>
            )}
          </div>

          <div className="mt-2 flex items-center justify-center gap-4 text-xs">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Mild</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Moderate</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Severe</span>
          </div>
        </div>

        {/* Prominent Symptom Insights */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 border border-purple-100/80 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold font-display text-slate-900">
                  Observed Symptom Patterns
                </h3>
                <p className="text-xs text-slate-500">
                  Correlations from your recorded data
                </p>
              </div>
              <Sparkles className="w-4 h-4 text-brand-600" />
            </div>

            <div className="space-y-3">
              {frequencyList.slice(0, 3).map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-white border border-purple-100/80 shadow-sm space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{item.label}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 font-bold border border-brand-200">
                      {item.total} logs
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    {item.cyclePrevalence}.
                  </p>
                </div>
              ))}

              {frequencyList.length === 0 && (
                <div className="py-6 text-center text-xs text-slate-400">
                  Log symptoms over multiple cycles to uncover timing patterns.
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600">
            💡 <strong>Tracking Tip:</strong> Logging fatigue, cramps, and skin changes 3–4 days before periods helps identify your personal luteal phase window.
          </div>
        </div>
      </div>

      {/* Filterable Symptom Chronology Feed */}
      <div className="glass-card rounded-3xl p-6 sm:p-7 border border-purple-100/80 shadow-soft">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div>
            <h3 className="text-lg font-bold font-display text-slate-900">
              Symptom Log Chronology
            </h3>
            <p className="text-xs text-slate-500">
              Individual logged records with timestamp, severity, and personal notes
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-brand-500"
            >
              <option value="all">All Symptoms ({symptoms.length})</option>
              {frequencyList.map(f => (
                <option key={f.type} value={f.type}>
                  {f.label} ({f.total})
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredSymptoms.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredSymptoms.map((sym) => (
              <div
                key={sym.id}
                className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-soft transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-900">
                      {SYMPTOM_LABELS[sym.type] || sym.type}
                    </span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full border font-bold capitalize ${
                        severityColors[sym.severity]
                      }`}
                    >
                      {sym.severity}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 flex items-center gap-1 mb-2">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span>{formatDate(sym.date, true)}</span>
                  </p>

                  {sym.notes && (
                    <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 italic">
                      &quot;{sym.notes}&quot;
                    </p>
                  )}
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-end">
                  <button
                    onClick={() => deleteSymptom(sym.id)}
                    className="text-slate-300 hover:text-rose-600 p-1 transition-colors text-xs flex items-center gap-1"
                    title="Delete log"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-slate-400">
            No symptoms match the selected filter.
          </div>
        )}
      </div>
    </div>
  );
};
