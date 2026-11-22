import React from 'react';
import { AlertCircle, Clock, CheckCircle } from 'lucide-react';

export default function OverdueIndicator({ isOverdue, remainingHours, status }) {
  if (status === 'RESOLVED') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
        <CheckCircle className="w-3 h-3" /> SLA Met
      </span>
    );
  }

  if (status === 'REJECTED') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200">
        Closed
      </span>
    );
  }

  if (isOverdue) {
    const overdueHours = remainingHours ? Math.abs(remainingHours) : null;
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-300 animate-pulse-subtle">
        <AlertCircle className="w-3 h-3 text-rose-600 shrink-0" />
        <span>Overdue {overdueHours ? `by ${overdueHours}h` : ''}</span>
      </span>
    );
  }

  if (remainingHours !== null && remainingHours !== undefined) {
    const isUrgent = remainingHours < 12;
    return (
      <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-md border ${
        isUrgent
          ? 'text-amber-800 bg-amber-50 border-amber-300'
          : 'text-slate-600 bg-slate-50 border-slate-200'
      }`}>
        <Clock className="w-3 h-3 shrink-0" />
        <span>{remainingHours}h remaining</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 text-xs text-slate-500 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200">
      <Clock className="w-3 h-3" /> Active SLA
    </span>
  );
}
