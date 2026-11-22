import React from 'react';

export default function KpiCard({
  title,
  value,
  subtext,
  icon: Icon,
  badge,
  badgeColor = 'emerald',
  color = 'teal',
  onClick,
  active = false
}) {
  const colorThemes = {
    teal: {
      bg: 'bg-teal-50 text-teal-600',
      border: 'hover:border-teal-300',
      activeBorder: 'border-teal-500 ring-2 ring-teal-500/20',
      dot: 'bg-teal-500'
    },
    blue: {
      bg: 'bg-blue-50 text-blue-600',
      border: 'hover:border-blue-300',
      activeBorder: 'border-blue-500 ring-2 ring-blue-500/20',
      dot: 'bg-blue-500'
    },
    amber: {
      bg: 'bg-amber-50 text-amber-600',
      border: 'hover:border-amber-300',
      activeBorder: 'border-amber-500 ring-2 ring-amber-500/20',
      dot: 'bg-amber-500'
    },
    emerald: {
      bg: 'bg-emerald-50 text-emerald-600',
      border: 'hover:border-emerald-300',
      activeBorder: 'border-emerald-500 ring-2 ring-emerald-500/20',
      dot: 'bg-emerald-500'
    },
    rose: {
      bg: 'bg-rose-50 text-rose-600',
      border: 'hover:border-rose-300',
      activeBorder: 'border-rose-500 ring-2 ring-rose-500/20',
      dot: 'bg-rose-500'
    },
    purple: {
      bg: 'bg-purple-50 text-purple-600',
      border: 'hover:border-purple-300',
      activeBorder: 'border-purple-500 ring-2 ring-purple-500/20',
      dot: 'bg-purple-500'
    }
  };

  const theme = colorThemes[color] || colorThemes.teal;

  return (
    <div
      onClick={onClick}
      className={`relative bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs transition-all duration-200 ${theme.border} ${
        active ? theme.activeBorder : ''
      } ${onClick ? 'cursor-pointer hover:shadow-md hover:-translate-y-0.5' : ''}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {title}
        </span>
        {Icon && (
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${theme.bg}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-3xl font-bold tracking-tight text-slate-900">{value}</span>
        {badge && (
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              badgeColor === 'emerald'
                ? 'bg-emerald-100 text-emerald-800'
                : badgeColor === 'rose'
                ? 'bg-rose-100 text-rose-800'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            {badge}
          </span>
        )}
      </div>

      {subtext && (
        <p className="mt-2 text-xs text-slate-500 flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
          {subtext}
        </p>
      )}
    </div>
  );
}
