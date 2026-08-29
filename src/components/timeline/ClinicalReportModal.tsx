import React from 'react';
import { useCycle } from '../../context/CycleContext';
import { Modal } from '../common/Modal';
import { generateClinicalReportData } from '../../services/reportGenerator';
import { formatDate } from '../../services/cycleAnalytics';
import { 
  Printer, 
  Copy, 
  Check, 
  ShieldCheck, 
  Stethoscope, 
  Calendar, 
  Activity, 
  Sparkles 
} from 'lucide-react';

export const ClinicalReportModal: React.FC = () => {
  const { isReportModalOpen, closeReportModal, user, periods, symptoms } = useCycle();
  const [copied, setCopied] = React.useState(false);

  const report = React.useMemo(() => {
    return generateClinicalReportData(user, periods, symptoms);
  }, [user, periods, symptoms]);

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = () => {
    const textSummary = `
CYCLESENSE HEALTH SUMMARY REPORT
Generated: ${report.generatedDate}
Patient: ${report.user.name} (Age Group: ${report.user.ageGroup.replace('_', '–')})

CYCLE SUMMARY STATISTICS:
• Total Recorded Cycles: ${report.stats.totalCompletedCycles}
• Cycle Length Range: ${report.stats.minLength} to ${report.stats.maxLength} days
• Median Cycle Length: ${report.stats.medianLength} days
• Average (Mean) Cycle Length: ${report.stats.averageLength} days
• Standard Deviation: ±${report.stats.stdDev} days
• Interquartile Range (IQR): ±${report.stats.iqr} days
• Variability Assessment: ${report.stats.variabilityLevel}
• Current Cycle Day: Day ${report.stats.currentCycleDay}

RECORDED CYCLES:
${report.cycles
  .filter(c => !c.isCurrent)
  .map(c => `Cycle #${c.cycleNumber}: ${formatDate(c.startDate, false)} to ${formatDate(c.endDate, false)} (${c.cycleLength} days) - Flow: ${c.flow}`)
  .join('\n')}

FREQUENT REPORTED SYMPTOMS:
${report.symptomSummary.map(s => `• ${s.name}: ${s.count} logs (${s.percentage}%)`).join('\n')}

CLINICAL OBSERVATIONS:
${report.clinicalObservations.join('\n\n')}
    `.trim();

    navigator.clipboard.writeText(textSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <Modal
      isOpen={isReportModalOpen}
      onClose={closeReportModal}
      title="Clinical Menstrual Health Summary"
      subtitle="Structured historical report for your healthcare provider / OB-GYN"
      maxWidth="4xl"
    >
      <div className="space-y-6 text-slate-800">
        {/* Action Header Buttons */}
        <div className="no-print flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
              <Stethoscope className="w-3.5 h-3.5 text-emerald-600" />
              <span>Provider-Ready Format</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-500" />}
              <span>{copied ? 'Copied Summary' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-soft transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="print-content bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-start justify-between border-b border-slate-200 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-600" />
                <h2 className="text-xl font-bold font-display text-slate-950">
                  CycleSense Health Summary
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Objective Longitudinal Menstrual Cycle & Symptom Record
              </p>
            </div>
            <div className="text-right text-xs text-slate-600">
              <p className="font-semibold text-slate-900">Generated: {report.generatedDate}</p>
              <p className="text-slate-400 text-[11px]">Confidential Medical Context</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs">
            <div>
              <span className="text-slate-400 font-semibold uppercase text-[10px] block">Patient Name</span>
              <span className="font-bold text-slate-900 text-sm">{report.user.name}</span>
            </div>
            <div>
              <span className="text-slate-400 font-semibold uppercase text-[10px] block">Age Group</span>
              <span className="font-semibold text-slate-800">{report.user.ageGroup.replace('_', '–')}</span>
            </div>
            <div>
              <span className="text-slate-400 font-semibold uppercase text-[10px] block">Cycles Analyzed</span>
              <span className="font-bold text-brand-700 text-sm">{report.stats.totalCompletedCycles} Cycles</span>
            </div>
            <div>
              <span className="text-slate-400 font-semibold uppercase text-[10px] block">Current Day</span>
              <span className="font-bold text-slate-900 text-sm">Day {report.stats.currentCycleDay}</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-brand-600" />
              <span>Statistical Cycle Interval Metrics</span>
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
              <div className="p-3 rounded-xl border border-slate-200 bg-white">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Median</span>
                <span className="text-lg font-bold text-slate-900 font-display">{report.stats.medianLength}d</span>
              </div>
              <div className="p-3 rounded-xl border border-slate-200 bg-white">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Mean (Avg)</span>
                <span className="text-lg font-bold text-slate-900 font-display">{report.stats.averageLength}d</span>
              </div>
              <div className="p-3 rounded-xl border border-slate-200 bg-white">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Shortest</span>
                <span className="text-lg font-bold text-slate-900 font-display">{report.stats.minLength}d</span>
              </div>
              <div className="p-3 rounded-xl border border-slate-200 bg-white">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Longest</span>
                <span className="text-lg font-bold text-slate-900 font-display">{report.stats.maxLength}d</span>
              </div>
              <div className="p-3 rounded-xl border border-slate-200 bg-white">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Std Dev</span>
                <span className="text-lg font-bold text-slate-900 font-display">±{report.stats.stdDev}d</span>
              </div>
              <div className="p-3 rounded-xl border border-slate-200 bg-white">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Variability</span>
                <span className="text-xs font-bold text-rose-700 block mt-1">{report.stats.variabilityLevel}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-brand-600" />
              <span>Recorded Cycle Chronology</span>
            </h4>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                    <th className="p-2.5 font-bold">Cycle</th>
                    <th className="p-2.5 font-bold">Start Date</th>
                    <th className="p-2.5 font-bold">End Date</th>
                    <th className="p-2.5 font-bold">Length</th>
                    <th className="p-2.5 font-bold">Bleeding Duration</th>
                    <th className="p-2.5 font-bold">Flow</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {report.cycles.map((c) => (
                    <tr key={c.id} className={c.isCurrent ? 'bg-purple-50/40 font-semibold' : ''}>
                      <td className="p-2.5">
                        {c.isCurrent ? (
                          <span className="inline-flex items-center gap-1 text-brand-700">
                            Current (Active)
                          </span>
                        ) : (
                          `Cycle ${c.cycleNumber}`
                        )}
                      </td>
                      <td className="p-2.5">{formatDate(c.startDate, true)}</td>
                      <td className="p-2.5">{c.isCurrent ? 'Ongoing' : formatDate(c.endDate, true)}</td>
                      <td className="p-2.5 font-bold">
                        {c.cycleLength} days
                        {c.isOutlier && (
                          <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                            Extended
                          </span>
                        )}
                      </td>
                      <td className="p-2.5">{c.periodLength} days</td>
                      <td className="p-2.5 capitalize">{c.flow}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {report.symptomSummary.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-brand-600" />
                <span>Reported Symptom Frequency</span>
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {report.symptomSummary.map((s, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">{s.name}</span>
                    <span className="text-xs text-slate-600 font-mono bg-white px-2 py-0.5 rounded border border-slate-200">
                      {s.count} logs ({s.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2.5 pt-3 border-t border-slate-200">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Objective Observations & Boundaries</span>
            </h4>

            <div className="space-y-2 text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
              {report.clinicalObservations.map((obs, idx) => (
                <p key={idx} className="flex items-start gap-2">
                  <span className="text-brand-600 font-bold">•</span>
                  <span>{obs}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="border-t border-dashed border-slate-300 pt-4 print-only">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-4">
              Healthcare Provider Notes / Treatment Plan:
            </p>
            <div className="h-20 border border-slate-200 rounded-xl bg-slate-50/40" />
          </div>
        </div>
      </div>
    </Modal>
  );
};
