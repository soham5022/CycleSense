import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCycle } from '../../context/CycleContext';
import {
  LayoutDashboard,
  Calendar,
  History,
  Activity,
  Sparkles,
  Target,
  Clock,
  Settings,
  ShieldCheck,
  FileDown,
  ChevronRight,
  Plus
} from 'lucide-react';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user, openPeriodModal, openReportModal, openDisclaimerModal, activePresetId } = useCycle();

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/tracker', label: 'Period Tracker', icon: Calendar },
    { to: '/history', label: 'Cycle History', icon: History },
    { to: '/symptoms', label: 'Symptoms', icon: Activity },
    { to: '/insights', label: 'Insights', icon: Sparkles },
    { to: '/prediction', label: 'Prediction Engine', icon: Target },
    { to: '/timeline', label: 'Health Timeline', icon: Clock },
  ];

  const bottomItems = [
    { to: '/settings', label: 'Profile & Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-white/95 backdrop-blur-xl border-r border-purple-100/80 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top: Brand & Vision */}
        <div className="p-5 border-b border-purple-100/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-rose-400 flex items-center justify-center text-white shadow-soft">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-extrabold font-display bg-gradient-to-r from-brand-700 via-brand-600 to-rose-600 bg-clip-text text-transparent tracking-tight">
                CycleSense
              </span>
              <p className="text-[11px] text-slate-500 font-medium leading-tight">
                Uncertainty-Aware Health
              </p>
            </div>
          </div>

          <div className="mt-4 p-2.5 rounded-2xl bg-gradient-to-r from-brand-50/80 via-purple-50/60 to-rose-50/60 border border-purple-100/70 text-[11px] text-slate-600 leading-snug">
            <span className="font-semibold text-brand-800 block mb-0.5">Pattern Philosophy</span>
            “Your body doesn't run on a calendar. Your tracker shouldn't either.”
          </div>

          {/* Quick Add Button */}
          <button
            onClick={() => {
              if (onClose) onClose();
              openPeriodModal();
            }}
            className="w-full mt-3 flex items-center justify-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-soft transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Log Period</span>
          </button>
        </div>

        {/* Middle: Navigation Links */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Main Navigation
          </p>

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded-2xl text-xs font-semibold transition-all group ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-50 to-purple-50/60 text-brand-800 border border-brand-200/80 shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-xl text-slate-500 group-hover:text-brand-600 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span>{item.label}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-60 transition-opacity" />
              </NavLink>
            );
          })}

          <div className="pt-3">
            <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Clinical & Sharing
            </p>

            <button
              onClick={() => {
                if (onClose) onClose();
                openReportModal();
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-2xl text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-xl text-emerald-600">
                  <FileDown className="w-4 h-4" />
                </div>
                <span>Doctor Summary</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold border border-emerald-100">
                PDF
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Section: Profile, Settings, Safety */}
        <div className="p-3 border-t border-purple-100/60 space-y-1">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-brand-50 text-brand-800 border border-brand-200'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="w-4 h-4 text-slate-500" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          <button
            onClick={() => {
              if (onClose) onClose();
              openDisclaimerModal();
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-2xl text-xs font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-brand-500" />
            <span>Medical Safety Statement</span>
          </button>

          {/* User pill */}
          <div className="mt-2 p-2.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-rose-400 flex items-center justify-center text-white text-xs font-bold shadow-sm">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-800 truncate">{user.name}</p>
              <p className="text-[10px] text-slate-500 truncate">
                {activePresetId === 'preset-pcos' ? 'PCOS Sample Profile' : 'Active Profile'}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
