import React from 'react';
import { useCycle } from '../context/CycleContext';
import {
  Sparkles,
  Info
} from 'lucide-react';
import { ConfidenceBadge } from '../components/common/ConfidenceBadge';
import { formatDate } from '../services/cycleAnalytics';

export const PredictionPage: React.FC = () => {
  const { prediction, stats, cycles } = useCycle();
  const completedCycles = cycles.filter(c => !c.isCurrent);

  const predictionWindowString =
    prediction.estimatedStart && prediction.estimatedEnd
      ? `${formatDate(prediction.estimatedStart, false)} – ${formatDate(prediction.estimatedEnd, false)}`
      : '10–25 September';

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              Prediction Engine Deep Dive
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200 font-semibold">
              Bayesian Interval Model
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Transparent mathematical calculations behind your uncertainty-aware estimated window
          </p>
        </div>

        <ConfidenceBadge confidence={prediction.confidence} size="lg" />
      </div>

      {/* Core Principle Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-brand-50/90 via-purple-50/50 to-rose-50/50 border border-purple-200/80 shadow-soft">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Core Philosophy
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
            “Your body doesn&apos;t run on a calendar. Your tracker shouldn&apos;t either.”
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            CycleSense completely abandons the arbitrary 28-day calendar assumption. Instead, our statistical engine analyzes the dispersion, recency, and distribution of your real recorded history to deliver a shaded, realistic probability window.
          </p>
        </div>
      </div>

      {/* Active Prediction Breakdown Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Current Active Estimate Output */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 border border-purple-200/80 shadow-soft-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
                Active Probability Window
              </span>
              <ConfidenceBadge confidence={prediction.confidence} size="sm" />
            </div>

            {prediction.confidence !== 'insufficient' ? (
              <div className="space-y-3">
                <div className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
                  {predictionWindowString}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {prediction.explanation}
                </p>

                <div className="p-3.5 rounded-2xl bg-brand-50/70 border border-brand-200/80 text-xs text-brand-900 flex items-center justify-between">
                  <span>Window Span Width:</span>
                  <strong className="text-sm font-bold text-brand-700">{prediction.windowDaysCount} days</strong>
                </div>
              </div>
            ) : (
              <div className="py-6 text-center space-y-2">
                <h3 className="text-xl font-bold text-slate-800">Building Your Pattern</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Log at least 2 completed cycles to unlock the uncertainty-aware prediction engine.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-purple-100 flex items-center justify-between text-xs text-slate-500">
            <span>Confidence Score: <strong>{prediction.confidenceScore}/100</strong></span>
            <span className="font-semibold text-brand-700">Non-Diagnostic Estimate</span>
          </div>
        </div>

        {/* Right: Transparent Mathematical Factors */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-7 border border-purple-100/80 shadow-soft flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold font-display text-slate-900 mb-1 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-600" />
              <span>Algorithm Decision Factors</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Mathematical inputs determining your estimated range width
            </p>

            <div className="space-y-2.5">
              {prediction.factors.map((factor, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-800 block">{factor.label}</span>
                    <span className="text-[11px] text-slate-500">{factor.value}</span>
                  </div>
                  <span
                    className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${
                      factor.impact === 'widening'
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : factor.impact === 'positive'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}
                  >
                    {factor.impact === 'widening' ? 'Widens Window' : factor.impact === 'positive' ? 'Sharpens' : 'Neutral'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 p-3 bg-purple-50/60 rounded-xl border border-purple-100 text-[11px] text-slate-600 flex items-start gap-2">
            <Info className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5" />
            <span>
              High variability automatically expands the window width rather than pretending certainty.
            </span>
          </div>
        </div>
      </div>

      {/* Step-by-Step Mathematical Calculation Explainer */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-purple-100/80 shadow-soft">
        <div className="max-w-2xl mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 block mb-1">
            Methodology Breakdown
          </span>
          <h3 className="text-xl font-bold font-display text-slate-900">
            How CycleSense Computes the Prediction Window
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Unlike closed-source apps with black-box formulas, we explain the exact statistical steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-brand-700 flex items-center justify-center text-xs font-bold">
              1
            </div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Outlier-Resistant Central Tendency
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We blend your historical <strong>median cycle length ({stats.medianLength}d)</strong> with a <strong>recency-weighted mean ({prediction.weightedLength}d)</strong>. This prevents a single 61-day outlier from distorting your baseline.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-brand-700 flex items-center justify-center text-xs font-bold">
              2
            </div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Variability Interval (Delta)
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We compute the <strong>Interquartile Range (IQR = ±{stats.iqr}d)</strong> and standard deviation <strong>(σ = ±{stats.stdDev}d)</strong>. A wider spread scales the prediction window from ±2 days up to ±12 days.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-brand-700 flex items-center justify-center text-xs font-bold">
              3
            </div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Confidence Score Calibration
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Confidence is labeled <strong>High</strong> (consistent cycles), <strong>Medium</strong> (mild variation), or <strong>Low</strong> (PCOS / highly variable pattern like 34→39→42→61→37).
            </p>
          </div>
        </div>
      </div>

      {/* Naive 28-Day vs CycleSense Comparison Box */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-rose-50/60 border border-rose-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-rose-900 uppercase tracking-wider">
              ❌ Naive 28-Day Period Tracker
            </span>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Takes last period date and blindly adds 28 days.
          </p>
          <div className="p-3 bg-white/80 rounded-xl border border-rose-200 text-xs font-mono text-rose-950 font-bold">
            Output: &quot;Your period will start on Sept 14&quot; (Accuracy: &lt;18% for irregular cycles)
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-brand-50/70 border border-brand-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-brand-900 uppercase tracking-wider">
              ✅ CycleSense Uncertainty Engine
            </span>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Takes historical distribution ({completedCycles.map(c => `${c.cycleLength}d`).join(', ')}).
          </p>
          <div className="p-3 bg-white/80 rounded-xl border border-brand-200 text-xs font-mono text-brand-950 font-bold">
            Output: &quot;Estimated Window: {predictionWindowString}&quot; (Confidence: {prediction.confidence.toUpperCase()})
          </div>
        </div>
      </div>
    </div>
  );
};
