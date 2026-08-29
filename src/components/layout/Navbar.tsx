import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCycle } from '../../context/CycleContext';
import { 
  Sparkles, 
  PlusCircle, 
  FileText, 
  Activity, 
  Menu,
  Shield,
  Layers
} from 'lucide-react';

interface NavbarProps {
  onMobileMenuToggle?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onMobileMenuToggle }) => {
  const { 
    presets, 
    activePresetId, 
    loadPreset, 
    openPeriodModal, 
    openSymptomModal, 
    openReportModal,
    openDisclaimerModal
  } = useCycle();
  const location = useLocation();

  const isLandingOrAuth = ['/', '/login', '/onboarding'].includes(location.pathname);

  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-purple-100/70 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Logo & Mobile Toggle */}
        <div className="flex items-center gap-3">
          {!isLandingOrAuth && onMobileMenuToggle && (
            <button
              onClick={onMobileMenuToggle}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-purple-50 transition-colors"
              aria-label="Open Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          <Link to={isLandingOrAuth ? '/' : '/dashboard'} className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-rose-400 flex items-center justify-center text-white shadow-soft group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-extrabold font-display bg-gradient-to-r from-brand-700 via-brand-600 to-rose-600 bg-clip-text text-transparent tracking-tight">
                CycleSense
              </span>
              <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest text-brand-600 ml-1.5 px-1.5 py-0.5 rounded bg-brand-50 border border-brand-100">
                Pattern AI
              </span>
            </div>
          </Link>
        </div>

        {/* Center / Right: Demo Switcher & Quick Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Demo Preset Selector Pill */}
          <div className="hidden md:flex items-center gap-1.5 bg-brand-50/70 border border-purple-200/80 rounded-2xl px-2.5 py-1 text-xs text-brand-900">
            <Layers className="w-3.5 h-3.5 text-brand-600" />
            <span className="font-semibold text-[11px] uppercase tracking-wider text-brand-600">Demo Preset:</span>
            <select
              value={activePresetId}
              onChange={(e) => loadPreset(e.target.value)}
              className="bg-transparent font-medium text-slate-800 text-xs focus:outline-none cursor-pointer pr-2"
            >
              {presets.map(p => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {!isLandingOrAuth ? (
            <>
              <button
                onClick={() => openSymptomModal()}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-purple-200 bg-white text-xs font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-700 transition-all shadow-sm"
              >
                <Activity className="w-3.5 h-3.5 text-brand-500" />
                <span>Log Symptom</span>
              </button>

              <button
                onClick={() => openPeriodModal()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-soft hover:shadow-soft-lg transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Log Period</span>
              </button>

              <button
                onClick={openReportModal}
                className="hidden md:inline-flex items-center gap-1.5 p-2 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                title="Generate Clinical Report for Doctor"
              >
                <FileText className="w-4 h-4" />
              </button>

              <button
                onClick={openDisclaimerModal}
                className="p-2 rounded-xl text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-colors"
                title="Medical Safety & Disclaimer"
              >
                <Shield className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-brand-600 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/onboarding"
                className="px-4 py-1.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold rounded-xl shadow-soft transition-all"
              >
                Start Tracking
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
