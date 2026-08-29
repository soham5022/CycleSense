import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCycle } from '../context/CycleContext';
import {
  Sparkles,
  ArrowRight,
  Shield,
  Calendar,
  Activity,
  Target,
  Clock,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { ConfidenceBadge } from '../components/common/ConfidenceBadge';
import { formatDate } from '../services/cycleAnalytics';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { loadPreset, prediction } = useCycle();

  const startDemo = (presetId = 'preset-pcos') => {
    loadPreset(presetId);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen subtle-mesh flex flex-col justify-between">
      {/* Top Hero Section */}
      <section className="pt-8 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Top Tagline Pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-200/80 shadow-soft text-brand-800 text-xs font-semibold animate-pulse-subtle">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            <span>Built for PCOS, PCOD & Irregular Menstrual Cycles</span>
          </div>
        </div>

        {/* Hero Headlines */}
        <div className="text-center max-w-4xl mx-auto space-y-5">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-display tracking-tight text-slate-900 leading-[1.1]">
            Your body doesn&apos;t run on a calendar.{' '}
            <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-rose-500 bg-clip-text text-transparent block sm:inline">
              Your tracker shouldn&apos;t either.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            Track your cycle, understand your personal pattern, and prepare for what&apos;s next — without pretending your body follows a rigid 28-day schedule.
          </p>

          {/* CTAs */}
          <div className="pt-4 flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
            <Link
              to="/onboarding"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm sm:text-base shadow-soft-lg hover:shadow-soft-xl hover:scale-[1.02] transition-all"
            >
              <span>Start Tracking</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={() => startDemo('preset-pcos')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white hover:bg-purple-50 text-slate-800 font-bold text-sm sm:text-base border border-purple-200 shadow-soft hover:shadow-soft-lg transition-all"
            >
              <Sparkles className="w-4 h-4 text-brand-600" />
              <span>Explore Live Demo (Day 42)</span>
            </button>
          </div>

          <p className="text-xs text-slate-400 font-medium">
            Free to use • Private & Local Data • Uncertainty-Aware Intelligence
          </p>
        </div>

        {/* Hero Interactive Dashboard Mockup */}
        <div className="mt-12 sm:mt-16 max-w-5xl mx-auto relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-300 via-purple-300 to-rose-300 rounded-3xl blur-xl opacity-30 animate-pulse-subtle" />

          <div className="relative glass-card rounded-3xl p-6 sm:p-8 shadow-soft-xl border border-white/80 overflow-hidden">
            <div className="flex items-center justify-between pb-6 border-b border-slate-100 flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-rose-400 flex items-center justify-center text-white font-bold shadow-soft">
                  🌸
                </div>
                <div>
                  <h3 className="text-lg font-bold font-display text-slate-900">
                    Good morning, Ananya 👋
                  </h3>
                  <p className="text-xs text-slate-500">
                    Irregular Cycle & PCOS Pattern Recognition Engine
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-semibold">
                  Highly Variable Pattern
                </span>
                <span className="text-xs px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 font-semibold">
                  6 Cycles Tracked
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Card 1: Current Cycle Day 42 */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-brand-50/90 via-white to-purple-50/40 border border-purple-200/80 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
                    Current Cycle
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-ping" />
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold font-display text-slate-900">
                    Day 42
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  42 days since your last recorded period
                </p>
                <div className="mt-4 pt-3 border-t border-purple-100 flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50/80 px-2.5 py-1.5 rounded-xl border border-amber-200">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Cycle status: Longer than your recent pattern</span>
                </div>
              </div>

              {/* Card 2: Prediction Estimate Window */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-50/80 via-white to-rose-50/50 border border-purple-200/80 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
                    Next Period Estimate
                  </span>
                  <ConfidenceBadge confidence="low" size="sm" />
                </div>
                <div className="mt-3">
                  <span className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900">
                    {prediction.estimatedStart && prediction.estimatedEnd
                      ? `${formatDate(prediction.estimatedStart, false)} – ${formatDate(prediction.estimatedEnd, false)}`
                      : '10–25 September'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  “Your cycles vary significantly, so an exact date cannot be reliably predicted.”
                </p>
                <div className="mt-3 text-[11px] text-brand-700 font-semibold flex items-center gap-1">
                  <span>Shaded 15-day adaptive window</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Card 3: Historical Spread */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft md:col-span-2 lg:col-span-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Recorded History
                  </span>
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="mt-3 flex items-center justify-between gap-1 text-xs">
                  <span className="px-2 py-1 bg-slate-100 rounded-lg font-mono font-bold">34d</span>
                  <span>→</span>
                  <span className="px-2 py-1 bg-slate-100 rounded-lg font-mono font-bold">39d</span>
                  <span>→</span>
                  <span className="px-2 py-1 bg-slate-100 rounded-lg font-mono font-bold">42d</span>
                  <span>→</span>
                  <span className="px-2 py-1 bg-rose-100 text-rose-800 rounded-lg font-mono font-bold">61d</span>
                  <span>→</span>
                  <span className="px-2 py-1 bg-slate-100 rounded-lg font-mono font-bold">37d</span>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                  <span>Median: <strong>39 days</strong></span>
                  <span>Spread: <strong>±10.5 days</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Feature Pillars Section */}
      <section className="py-16 sm:py-24 bg-white/70 border-t border-b border-purple-100/80 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-2 block">
              Core Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-slate-900">
              Why CycleSense is fundamentally different
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              Traditional apps force an artificial 28-day regular model. CycleSense learns from your real, dynamic history.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card rounded-3xl p-6 border border-purple-100 hover:border-brand-300 transition-all hover:shadow-soft-lg group">
              <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-display text-slate-900 mb-2">
                1. Track
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Record period start dates, bleeding duration, flow intensity, and multi-dimensional symptoms without judgment.
              </p>
            </div>

            <div className="glass-card rounded-3xl p-6 border border-purple-100 hover:border-brand-300 transition-all hover:shadow-soft-lg group">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-display text-slate-900 mb-2">
                2. Understand
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                See your personal cycle history, standard deviation, interquartile range (IQR), and pre-period symptom clusters.
              </p>
            </div>

            <div className="glass-card rounded-3xl p-6 border border-purple-100 hover:border-brand-300 transition-all hover:shadow-soft-lg group">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-display text-slate-900 mb-2">
                3. Estimate
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Get an uncertainty-aware, shaded future window when enough data exists, paired with transparent confidence scoring.
              </p>
            </div>

            <div className="glass-card rounded-3xl p-6 border border-purple-100 hover:border-brand-300 transition-all hover:shadow-soft-lg group">
              <div className="w-12 h-12 rounded-2xl bg-sage-50 text-sage-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-display text-slate-900 mb-2">
                4. Stay Aware
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Identify significant changes and generate structured clinical reports when discussing symptoms with a doctor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Visualizer */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <div className="glass-card rounded-3xl p-8 sm:p-10 border border-purple-200/80 shadow-soft-lg">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
              The Reality Check
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">
              Why traditional period trackers fail irregular bodies
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              When an app claims your period will arrive on exactly &quot;September 14&quot; despite your cycle ranging between 34 and 61 days, it generates anxiety instead of insight.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-rose-50/50 border border-rose-200 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
                  ❌ Traditional Trackers
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-semibold">
                  Rigid 28-Day Bias
                </span>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span>Assumes a fixed 28-day cycle and day-14 ovulation for all humans.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span>Shows a single &quot;prediction dot&quot; that is almost always wrong for PCOS users.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span>Triggers panicked &quot;You are 14 days late&quot; notifications.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-brand-50/60 border border-brand-200 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
                  ✅ CycleSense Adaptive Engine
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-brand-100 text-brand-800 font-semibold">
                  Uncertainty-Aware
                </span>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-brand-600 font-bold">•</span>
                  <span>Calculates actual historical dispersion (IQR, standard deviation, recency weighting).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-600 font-bold">•</span>
                  <span>Renders a shaded probability window (e.g. Sept 10–25) with Low/Med confidence.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-600 font-bold">•</span>
                  <span>Non-diagnostic, supportive, and respects hormonal individuality.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Safety & Footer */}
      <footer className="mt-12 bg-white border-t border-slate-200 pt-12 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-slate-600 text-xs leading-relaxed max-w-4xl mx-auto flex items-start gap-3.5">
            <Shield className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-slate-900 mb-1">Medical Disclaimer & Clinical Safety</p>
              <p>
                CycleSense is an educational and tracking tool. It does not diagnose, treat, or replace advice from a qualified healthcare professional. Always consult an OB/GYN, endocrinologist, or licensed medical provider regarding persistent cycle irregularities, pelvic pain, or potential endocrine conditions.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-slate-100 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-600" />
              <span className="font-bold font-display text-slate-800">CycleSense</span>
              <span>— Smart cycle tracking for irregular periods.</span>
            </div>

            <div className="flex items-center gap-4">
              <Link to="/login" className="hover:text-slate-900 font-medium">Sign In</Link>
              <Link to="/onboarding" className="hover:text-slate-900 font-medium">Onboarding Flow</Link>
              <Link to="/dashboard" className="text-brand-600 font-semibold hover:underline">Launch App</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
