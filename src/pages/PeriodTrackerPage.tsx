import React from 'react';
import { useCycle } from '../context/CycleContext';
import { CalendarView } from '../components/tracker/CalendarView';
import { Droplet, Sparkles, Clock, AlertCircle } from 'lucide-react';
import { formatDate } from '../services/cycleAnalytics';

export const PeriodTrackerPage: React.FC = () => {
  const { 
    stats, 
    prediction, 
    openPeriodModal, 
    openSymptomModal 
  } = useCycle();

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              Period Tracker & Calendar
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200 font-semibold">
              Monthly View
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Visual pattern calendar with uncertainty-aware shaded windows
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => openSymptomModal()}
            className="px-3.5 py-2 rounded-xl bg-white border border-purple-200 hover:bg-brand-50 text-xs font-semibold text-slate-700 shadow-sm transition-all"
          >
            + Log Symptom
          </button>
          <button
            onClick={() => openPeriodModal()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-soft hover:shadow-soft-lg transition-all"
          >
            <Droplet className="w-4 h-4 fill-current" />
            <span>+ Log Period</span>
          </button>
        </div>
      </div>

      {/* Overview Status Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-soft flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold font-display text-base">
            D{stats.currentCycleDay}
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Active Cycle
            </span>
            <span className="text-sm font-bold text-slate-800">
              Day {stats.currentCycleDay} of Cycle #{stats.totalCompletedCycles + 1}
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-soft flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Estimated Window
            </span>
            <span className="text-sm font-bold text-slate-800">
              {prediction.estimatedStart && prediction.estimatedEnd
                ? `${formatDate(prediction.estimatedStart, false)} – ${formatDate(prediction.estimatedEnd, false)}`
                : 'Calibrating Pattern'}
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-soft flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Cycle Status
            </span>
            <span className="text-xs font-bold text-slate-800 line-clamp-1">
              {stats.currentStatusText}
            </span>
          </div>
        </div>
      </div>

      {/* Main Monthly Interactive Calendar View */}
      <CalendarView />

      {/* Educational Banner */}
      <div className="p-5 rounded-3xl bg-gradient-to-r from-brand-50/70 via-purple-50/40 to-rose-50/50 border border-purple-200/80 flex items-start gap-3.5 text-xs text-slate-700">
        <AlertCircle className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <h4 className="font-bold text-slate-900 text-sm mb-1">
            Understanding the Shaded Prediction Window
          </h4>
          <p>
            CycleSense uses dynamic interval boundaries rather than a single fixed date. If your cycle lengths naturally fluctuate (e.g. between 34 and 61 days), the calendar displays a wide, realistic probability window. This prevents false alarms when bleeding does not occur on a rigid 28th day.
          </p>
        </div>
      </div>
    </div>
  );
};
