import React, { useState } from 'react';
import {
  ShieldCheck,
  Search,
  Sparkles,
  Clock,
  ArrowRight,
  Droplets,
  Zap,
  Compass,
  Trash2,
  Bus,
  CheckCircle,
  BarChart2,
  Users,
  Activity,
  Layers,
  Building
} from 'lucide-react';

export default function LandingPage({
  stats,
  departmentStats,
  onOpenSubmit,
  onOpenTrack,
  onSwitchRole,
  onNavigate
}) {
  const [quickTrackCode, setQuickTrackCode] = useState('');

  const departments = [
    {
      id: 'WATER',
      name: 'Water Supply & Sewerage',
      desc: 'Pipeline bursts, contamination, low pressure, drainage and sewage overflows.',
      icon: Droplets,
      color: 'from-cyan-500 to-blue-600',
      badge: 'Water Works Dept'
    },
    {
      id: 'ELECTRICITY',
      name: 'Electricity & Power Grid',
      desc: 'Blackouts, fallen poles, live wires, streetlights, transformer breakdowns.',
      icon: Zap,
      color: 'from-amber-500 to-orange-600',
      badge: 'Power Utilities'
    },
    {
      id: 'ROADS',
      name: 'Roads & Traffic Infrastructure',
      desc: 'Potholes, signal light malfunctions, sidewalk collapse, bridge safety.',
      icon: Compass,
      color: 'from-indigo-500 to-purple-600',
      badge: 'Civil Works'
    },
    {
      id: 'SANITATION',
      name: 'Solid Waste & Sanitation',
      desc: 'Uncollected garbage, overflowing community bins, rotting waste, carcasses.',
      icon: Trash2,
      color: 'from-emerald-500 to-teal-600',
      badge: 'Public Health'
    },
    {
      id: 'PUBLIC_TRANSPORT',
      name: 'Public Transport & Transit',
      desc: 'Bus delays, route disruptions, damaged shelters, metro issues.',
      icon: Bus,
      color: 'from-purple-500 to-pink-600',
      badge: 'Transit Fleet'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-navy-900 to-slate-900 text-white pt-14 pb-20 border-b border-slate-800">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-500/30 text-teal-300 text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5" /> Next-Gen Civic Governance
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Empowering Citizens, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-teal-300 to-emerald-400">
                Accelerating Governance.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              CivicFlow AI utilizes semantic keyword classification and automated SLA routing to instantly triage citizen grievances to field departments—eliminating red tape.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <button
                onClick={onOpenSubmit}
                className="px-6 py-3 rounded-xl font-semibold text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 shadow-lg shadow-teal-500/25 transition-all text-sm flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>File a Grievance Now</span>
              </button>

              <button
                onClick={() => {
                  onSwitchRole('admin');
                  onNavigate('admin');
                }}
                className="px-6 py-3 rounded-xl font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all text-sm flex items-center gap-2"
              >
                <span>Officer Command Center</span>
                <ArrowRight className="w-4 h-4 text-teal-400" />
              </button>
            </div>

            {/* Quick Track Bar */}
            <div className="pt-6 max-w-xl mx-auto">
              <div className="p-2 bg-slate-800/90 rounded-2xl border border-slate-700 shadow-xl flex items-center gap-2">
                <Search className="w-4 h-4 text-slate-400 ml-3 shrink-0" />
                <input
                  type="text"
                  value={quickTrackCode}
                  onChange={(e) => setQuickTrackCode(e.target.value)}
                  placeholder="Enter Tracking ID (e.g. CF-2026-10114)..."
                  className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none uppercase font-mono tracking-wider px-2"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') onOpenTrack();
                  }}
                />
                <button
                  onClick={onOpenTrack}
                  className="px-4 py-2 text-xs font-semibold bg-teal-600 hover:bg-teal-500 text-white rounded-xl transition-colors shrink-0"
                >
                  Track Status
                </button>
              </div>
            </div>
          </div>

          {/* Live System Stats Marquee */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4 text-center backdrop-blur-xs">
              <span className="text-2xl sm:text-3xl font-extrabold text-white block">
                {stats?.totalComplaints || 18}
              </span>
              <span className="text-xs text-slate-400 font-medium">Grievances Registered</span>
            </div>
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4 text-center backdrop-blur-xs">
              <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400 block">
                {stats?.resolutionRate || 33.3}%
              </span>
              <span className="text-xs text-slate-400 font-medium">Resolution Success Rate</span>
            </div>
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4 text-center backdrop-blur-xs">
              <span className="text-2xl sm:text-3xl font-extrabold text-teal-300 block">
                {stats?.avgResolutionHours || 18.5} hrs
              </span>
              <span className="text-xs text-slate-400 font-medium">Avg Resolution Time</span>
            </div>
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4 text-center backdrop-blur-xs">
              <span className="text-2xl sm:text-3xl font-extrabold text-amber-300 block">
                {stats?.slaComplianceRate || 88.9}%
              </span>
              <span className="text-xs text-slate-400 font-medium">SLA Compliance Index</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Architecture Cards */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-bold uppercase tracking-wider text-teal-600 mb-1">
            Enterprise Architecture
          </h2>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Intelligent Governance Powered by AI
          </h3>
          <p className="text-sm text-slate-500 mt-2">
            CivicFlow AI replaces manual sorting desks with automated NLP classification, SLA clocks, and real-time auditability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-600 mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900 mb-1.5">Intelligent Classification</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Domain-specific natural language parser automatically assigns departments (Water, Roads, Power, Sanitation) and sets priority levels based on urgency cues.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900 mb-1.5">Strict SLA Enforcement</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every complaint is tagged with a deterministic SLA deadline (12h for Critical hazards down to 10 days for minor repairs). Breached cases automatically escalate.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 mb-4">
              <Activity className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900 mb-1.5">Full Audit Transparency</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Citizens and municipal supervisors inspect an unalterable chronological audit log of field officer dispatches, inspection remarks, and test results.
            </p>
          </div>
        </div>
      </section>

      {/* Municipal Department Directory */}
      <section className="py-12 bg-slate-100/70 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Supported Municipal Departments</h3>
              <p className="text-xs text-slate-500 mt-0.5">Click any division to file a targeted complaint or view queue</p>
            </div>
            <button
              onClick={onOpenSubmit}
              className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1"
            >
              <span>View All 5 Departments</span> &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {departments.map((dept) => {
              const Icon = dept.icon;
              return (
                <div
                  key={dept.id}
                  onClick={onOpenSubmit}
                  className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-teal-400 hover:shadow-md cursor-pointer transition-all group"
                >
                  <div className="flex items-start justify-between">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${dept.color} flex items-center justify-center text-white shadow-xs`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                      {dept.badge}
                    </span>
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                    {dept.name}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                    {dept.desc}
                  </p>
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-600">
                    <span>Submit to this department</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-teal-400" />
            <span className="font-bold text-white tracking-tight">CIVICFLOW AI</span>
            <span>&copy; 2026 Digital Governance &amp; Grievance Redressal</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Spring Boot 3 + H2 File Persistence</span>
            <span>•</span>
            <span>React + Tailwind SaaS UI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
