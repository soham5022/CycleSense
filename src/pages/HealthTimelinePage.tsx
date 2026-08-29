import React, { useState } from 'react';
import { useCycle } from '../context/CycleContext';
import {
  Clock,
  Droplet,
  Activity,
  Calendar,
  FileDown,
  Filter,
  StickyNote
} from 'lucide-react';
import { formatDate } from '../services/cycleAnalytics';
import { SYMPTOM_LABELS } from '../services/insightsEngine';

interface TimelineEvent {
  id: string;
  date: string;
  type: 'period_start' | 'period_end' | 'symptom' | 'cycle_milestone';
  title: string;
  description: string;
  badge?: string;
  badgeColor?: string;
  icon: any;
  iconBg: string;
  notes?: string;
}

export const HealthTimelinePage: React.FC = () => {
  const { periods, symptoms, cycles, openReportModal, openPeriodModal, openSymptomModal } = useCycle();
  const [filterType, setFilterType] = useState<string>('all');

  // Build unified chronological timeline stream
  const timelineEvents: TimelineEvent[] = [];

  // Add periods
  periods.forEach((p) => {
    timelineEvents.push({
      id: `ev-p-start-${p.id}`,
      date: p.startDate,
      type: 'period_start',
      title: 'Period Started (Menses)',
      description: `Flow intensity: ${p.flow}. Bleeding onset recorded.`,
      badge: `${p.flow.toUpperCase()} FLOW`,
      badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
      icon: Droplet,
      iconBg: 'bg-rose-500 text-white',
      notes: p.notes,
    });

    timelineEvents.push({
      id: `ev-p-end-${p.id}`,
      date: p.endDate,
      type: 'period_end',
      title: 'Period Ended',
      description: `Bleeding concluded after cycle days.`,
      badge: 'END OF MENSES',
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
      icon: Calendar,
      iconBg: 'bg-brand-500 text-white',
    });
  });

  // Add completed cycle milestones
  cycles.forEach((c) => {
    if (!c.isCurrent) {
      timelineEvents.push({
        id: `ev-cycle-${c.id}`,
        date: c.endDate,
        type: 'cycle_milestone',
        title: `Cycle #${c.cycleNumber} Completed`,
        description: `Full cycle interval: ${c.cycleLength} days (Period bleeding: ${c.periodLength} days).`,
        badge: `${c.cycleLength} DAYS TOTAL`,
        badgeColor: c.isOutlier
          ? 'bg-rose-100 text-rose-800 border-rose-300'
          : 'bg-emerald-100 text-emerald-800 border-emerald-200',
        icon: Clock,
        iconBg: c.isOutlier ? 'bg-rose-600 text-white' : 'bg-slate-800 text-white',
        notes: c.isOutlier ? 'Extended interval variation observed in this cycle.' : undefined,
      });
    }
  });

  // Add symptoms
  symptoms.forEach((s) => {
    timelineEvents.push({
      id: `ev-sym-${s.id}`,
      date: s.date,
      type: 'symptom',
      title: `Logged Symptom: ${SYMPTOM_LABELS[s.type] || s.type}`,
      description: `Reported with ${s.severity} severity.`,
      badge: `${s.severity.toUpperCase()} SEVERITY`,
      badgeColor: s.severity === 'severe'
        ? 'bg-rose-100 text-rose-800 border-rose-200'
        : 'bg-amber-100 text-amber-800 border-amber-200',
      icon: Activity,
      iconBg: 'bg-brand-600 text-white',
      notes: s.notes,
    });
  });

  // Sort descending (newest first)
  timelineEvents.sort((a, b) => b.date.localeCompare(a.date));

  const filteredEvents = filterType === 'all'
    ? timelineEvents
    : timelineEvents.filter(e => e.type === filterType);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              Health Timeline & Records
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200 font-semibold">
              {timelineEvents.length} Events Tracked
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Chronological log stream of periods, symptoms, cycle transitions, and clinical notes
          </p>
        </div>

        {/* Action Button: Export Clinical Report */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={openReportModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-soft hover:shadow-soft-lg transition-all"
          >
            <FileDown className="w-4 h-4" />
            <span>Export Cycle Report (PDF)</span>
          </button>
        </div>
      </div>

      {/* Clinical Sharing Banner */}
      <div className="p-5 rounded-3xl bg-gradient-to-r from-brand-50/80 via-white to-purple-50/60 border border-purple-200/80 shadow-soft flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
            📋
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Preparing for a Doctor&apos;s Appointment?
            </h3>
            <p className="text-xs text-slate-600">
              Download a structured, clinical-ready health report summarizing your cycle intervals and symptom trends.
            </p>
          </div>
        </div>

        <button
          onClick={openReportModal}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
        >
          View & Print Report
        </button>
      </div>

      {/* Filter Bar */}
      <div className="glass-card rounded-2xl p-3 border border-purple-100 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-3.5 h-3.5 text-slate-400 ml-1" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-2">Filter Stream:</span>
          {[
            { id: 'all', label: `All Events (${timelineEvents.length})` },
            { id: 'period_start', label: 'Periods' },
            { id: 'cycle_milestone', label: 'Cycle Milestones' },
            { id: 'symptom', label: 'Symptoms' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                filterType === tab.id
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-purple-50 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => openPeriodModal()}
            className="text-xs font-semibold text-brand-600 hover:underline"
          >
            + Add Period
          </button>
          <span className="text-slate-300">•</span>
          <button
            onClick={() => openSymptomModal()}
            className="text-xs font-semibold text-brand-600 hover:underline"
          >
            + Add Symptom
          </button>
        </div>
      </div>

      {/* Vertical Chronological Timeline Feed */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-purple-100/80 shadow-soft">
        <div className="relative border-l-2 border-purple-200 ml-4 sm:ml-6 space-y-8 pl-6 sm:pl-8">
          {filteredEvents.map((event) => {
            const Icon = event.icon;
            return (
              <div key={event.id} className="relative group">
                {/* Timeline node icon */}
                <div
                  className={`absolute -left-[35px] sm:-left-[43px] top-0 w-8 h-8 rounded-full ${event.iconBg} flex items-center justify-center shadow-soft ring-4 ring-white`}
                >
                  <Icon className="w-4 h-4" />
                </div>

                {/* Event Card */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-soft transition-all space-y-2">
                  <div className="flex items-start justify-between flex-wrap gap-2">
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 block uppercase tracking-wider">
                        {formatDate(event.date, true)}
                      </span>
                      <h4 className="text-sm sm:text-base font-bold font-display text-slate-900 mt-0.5">
                        {event.title}
                      </h4>
                    </div>

                    {event.badge && (
                      <span
                        className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold border ${event.badgeColor}`}
                      >
                        {event.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {event.description}
                  </p>

                  {event.notes && (
                    <div className="mt-2 p-3 bg-purple-50/40 rounded-xl border border-purple-100 text-xs text-slate-700 italic flex items-start gap-2">
                      <StickyNote className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5" />
                      <span>&quot;{event.notes}&quot;</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {filteredEvents.length === 0 && (
            <div className="py-8 text-center text-xs text-slate-400">
              No timeline events match the selected filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
