import React from 'react';
import { Link } from 'react-router-dom';
import { useCycle } from '../context/CycleContext';
import {
  Sparkles,
  Droplet,
  Activity,
  Calendar,
  Clock,
  TrendingUp,
  AlertTriangle,
  ChevronRight,
  Info,
  Bell,
  ShieldCheck
} from 'lucide-react';
import { StatCard } from '../components/common/StatCard';
import { ConfidenceBadge } from '../components/common/ConfidenceBadge';
import { formatDate } from '../services/cycleAnalytics';
import { SYMPTOM_LABELS } from '../services/insightsEngine';

export const DashboardPage: React.FC = () => {
  const {
    user,
    stats,
    prediction,
    cycles,
    symptoms,
    alerts,
    openPeriodModal,
    openSymptomModal,
    openReportModal,
    markAlertAsRead,
  } = useCycle();

  // Dynamic time greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const completedCycles = cycles.filter(c => !c.isCurrent);
  const unreadAlerts = alerts.filter(a => !a.isRead);

  // Format prediction window display string
  const predictionWindowString =
    prediction.estimatedStart && prediction.estimatedEnd
      ? `${formatDate(prediction.estimatedStart, false)} – ${formatDate(prediction.estimatedEnd, false)}`
      : 'Building Your Pattern';

  return (
    <div className="space-y-6 pb-12">
      {/* Top Welcome Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              {getGreeting()}, {user.name.split(' ')[0]} 👋
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Tracking personal menstrual intervals & symptom patterns
          </p>
        </div>

        {/* Quick Log Action Bar */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => openSymptomModal()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-purple-200 hover:bg-brand-50 text-xs font-semibold text-slate-700 shadow-sm transition-all"
          >
            <Activity className="w-3.5 h-3.5 text-brand-600" />
            <span>Log Symptom</span>
          </button>

          <button
            onClick={() => openPeriodModal()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-soft hover:shadow-soft-lg transition-all"
          >
            <Droplet className="w-4 h-4 fill-current" />
            <span>Log Period</span>
          </button>
        </div>
      </div>

      {/* Smart Alerts Banner (if any) */}
      {unreadAlerts.length > 0 && (
        <div className="space-y-2">
          {unreadAlerts.slice(0, 2).map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-2xl border flex items-start justify-between gap-3 shadow-sm transition-all ${
                alert.severity === 'warning'
                  ? 'bg-amber-50/90 border-amber-200 text-amber-900'
                  : 'bg-brand-50/80 border-brand-200 text-brand-950'
              }`}
            >
              <div className="flex items-start gap-3">
                <Bell className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold">{alert.title}</h4>
                  <p className="text-xs text-slate-700 mt-0.5 leading-relaxed">{alert.message}</p>
                </div>
              </div>
              <button
                onClick={() => markAlertAsRead(alert.id)}
                className="text-slate-400 hover:text-slate-700 text-xs p-1"
                aria-label="Dismiss alert"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Primary Hero Two-Card Row: Current Cycle + Prediction Window */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Card 1: Current Cycle (Day 42) */}
        <div className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-7 border border-purple-200/80 shadow-soft-lg flex flex-col justify-between relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-brand-200/30 to-rose-200/20 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-ping" />
                <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
                  Current Cycle
                </span>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 font-semibold border border-purple-200">
                Cycle #{cycles.length} (Active)
              </span>
            </div>

            {/* Big Day Counter */}
            <div className="mt-4">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl sm:text-6xl font-black font-display text-slate-900 tracking-tight">
                  Day {stats.currentCycleDay}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                {stats.currentCycleDay} days since your last recorded period
              </p>
            </div>
          </div>

          {/* Status Badge & Progression */}
          <div className="mt-6 space-y-3">
            <div className="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-200/90 text-amber-900 flex items-center gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <div className="text-xs font-semibold">
                <span>Cycle status: </span>
                <span className="text-amber-950 font-bold">{stats.currentStatusText}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
              <span>Last period start: <strong>{formatDate(stats.lastPeriodStartDate || '', false)}</strong></span>
              <Link to="/tracker" className="text-brand-600 hover:text-brand-800 font-semibold flex items-center gap-0.5">
                <span>Open Calendar</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Card 2: Next Period Estimate (Uncertainty-Aware Window) */}
        <div className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-7 border border-purple-200/80 shadow-soft-lg flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-rose-200/30 to-brand-200/20 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-800 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-brand-600" />
                <span>Next Period Estimate</span>
              </span>
              <ConfidenceBadge confidence={prediction.confidence} size="md" />
            </div>

            {prediction.confidence !== 'insufficient' ? (
              <div className="mt-4">
                <div className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
                  {predictionWindowString}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {prediction.explanation}
                </p>
              </div>
            ) : (
              <div className="mt-4">
                <div className="text-2xl font-bold font-display text-slate-800">
                  Building Your Pattern
                </div>
                <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                  Log a few more cycles to create a more meaningful statistical estimate.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-purple-100 flex items-center justify-between flex-wrap gap-2 text-xs">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Info className="w-3.5 h-3.5 text-slate-400" />
              <span>Statistical window based on {stats.totalCompletedCycles} logged cycles</span>
            </div>
            <Link
              to="/prediction"
              className="text-brand-600 hover:text-brand-800 font-semibold flex items-center gap-1"
            >
              <span>Algorithm Breakdown</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* 6 Key Statistics Cards Grid (Real calculated values) */}
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Cycle Pattern Statistics
          </h3>
          <span className="text-xs text-slate-400">Dynamically computed from user logs</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {/* 1. Last Period */}
          <StatCard
            title="Last Period"
            value={stats.lastPeriodStartDate ? formatDate(stats.lastPeriodStartDate, false) : 'None'}
            subtitle={stats.lastPeriodEndDate ? `Ended ${formatDate(stats.lastPeriodEndDate, false)}` : 'No end date'}
            icon={Droplet}
            iconBg="bg-rose-50 text-rose-600"
          />

          {/* 2. Current Cycle Length */}
          <StatCard
            title="Current Length"
            value={stats.currentCycleLength}
            unit="days"
            subtitle="Elapsed in this cycle"
            badge={{
              text: stats.currentCycleDay > stats.medianLength ? 'Extended' : 'In Phase',
              variant: stats.currentCycleDay > stats.medianLength ? 'amber' : 'brand'
            }}
            icon={Clock}
            iconBg="bg-brand-50 text-brand-600"
          />

          {/* 3. Average Cycle Length */}
          <StatCard
            title="Average Length"
            value={stats.averageLength || '--'}
            unit={stats.averageLength ? 'days' : ''}
            subtitle={`Across ${stats.totalCompletedCycles} cycles`}
            icon={TrendingUp}
            iconBg="bg-purple-50 text-purple-600"
          />

          {/* 4. Shortest Cycle */}
          <StatCard
            title="Shortest Cycle"
            value={stats.minLength || '--'}
            unit={stats.minLength ? 'days' : ''}
            subtitle="Observed minimum"
            icon={Calendar}
            iconBg="bg-emerald-50 text-emerald-600"
          />

          {/* 5. Longest Cycle */}
          <StatCard
            title="Longest Cycle"
            value={stats.maxLength || '--'}
            unit={stats.maxLength ? 'days' : ''}
            subtitle="Observed maximum"
            icon={Calendar}
            iconBg="bg-amber-50 text-amber-700"
          />

          {/* 6. Cycle Variability */}
          <StatCard
            title="Variability"
            value={stats.variabilityLevel === 'Highly Variable' ? 'High' : stats.variabilityLevel === 'Mildly Variable' ? 'Mild' : stats.variabilityLevel}
            subtitle={`Spread ±${stats.iqr || stats.stdDev} days`}
            badge={{
              text: stats.variabilityLevel,
              variant: stats.variabilityLevel === 'Highly Variable' ? 'rose' : 'sage'
            }}
            icon={Activity}
            iconBg="bg-rose-50 text-rose-600"
          />
        </div>
      </div>

      {/* Two-Column Middle Section: Recent Historical Cycles + Recent Symptom Clusters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Historical Cycle Progression Strip */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 shadow-soft border border-purple-100/70 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-base font-bold font-display text-slate-900">
                  Recorded Cycle History
                </h4>
                <p className="text-xs text-slate-500">
                  Visual sequence of completed cycle lengths
                </p>
              </div>
              <Link
                to="/history"
                className="text-xs font-semibold text-brand-600 hover:text-brand-800 flex items-center gap-1"
              >
                <span>View Full Table</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Cycle bars / pills */}
            {completedCycles.length > 0 ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  {completedCycles.map((c) => (
                    <div
                      key={c.id}
                      className={`p-3 rounded-2xl border text-center min-w-[78px] transition-all flex flex-col justify-between ${
                        c.isOutlier
                          ? 'border-rose-300 bg-rose-50/80 text-rose-900'
                          : 'border-slate-200 bg-white text-slate-800'
                      }`}
                    >
                      <span className="text-[10px] font-bold text-slate-400 block uppercase">
                        C#{c.cycleNumber}
                      </span>
                      <span className="text-lg font-extrabold font-display my-1 block">
                        {c.cycleLength}d
                      </span>
                      <span className="text-[10px] font-semibold text-slate-500 capitalize truncate">
                        {c.flow}
                      </span>
                    </div>
                  ))}

                  {/* Current Active Cycle Marker */}
                  <div className="p-3 rounded-2xl border border-dashed border-brand-400 bg-brand-50/70 text-brand-900 text-center min-w-[85px] flex flex-col justify-between">
                    <span className="text-[10px] font-bold text-brand-600 block uppercase">
                      Current
                    </span>
                    <span className="text-lg font-black font-display my-1 text-brand-700">
                      {stats.currentCycleDay}d
                    </span>
                    <span className="text-[10px] font-bold text-amber-700">
                      Active
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-purple-50/50 rounded-xl border border-purple-100 flex items-center justify-between text-xs text-slate-600">
                  <span>Median Length: <strong>{stats.medianLength} days</strong></span>
                  <span>Range: <strong>{stats.minLength} – {stats.maxLength} days</strong></span>
                  <span className="font-semibold text-rose-700">{stats.variabilityLevel}</span>
                </div>
              </div>
            ) : (
              <div className="py-6 text-center text-xs text-slate-400">
                No completed cycles logged yet.
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
            <span>Pattern: <strong>{stats.variabilityLevel}</strong></span>
            <span className="italic">“We don&apos;t force your cycle into a calendar.”</span>
          </div>
        </div>

        {/* Right: Top Logged Symptoms & Doctor Prompt */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 shadow-soft border border-purple-100/70 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-base font-bold font-display text-slate-900">
                  Symptom Highlights
                </h4>
                <p className="text-xs text-slate-500">
                  Observed pattern in your logged data
                </p>
              </div>
              <Link
                to="/symptoms"
                className="text-xs font-semibold text-brand-600 hover:text-brand-800 flex items-center gap-1"
              >
                <span>Symptom Hub</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Symptoms list */}
            {symptoms.length > 0 ? (
              <div className="space-y-2">
                {symptoms.slice(0, 3).map((sym) => (
                  <div
                    key={sym.id}
                    className="p-3 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-xl bg-purple-50 text-brand-600 flex items-center justify-center text-xs font-bold">
                        ⚡
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">
                          {SYMPTOM_LABELS[sym.type] || sym.type}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          Logged on {formatDate(sym.date, false)}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded-full capitalize font-semibold bg-brand-50 text-brand-800 border border-brand-100">
                      {sym.severity}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic py-4">No recent symptoms logged.</p>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={openReportModal}
              className="w-full py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 shadow-sm"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Generate Provider Health Summary</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
