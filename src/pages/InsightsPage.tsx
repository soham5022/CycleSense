import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCycle } from '../context/CycleContext';
import {
  Sparkles,
  TrendingUp,
  Activity,
  Calendar,
  ShieldCheck,
  Stethoscope,
  ChevronRight
} from 'lucide-react';

export const InsightsPage: React.FC = () => {
  const navigate = useNavigate();
  const { insights, stats, openReportModal } = useCycle();

  const handleAction = (tab?: string) => {
    if (!tab) return;
    if (tab === 'tracker') navigate('/tracker');
    else if (tab === 'history') navigate('/history');
    else if (tab === 'symptoms') navigate('/symptoms');
    else if (tab === 'prediction') navigate('/prediction');
    else if (tab === 'timeline') navigate('/timeline');
  };

  const categoryIcons = {
    variability: TrendingUp,
    trend: Calendar,
    symptom: Activity,
    tracking: Sparkles,
    clinical: Stethoscope,
  };

  const categoryColors = {
    variability: 'bg-rose-50 text-rose-600 border-rose-200',
    trend: 'bg-amber-50 text-amber-700 border-amber-200',
    symptom: 'bg-brand-50 text-brand-600 border-brand-200',
    tracking: 'bg-purple-50 text-purple-600 border-purple-200',
    clinical: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              Intelligent Insights Engine
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200 font-semibold">
              Personal Pattern Analysis
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Data-driven pattern recognition derived strictly from your logged cycle records
          </p>
        </div>

        <button
          onClick={openReportModal}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-soft transition-all"
        >
          <Stethoscope className="w-4 h-4 text-emerald-400" />
          <span>Export Clinical Summary</span>
        </button>
      </div>

      {/* Core Principle Banner */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-brand-50/90 via-white to-rose-50/50 border border-purple-200/80 shadow-soft flex items-start gap-3.5">
        <ShieldCheck className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-700 leading-relaxed">
          <h4 className="font-bold text-slate-900 text-sm mb-0.5">
            Objective Data ≠ Medical Diagnosis
          </h4>
          <p>
            CycleSense identifies mathematical patterns in your recorded dates and sensations. We never claim that a long cycle or symptom confirms a diagnosis like PCOS. These insights are designed to empower you with structured clarity for conversations with your healthcare provider.
          </p>
        </div>
      </div>

      {/* Dynamic Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {insights.map((insight) => {
          const Icon = categoryIcons[insight.category] || Sparkles;
          const colorClass = categoryColors[insight.category];

          return (
            <div
              key={insight.id}
              className="glass-card rounded-3xl p-6 border border-purple-100/80 shadow-soft hover:shadow-soft-lg transition-all flex flex-col justify-between"
            >
              <div>
                {/* Category & Badge */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-xl border ${colorClass}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {insight.category} Insight
                    </span>
                  </div>

                  {insight.highlightText && (
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 font-bold border border-slate-200">
                      {insight.highlightText}
                    </span>
                  )}
                </div>

                {/* Title & Description */}
                <h3 className="text-base sm:text-lg font-bold font-display text-slate-900 mb-2">
                  {insight.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {insight.description}
                </p>

                {/* Doctor Prompt Box */}
                {insight.doctorPrompt && (
                  <div className="mt-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-slate-900 text-[11px] uppercase tracking-wider">
                      <Stethoscope className="w-3.5 h-3.5 text-brand-600" />
                      <span>Doctor Discussion Prompt</span>
                    </div>
                    <p className="italic text-slate-600 text-[11px] leading-relaxed">
                      &quot;{insight.doctorPrompt}&quot;
                    </p>
                  </div>
                )}
              </div>

              {/* Action Link */}
              {insight.actionText && (
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Personal Data Model</span>
                  <button
                    onClick={() => handleAction(insight.actionTab)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-800 transition-colors"
                  >
                    <span>{insight.actionText}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Suggested Questions for Healthcare Appointments */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-purple-100/80 shadow-soft">
        <div className="max-w-2xl mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 block mb-1">
            Clinical Preparedness
          </span>
          <h3 className="text-xl font-bold font-display text-slate-900">
            Suggested Questions to Bring to Your OB/GYN or Endocrinologist
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Ground your medical appointments in objective personal history rather than guesswork.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-purple-100 text-brand-700 flex items-center justify-center text-xs">1</span>
              <span>Regarding Cycle Length Spreads</span>
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              &quot;My recorded cycle lengths range between {stats.minLength || '34'} and {stats.maxLength || '61'} days with an IQR spread of ±{stats.iqr || '10'} days. Could this indicate irregular ovulatory patterns or luteal phase defect?&quot;
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-purple-100 text-brand-700 flex items-center justify-center text-xs">2</span>
              <span>Regarding Symptom Timing</span>
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              &quot;I notice clusters of fatigue and acne appearing 3–5 days prior to bleeding onset. What metabolic or hormonal tests (such as fasting insulin, LH/FSH, or DHEA-S) might be helpful?&quot;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
