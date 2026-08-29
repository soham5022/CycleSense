import React, { useState } from 'react';
import { useCycle } from '../../context/CycleContext';
import { 
  ChevronLeft, 
  ChevronRight, 
  Droplet, 
  Activity, 
  Plus, 
  Trash2, 
  Sparkles, 
  Info,
  Calendar as CalendarIcon
} from 'lucide-react';
import { formatDate } from '../../services/cycleAnalytics';
import { SYMPTOM_LABELS } from '../../services/insightsEngine';

export const CalendarView: React.FC = () => {
  const { 
    periods, 
    symptoms, 
    prediction, 
    openPeriodModal, 
    openSymptomModal, 
    deletePeriod, 
    deleteSymptom 
  } = useCycle();

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  const [currentMonthDate, setCurrentMonthDate] = useState<Date>(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);

  const prevMonth = () => {
    setCurrentMonthDate(new Date(currentMonthDate.getFullYear(), currentMonthDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonthDate(new Date(currentMonthDate.getFullYear(), currentMonthDate.getMonth() + 1, 1));
  };

  const resetToToday = () => {
    setCurrentMonthDate(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(todayStr);
  };

  // Month calculations
  const year = currentMonthDate.getFullYear();
  const month = currentMonthDate.getMonth();
  const monthName = currentMonthDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0 = Sunday
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  // Helper to format date string
  const toDateKey = (y: number, m: number, d: number) => {
    const mm = String(m + 1).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    return `${y}-${mm}-${dd}`;
  };

  // Check if date falls in period
  const getPeriodForDate = (dateKey: string) => {
    return periods.find(p => dateKey >= p.startDate && dateKey <= p.endDate);
  };

  // Check if date is in estimated prediction window
  const isDateInPredictionWindow = (dateKey: string) => {
    if (!prediction.estimatedStart || !prediction.estimatedEnd) return false;
    return dateKey >= prediction.estimatedStart && dateKey <= prediction.estimatedEnd;
  };

  // Symptoms on date
  const getSymptomsForDate = (dateKey: string) => {
    return symptoms.filter(s => s.date === dateKey);
  };

  // Selected date info
  const selectedPeriod = getPeriodForDate(selectedDate);
  const selectedSymptomsList = getSymptomsForDate(selectedDate);
  const isSelectedInPrediction = isDateInPredictionWindow(selectedDate);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left: Main Monthly Calendar Grid */}
      <div className="lg:col-span-2 glass-card rounded-3xl p-5 sm:p-7 shadow-soft border border-purple-100/70">
        {/* Calendar Header Controls */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h3 className="text-xl font-bold font-display text-slate-900 tracking-tight flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-brand-600" />
              <span>{monthName}</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Interactive pattern calendar & shaded estimated windows
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={resetToToday}
              className="px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100 transition-colors"
            >
              Today
            </button>
            <div className="flex items-center rounded-xl border border-slate-200 bg-white p-0.5 shadow-sm">
              <button
                onClick={prevMonth}
                className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                aria-label="Previous Month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextMonth}
                className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                aria-label="Next Month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d} className="text-xs font-bold text-slate-400 py-1 uppercase tracking-wider">
              {d}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {/* Previous month padding */}
          {Array.from({ length: firstDayOfWeek }).map((_, i) => {
            const dayNum = prevMonthDays - firstDayOfWeek + i + 1;
            const prevMonthKey = toDateKey(month === 0 ? year - 1 : year, month === 0 ? 11 : month - 1, dayNum);
            return (
              <button
                key={`prev-${i}`}
                type="button"
                onClick={() => setSelectedDate(prevMonthKey)}
                className="h-16 sm:h-20 p-1 rounded-2xl border border-transparent text-slate-300 opacity-40 hover:opacity-80 transition-all text-left flex flex-col justify-between"
              >
                <span className="text-xs font-semibold p-1">{dayNum}</span>
              </button>
            );
          })}

          {/* Current month days */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const dayNum = i + 1;
            const dateKey = toDateKey(year, month, dayNum);
            const isToday = dateKey === todayStr;
            const isSelected = dateKey === selectedDate;
            const period = getPeriodForDate(dateKey);
            const inPredictionWindow = isDateInPredictionWindow(dateKey);
            const daySymptoms = getSymptomsForDate(dateKey);

            // Flow color mapping
            const flowBg = {
              spotting: 'bg-rose-100 text-rose-800 border-rose-300',
              light: 'bg-rose-200 text-rose-900 border-rose-400',
              medium: 'bg-rose-400 text-white border-rose-500 shadow-sm',
              heavy: 'bg-rose-600 text-white border-rose-700 shadow-md',
            };

            return (
              <button
                key={`current-${dayNum}`}
                type="button"
                onClick={() => setSelectedDate(dateKey)}
                className={`h-16 sm:h-20 p-1.5 rounded-2xl text-left flex flex-col justify-between transition-all relative group border ${
                  isSelected
                    ? 'ring-2 ring-brand-500 border-brand-400 z-10 scale-[1.02] shadow-sm'
                    : 'border-slate-100/90 hover:border-purple-200'
                } ${
                  period
                    ? 'bg-rose-50/60'
                    : inPredictionWindow
                    ? 'bg-brand-50/70 border-dashed border-brand-300/80'
                    : 'bg-white hover:bg-purple-50/30'
                }`}
              >
                {/* Day number & today marker */}
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                      isToday
                        ? 'bg-brand-600 text-white font-black shadow-sm'
                        : isSelected
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-700'
                    }`}
                  >
                    {dayNum}
                  </span>

                  {period && (
                    <span className="text-[10px] text-rose-600 font-bold" title={`Period flow: ${period.flow}`}>
                      <Droplet className="w-3 h-3 fill-rose-500 text-rose-500" />
                    </span>
                  )}
                </div>

                {/* Shaded indicator or badge */}
                <div className="w-full space-y-1">
                  {period && (
                    <div
                      className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold truncate text-center uppercase tracking-wider ${
                        flowBg[period.flow]
                      }`}
                    >
                      {period.flow}
                    </div>
                  )}

                  {!period && inPredictionWindow && (
                    <div className="text-[8px] sm:text-[9px] px-1 py-0.5 rounded bg-brand-100/80 text-brand-800 font-semibold truncate text-center border border-brand-200/80">
                      Est. Window
                    </div>
                  )}

                  {/* Symptom indicator dots */}
                  {daySymptoms.length > 0 && (
                    <div className="flex items-center gap-1 justify-center">
                      {daySymptoms.slice(0, 3).map((_, sIdx) => (
                        <span
                          key={sIdx}
                          className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-sm"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between flex-wrap gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-rose-500 shadow-sm" />
              <span className="font-medium text-slate-700">Recorded period</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-brand-200 border border-brand-400 border-dashed" />
              <span className="font-medium text-slate-700">Estimated window</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-brand-600 text-white flex items-center justify-center text-[9px] font-bold">
                ✓
              </span>
              <span className="font-medium text-slate-700">Current day</span>
            </div>
          </div>

          <div className="text-[11px] text-slate-400">
            Click any date to inspect details or log entries
          </div>
        </div>
      </div>

      {/* Right: Selected Date Inspector Drawer */}
      <div className="glass-card rounded-3xl p-5 sm:p-6 shadow-soft border border-purple-100/70 flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600">
                Date Inspector
              </span>
              <h4 className="text-lg font-bold font-display text-slate-900 mt-0.5">
                {formatDate(selectedDate, true)}
              </h4>
            </div>
            {selectedDate === todayStr && (
              <span className="px-2 py-0.5 rounded-full bg-brand-100 text-brand-800 text-[11px] font-bold">
                Today
              </span>
            )}
          </div>

          {/* Status on selected date */}
          <div className="mt-4 space-y-3">
            {/* Period Status Card */}
            {selectedPeriod ? (
              <div className="p-4 rounded-2xl bg-rose-50/80 border border-rose-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-rose-700 font-bold text-xs uppercase tracking-wider">
                    <Droplet className="w-4 h-4 fill-current" />
                    <span>Period Logged</span>
                  </div>
                  <button
                    onClick={() => deletePeriod(selectedPeriod.id)}
                    className="text-slate-400 hover:text-rose-600 p-1 transition-colors"
                    title="Delete period log"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-sm font-semibold text-rose-950">
                  Flow: <span className="capitalize">{selectedPeriod.flow}</span> intensity
                </p>
                <p className="text-xs text-rose-800">
                  Span: {formatDate(selectedPeriod.startDate, false)} – {formatDate(selectedPeriod.endDate, false)}
                </p>
                {selectedPeriod.notes && (
                  <p className="text-xs text-slate-600 italic bg-white/70 p-2 rounded-xl border border-rose-100">
                    &quot;{selectedPeriod.notes}&quot;
                  </p>
                )}
              </div>
            ) : isSelectedInPrediction ? (
              <div className="p-4 rounded-2xl bg-brand-50/80 border border-brand-200 text-brand-900 space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-brand-700">
                  <Sparkles className="w-4 h-4" />
                  <span>Estimated Period Window</span>
                </div>
                <p className="text-xs text-brand-800 leading-relaxed">
                  This date is within your statistical uncertainty window (
                  {prediction.estimatedStart && formatDate(prediction.estimatedStart, false)} –{' '}
                  {prediction.estimatedEnd && formatDate(prediction.estimatedEnd, false)}).
                </p>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-600 text-xs flex items-center gap-2">
                <Info className="w-4 h-4 text-slate-400 shrink-0" />
                <span>No period bleeding recorded on this date.</span>
              </div>
            )}

            {/* Symptoms list on date */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Logged Symptoms ({selectedSymptomsList.length})
                </h5>
                <button
                  onClick={() => openSymptomModal(selectedDate)}
                  className="text-xs font-semibold text-brand-600 hover:text-brand-800 flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>

              {selectedSymptomsList.length > 0 ? (
                <div className="space-y-2">
                  {selectedSymptomsList.map((sym) => (
                    <div
                      key={sym.id}
                      className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-800">
                          {SYMPTOM_LABELS[sym.type] || sym.type}
                        </p>
                        <p className="text-[10px] text-slate-500 capitalize">
                          Severity: <span className="font-semibold text-purple-700">{sym.severity}</span>
                          {sym.notes && ` • ${sym.notes}`}
                        </p>
                      </div>
                      <button
                        onClick={() => deleteSymptom(sym.id)}
                        className="text-slate-300 hover:text-rose-500 p-1 transition-colors"
                        title="Delete symptom"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic py-2">
                  No symptoms logged for this date.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Quick Log Action Buttons */}
        <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2">
          <button
            onClick={() => openPeriodModal(selectedDate)}
            className="px-3 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-soft transition-all text-center flex items-center justify-center gap-1.5"
          >
            <Droplet className="w-3.5 h-3.5 fill-current" />
            <span>Log Period</span>
          </button>
          <button
            onClick={() => openSymptomModal(selectedDate)}
            className="px-3 py-2 bg-white hover:bg-purple-50 text-slate-700 border border-purple-200 rounded-xl text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5"
          >
            <Activity className="w-3.5 h-3.5 text-brand-600" />
            <span>Log Symptom</span>
          </button>
        </div>
      </div>
    </div>
  );
};
