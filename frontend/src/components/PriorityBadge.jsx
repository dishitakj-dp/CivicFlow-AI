import React from 'react';
import { AlertCircle, Flame, ShieldAlert, Info } from 'lucide-react';

const PRIORITY_CONFIG = {
  LOW: {
    label: 'Low',
    bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: Info,
    sla: '10-Day SLA'
  },
  MEDIUM: {
    label: 'Medium',
    bg: 'bg-sky-50 text-sky-700 border-sky-200',
    icon: AlertCircle,
    sla: '5-Day SLA'
  },
  HIGH: {
    label: 'High',
    bg: 'bg-amber-50 text-amber-800 border-amber-300',
    icon: Flame,
    sla: '48-Hour SLA'
  },
  CRITICAL: {
    label: 'Critical',
    bg: 'bg-red-50 text-red-700 border-red-300 animate-pulse-subtle',
    icon: ShieldAlert,
    sla: '12-Hour SLA'
  }
};

export default function PriorityBadge({ priority, showSla = false, size = 'sm' }) {
  const config = PRIORITY_CONFIG[priority] || {
    label: priority || 'Medium',
    bg: 'bg-slate-100 text-slate-700 border-slate-200',
    icon: AlertCircle,
    sla: 'Standard SLA'
  };

  const Icon = config.icon;
  const sizeClasses = size === 'xs'
    ? 'text-xs px-2 py-0.5'
    : size === 'md'
    ? 'text-sm px-3 py-1 font-medium'
    : 'text-xs px-2.5 py-1 font-medium';

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border shadow-xs ${config.bg} ${sizeClasses}`}>
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{config.label}</span>
      {showSla && <span className="opacity-70 text-[11px] font-normal">({config.sla})</span>}
    </span>
  );
}
