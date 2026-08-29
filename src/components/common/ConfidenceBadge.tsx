import React from 'react';
import type { ConfidenceLevel } from '../../types';
import { ShieldCheck, ShieldAlert, AlertCircle, HelpCircle } from 'lucide-react';

interface ConfidenceBadgeProps {
  confidence: ConfidenceLevel;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({
  confidence,
  size = 'md',
  showLabel = true,
}) => {
  const configs = {
    high: {
      label: 'Confidence: High',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      icon: ShieldCheck,
      iconColor: 'text-emerald-500',
      description: 'Tight statistical consistency across 4+ recorded cycles',
    },
    medium: {
      label: 'Confidence: Medium',
      color: 'bg-amber-50 text-amber-800 border-amber-200',
      icon: ShieldAlert,
      iconColor: 'text-amber-600',
      description: 'Moderate cycle length variation observed',
    },
    low: {
      label: 'Confidence: Low',
      color: 'bg-rose-50 text-rose-800 border-rose-200',
      icon: AlertCircle,
      iconColor: 'text-rose-500',
      description: 'High variability in your logged history — a wider window is provided',
    },
    insufficient: {
      label: 'Confidence: Baseline Learning',
      color: 'bg-slate-50 text-slate-700 border-slate-200',
      icon: HelpCircle,
      iconColor: 'text-slate-400',
      description: 'Requires 2+ completed cycles for reliable pattern estimation',
    },
  };

  const current = configs[confidence] || configs.insufficient;
  const Icon = current.icon;

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-xs md:text-sm px-2.5 py-1 gap-1.5',
    lg: 'text-sm md:text-base px-3.5 py-1.5 gap-2 font-medium',
  };

  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium transition-all ${current.color} ${sizeClasses[size]}`}
      title={current.description}
    >
      <Icon className={`${iconSizes[size]} ${current.iconColor}`} />
      {showLabel && <span>{current.label}</span>}
    </span>
  );
};
