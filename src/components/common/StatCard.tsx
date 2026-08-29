import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  badge?: {
    text: string;
    variant?: 'brand' | 'rose' | 'amber' | 'sage' | 'neutral';
  };
  icon?: LucideIcon;
  iconBg?: string;
  onClick?: () => void;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  unit,
  subtitle,
  badge,
  icon: Icon,
  iconBg = 'bg-brand-50 text-brand-600',
  onClick,
  className = '',
}) => {
  const badgeVariants = {
    brand: 'bg-brand-50 text-brand-700 border-brand-200',
    rose: 'bg-rose-50 text-rose-700 border-rose-200',
    amber: 'bg-amber-50 text-amber-800 border-amber-200',
    sage: 'bg-sage-50 text-sage-700 border-sage-200',
    neutral: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  return (
    <div
      onClick={onClick}
      className={`glass-card rounded-2xl p-5 border border-purple-100/60 shadow-soft hover:shadow-soft-lg transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:border-brand-300' : ''
      } ${className}`}
    >
      <div className="flex items-start justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {title}
        </span>
        {Icon && (
          <div className={`p-2 rounded-xl ${iconBg}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="text-2xl lg:text-3xl font-bold font-display text-slate-900 tracking-tight">
          {value}
        </span>
        {unit && <span className="text-sm font-medium text-slate-500">{unit}</span>}
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 flex-wrap min-h-[22px]">
        {subtitle && <p className="text-xs text-slate-500 leading-snug">{subtitle}</p>}
        {badge && (
          <span
            className={`text-xs px-2 py-0.5 rounded-full border font-medium ${
              badgeVariants[badge.variant || 'brand']
            }`}
          >
            {badge.text}
          </span>
        )}
      </div>
    </div>
  );
};
