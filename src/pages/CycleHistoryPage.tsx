import React, { useState } from 'react';
import { useCycle } from '../context/CycleContext';
import {
  TrendingUp,
  Download,
  Plus
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine
} from 'recharts';
import { formatDate } from '../services/cycleAnalytics';
import { SYMPTOM_LABELS } from '../services/insightsEngine';

export const CycleHistoryPage: React.FC = () => {
  const { cycles, stats, openPeriodModal, openReportModal } = useCycle();
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');

  // Prepare chart data
  const chartData = cycles.map((c) => ({
    name: c.isCurrent ? 'Current' : `C#${c.cycleNumber}`,
    cycleNum: c.cycleNumber,
    length: c.cycleLength,
    startDate: formatDate(c.startDate, false),
    isCurrent: c.isCurrent,
    isOutlier: c.isOutlier,
    flow: c.flow,
  }));

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              Cycle History & Analytics
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200 font-semibold">
              {stats.totalCompletedCycles} Logged Cycles
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Calculated longitudinal cycle metrics, trendlines, and interval distributions
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={openReportModal}
            className="px-3.5 py-2 rounded-xl bg-white border border-purple-200 hover:bg-brand-50 text-xs font-semibold text-slate-700 shadow-sm transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-brand-600" />
            <span>Export Clinical PDF</span>
          </button>
          <button
            onClick={() => openPeriodModal()}
            className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-soft transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Historical Period</span>
          </button>
        </div>
      </div>

      {/* Statistical Summary Row (Real calculated values) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-soft">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Average (Mean)
          </span>
          <div className="mt-1 text-2xl font-bold font-display text-slate-900">
            {stats.averageLength || '--'} <span className="text-xs font-normal text-slate-500">days</span>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 block">Sum of all cycles / N</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-soft">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Median Length
          </span>
          <div className="mt-1 text-2xl font-bold font-display text-brand-700">
            {stats.medianLength || '--'} <span className="text-xs font-normal text-slate-500">days</span>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 block">Outlier-resistant center</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-soft">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Shortest Cycle
          </span>
          <div className="mt-1 text-2xl font-bold font-display text-emerald-700">
            {stats.minLength || '--'} <span className="text-xs font-normal text-slate-500">days</span>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 block">Minimum recorded</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-soft">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Longest Cycle
          </span>
          <div className="mt-1 text-2xl font-bold font-display text-rose-700">
            {stats.maxLength || '--'} <span className="text-xs font-normal text-slate-500">days</span>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 block">Maximum recorded</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-soft">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Std. Deviation (σ)
          </span>
          <div className="mt-1 text-2xl font-bold font-display text-slate-900">
            ±{stats.stdDev || '--'} <span className="text-xs font-normal text-slate-500">days</span>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 block">Dispersion from mean</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-soft">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Variability Rating
          </span>
          <div className="mt-1 text-sm font-bold text-rose-700">
            {stats.variabilityLevel}
          </div>
          <span className="text-[10px] text-slate-400 mt-1 block">IQR: ±{stats.iqr} days</span>
        </div>
      </div>

      {/* Interactive Recharts Visualization Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-7 border border-purple-100/80 shadow-soft">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div>
            <h3 className="text-lg font-bold font-display text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-brand-600" />
              <span>Cycle Length Over Time</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Historical progression with calculated average ({stats.averageLength}d) and median ({stats.medianLength}d) reference lines
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
            <button
              onClick={() => setChartType('line')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                chartType === 'line' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Trend Area
            </button>
            <button
              onClick={() => setChartType('bar')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                chartType === 'bar' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Bar Spread
            </button>
          </div>
        </div>

        {/* Recharts Container */}
        <div className="h-72 w-full">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'line' ? (
                <AreaChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="cycleGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8E67F6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#8E67F6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f0f7" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} domain={['dataMin - 5', 'dataMax + 5']} unit="d" />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-900 text-white p-3 rounded-2xl text-xs shadow-xl border border-slate-700">
                            <p className="font-bold text-sm text-purple-300">
                              {data.isCurrent ? 'Current Active Cycle' : `Cycle #${data.cycleNum}`}
                            </p>
                            <p className="mt-1">
                              Duration: <strong className="text-white text-base">{data.length} days</strong>
                            </p>
                            <p className="text-slate-400">Start Date: {data.startDate}</p>
                            <p className="text-slate-400 capitalize">Flow: {data.flow}</p>
                            {data.isOutlier && (
                              <p className="text-rose-400 font-semibold mt-1">⚠️ Extended cycle variation</p>
                            )}
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  {stats.medianLength > 0 && (
                    <ReferenceLine
                      y={stats.medianLength}
                      stroke="#8E67F6"
                      strokeDasharray="4 4"
                      label={{ value: `Median: ${stats.medianLength}d`, fill: '#7547E8', fontSize: 10, position: 'right' }}
                    />
                  )}
                  {stats.averageLength > 0 && (
                    <ReferenceLine
                      y={stats.averageLength}
                      stroke="#4E878C"
                      strokeDasharray="2 2"
                      label={{ value: `Avg: ${stats.averageLength}d`, fill: '#4E878C', fontSize: 10, position: 'insideTopLeft' }}
                    />
                  )}
                  <Area
                    type="monotone"
                    dataKey="length"
                    stroke="#7547E8"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#cycleGradient)"
                  />
                </AreaChart>
              ) : (
                <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f0f7" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 'dataMax + 10']} unit="d" />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-900 text-white p-3 rounded-2xl text-xs shadow-xl border border-slate-700">
                            <p className="font-bold text-sm text-purple-300">
                              {data.isCurrent ? 'Current Active Cycle' : `Cycle #${data.cycleNum}`}
                            </p>
                            <p className="mt-1">
                              Duration: <strong className="text-white text-base">{data.length} days</strong>
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar
                    dataKey="length"
                    fill="#8E67F6"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              )}
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-xs text-slate-400">
              Not enough data to render trendline. Log at least one period.
            </div>
          )}
        </div>
      </div>

      {/* Detailed Chronological Cycles Table */}
      <div className="glass-card rounded-3xl p-6 sm:p-7 border border-purple-100/80 shadow-soft">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div>
            <h3 className="text-lg font-bold font-display text-slate-900">
              Historical Cycles Registry
            </h3>
            <p className="text-xs text-slate-500">
              Every recorded cycle with start, end, duration, flow, and symptoms
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-purple-100 text-slate-500 uppercase tracking-wider font-bold">
                <th className="py-3 px-4">Cycle</th>
                <th className="py-3 px-4">Start Date</th>
                <th className="py-3 px-4">End Date</th>
                <th className="py-3 px-4">Cycle Length</th>
                <th className="py-3 px-4">Bleeding Days</th>
                <th className="py-3 px-4">Flow</th>
                <th className="py-3 px-4">Top Symptoms</th>
                <th className="py-3 px-4">Deviation from Median</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {cycles.map((c) => {
                const diffFromMedian = stats.medianLength > 0 ? c.cycleLength - stats.medianLength : 0;
                return (
                  <tr
                    key={c.id}
                    className={`hover:bg-purple-50/40 transition-colors ${
                      c.isCurrent ? 'bg-brand-50/50 font-semibold' : ''
                    }`}
                  >
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {c.isCurrent ? (
                        <span className="inline-flex items-center gap-1.5 text-brand-700 bg-brand-100/70 px-2 py-0.5 rounded-md">
                          <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                          Current (Active)
                        </span>
                      ) : (
                        `Cycle ${c.cycleNumber}`
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">{formatDate(c.startDate, true)}</td>
                    <td className="py-3.5 px-4 text-slate-700">
                      {c.isCurrent ? <span className="text-slate-400 italic">Ongoing (Day {c.cycleLength})</span> : formatDate(c.endDate, true)}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm">{c.cycleLength} days</span>
                        {c.isOutlier && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-semibold">
                            Outlier (61d)
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">{c.periodLength} days</td>
                    <td className="py-3.5 px-4">
                      <span className="capitalize px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium">
                        {c.flow}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1 flex-wrap max-w-xs">
                        {c.primarySymptoms && c.primarySymptoms.length > 0 ? (
                          c.primarySymptoms.slice(0, 3).map((sym, sIdx) => (
                            <span
                              key={sIdx}
                              className="text-[10px] px-2 py-0.5 rounded-md bg-purple-50 text-brand-800 border border-purple-100"
                            >
                              {SYMPTOM_LABELS[sym] || sym}
                            </span>
                          ))
                        ) : (
                          <span className="text-slate-400 italic">None logged</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono">
                      {diffFromMedian === 0 ? (
                        <span className="text-slate-400">0d</span>
                      ) : diffFromMedian > 0 ? (
                        <span className="text-amber-700 font-semibold">+{diffFromMedian}d vs median</span>
                      ) : (
                        <span className="text-emerald-700 font-semibold">{diffFromMedian}d vs median</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
