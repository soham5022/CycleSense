import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCycle } from '../../context/CycleContext';
import { 
  LayoutDashboard, 
  Calendar, 
  Plus, 
  Activity, 
  Sparkles 
} from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { openPeriodModal } = useCycle();

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/tracker', label: 'Calendar', icon: Calendar },
    // Center is the FAB
    { to: '/symptoms', label: 'Symptoms', icon: Activity },
    { to: '/insights', label: 'Insights', icon: Sparkles },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-purple-100/80 shadow-lg px-2 py-1.5 safe-area-pb">
      <div className="flex items-center justify-around relative">
        {/* First 2 items */}
        {navItems.slice(0, 2).map(item => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-16 py-1 rounded-xl text-[10px] font-semibold transition-colors ${
                  isActive ? 'text-brand-600' : 'text-slate-500 hover:text-slate-800'
                }`
              }
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        {/* Center Floating Action Button */}
        <div className="relative -top-5">
          <button
            onClick={() => openPeriodModal()}
            className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-600 to-rose-500 text-white flex items-center justify-center shadow-soft-lg hover:scale-105 active:scale-95 transition-all"
            aria-label="Log Period"
          >
            <Plus className="w-6 h-6 stroke-[2.5]" />
          </button>
        </div>

        {/* Last 2 items */}
        {navItems.slice(2, 4).map(item => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-16 py-1 rounded-xl text-[10px] font-semibold transition-colors ${
                  isActive ? 'text-brand-600' : 'text-slate-500 hover:text-slate-800'
                }`
              }
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
};
