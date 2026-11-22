import React from 'react';
import { Droplets, Zap, Compass, Trash2, Bus, Building2 } from 'lucide-react';

const DEPT_CONFIG = {
  WATER: {
    label: 'Water & Drainage',
    icon: Droplets,
    badge: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    dot: 'bg-cyan-500'
  },
  ELECTRICITY: {
    label: 'Electricity & Power',
    icon: Zap,
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
    dot: 'bg-amber-500'
  },
  ROADS: {
    label: 'Roads & Infra',
    icon: Compass,
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    dot: 'bg-indigo-500'
  },
  SANITATION: {
    label: 'Sanitation & Waste',
    icon: Trash2,
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500'
  },
  PUBLIC_TRANSPORT: {
    label: 'Public Transport',
    icon: Bus,
    badge: 'bg-purple-50 text-purple-700 border-purple-200',
    dot: 'bg-purple-500'
  },
  OTHER: {
    label: 'General Civic',
    icon: Building2,
    badge: 'bg-slate-100 text-slate-700 border-slate-200',
    dot: 'bg-slate-500'
  }
};

export default function DepartmentBadge({ department, showIcon = true, size = 'sm' }) {
  const config = DEPT_CONFIG[department] || DEPT_CONFIG.OTHER;
  const Icon = config.icon;

  const sizeClasses = size === 'xs'
    ? 'text-xs px-2 py-0.5'
    : size === 'md'
    ? 'text-sm px-3 py-1 font-medium'
    : 'text-xs px-2.5 py-1 font-medium';

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border shadow-xs ${config.badge} ${sizeClasses}`}>
      {showIcon && <Icon className="w-3.5 h-3.5 shrink-0 opacity-80" />}
      <span>{config.label}</span>
    </span>
  );
}
