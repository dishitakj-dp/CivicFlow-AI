import React from 'react';
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  BarChart3,
  Home,
  UserCheck,
  ShieldAlert,
  Database,
  ChevronRight
} from 'lucide-react';

export default function Sidebar({
  activeTab,
  setActiveTab,
  activeRole,
  counts = {}
}) {
  const citizenItems = [
    { id: 'landing', label: 'Public Portal', icon: Home },
    { id: 'citizen', label: 'My Grievances', icon: UserCheck, count: counts.citizenCount },
    { id: 'submit', label: 'File Grievance', icon: PlusCircle, highlight: true },
  ];

  const adminItems = [
    { id: 'admin', label: 'Executive Dashboard', icon: LayoutDashboard },
    { id: 'management', label: 'Grievance Queue', icon: FileText, count: counts.pendingCount },
    { id: 'submit', label: 'Intake / New Grievance', icon: PlusCircle },
    { id: 'analytics', label: 'Analytics & SLA', icon: BarChart3 },
    { id: 'landing', label: 'Public Portal View', icon: Home },
  ];

  const navItems = activeRole === 'admin' ? adminItems : citizenItems;

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 text-slate-300 flex flex-col shrink-0 min-h-[calc(100vh-4rem)]">
      {/* Role Banner */}
      <div className="p-4 border-b border-slate-800/80">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Current Workspace
          </span>
          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
            activeRole === 'admin'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
              : 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
          }`}>
            {activeRole === 'admin' ? 'Officer Console' : 'Citizen View'}
          </span>
        </div>
        <p className="mt-1 text-xs text-slate-400 font-medium truncate">
          {activeRole === 'admin' ? 'Municipal Administration Ward' : 'General Resident Self-Service'}
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
              } ${item.highlight && !isActive ? 'border border-teal-500/30 bg-teal-950/30 text-teal-300' : ''}`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-teal-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>

              {item.count !== undefined && item.count !== null && item.count > 0 && (
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-800 text-slate-300 border border-slate-700'
                  }`}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Critical alerts banner if critical count exists */}
      {counts.criticalCount > 0 && activeRole === 'admin' && (
        <div className="mx-3 mb-3 p-3 rounded-lg bg-rose-950/40 border border-rose-800/60 text-rose-300">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
            <span className="text-xs font-semibold">Emergency Attention</span>
          </div>
          <p className="mt-1 text-[11px] text-rose-300/80">
            {counts.criticalCount} critical hazard{counts.criticalCount > 1 ? 's' : ''} currently active in triage queue.
          </p>
          <button
            onClick={() => setActiveTab('management')}
            className="mt-2 text-[11px] text-rose-200 underline hover:text-white flex items-center gap-1 font-medium"
          >
            Review immediately <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/60 text-xs text-slate-400 space-y-2">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-teal-400" />
            <span>Persistence</span>
          </span>
          <span className="text-[11px] text-teal-300 font-mono">H2 File DB</span>
        </div>
        <div className="flex items-center justify-between">
          <span>AI Engine</span>
          <span className="text-[11px] text-emerald-400 font-medium">Keywords &amp; SLA</span>
        </div>
      </div>
    </aside>
  );
}
