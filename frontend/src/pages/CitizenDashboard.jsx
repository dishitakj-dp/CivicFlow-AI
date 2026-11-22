import React, { useState } from 'react';
import {
  UserCheck,
  PlusCircle,
  Search,
  Filter,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Calendar
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import PriorityBadge from '../components/PriorityBadge';
import DepartmentBadge from '../components/DepartmentBadge';
import OverdueIndicator from '../components/OverdueIndicator';
import KpiCard from '../components/KpiCard';

export default function CitizenDashboard({
  complaints = [],
  onOpenSubmit,
  onSelectComplaint,
  loading
}) {
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const total = complaints.length;
  const resolved = complaints.filter(c => c.status === 'RESOLVED').length;
  const inProgress = complaints.filter(c => c.status === 'IN_PROGRESS' || c.status === 'SUBMITTED' || c.status === 'ESCALATED').length;
  const overdue = complaints.filter(c => c.overdue).length;

  const filtered = complaints.filter(c => {
    if (filterStatus === 'ACTIVE' && c.status === 'RESOLVED') return false;
    if (filterStatus === 'RESOLVED' && c.status !== 'RESOLVED') return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const match = (c.title && c.title.toLowerCase().includes(q)) ||
                    (c.trackingNumber && c.trackingNumber.toLowerCase().includes(q)) ||
                    (c.location && c.location.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-gradient-to-r from-slate-900 to-navy-900 text-white rounded-2xl p-6 shadow-md border border-slate-800">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-400 block mb-1">
            Citizen Resident Portal
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            My Civic Grievance Tracker
          </h1>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            Monitor real-time triage, field inspections, and remediation logs for grievances submitted under your residence.
          </p>
        </div>

        <button
          onClick={onOpenSubmit}
          className="self-start sm:self-center px-4 py-2.5 rounded-xl font-semibold text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 text-xs shadow-md transition-all flex items-center gap-2 shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>File New Grievance</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Total Registered"
          value={total}
          icon={UserCheck}
          color="teal"
          subtext="Total grievances filed"
        />
        <KpiCard
          title="Under Remediation"
          value={inProgress}
          icon={Clock}
          color="amber"
          subtext="Active field investigations"
        />
        <KpiCard
          title="Remediated & Verified"
          value={resolved}
          icon={CheckCircle2}
          color="emerald"
          subtext="Resolved within SLA"
        />
        <KpiCard
          title="Overdue SLA Alert"
          value={overdue}
          icon={AlertCircle}
          color="rose"
          subtext={overdue > 0 ? "Requires municipal escalation" : "All within guaranteed timeline"}
        />
      </div>

      {/* Grievance List Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {/* Controls Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-slate-50/50">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setFilterStatus('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                filterStatus === 'ALL'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              All Grievances ({total})
            </button>
            <button
              onClick={() => setFilterStatus('ACTIVE')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                filterStatus === 'ACTIVE'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Active ({inProgress})
            </button>
            <button
              onClick={() => setFilterStatus('RESOLVED')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                filterStatus === 'RESOLVED'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Resolved ({resolved})
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, tracking #..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        {/* Complaints List */}
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500">
            <Clock className="w-6 h-6 animate-spin mx-auto text-teal-600 mb-2" />
            Loading resident complaints...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center">
            <CheckCircle2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-700">No grievances match this view</p>
            <p className="text-xs text-slate-400 mt-1">Submit a new issue to alert field officers</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectComplaint(item)}
                className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 group"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded">
                      {item.trackingNumber}
                    </span>
                    <DepartmentBadge department={item.department} size="xs" />
                    <PriorityBadge priority={item.priority} size="xs" />
                    <StatusBadge status={item.status} size="xs" />
                    <OverdueIndicator
                      isOverdue={item.overdue}
                      remainingHours={item.remainingHours}
                      status={item.status}
                    />
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                    {item.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {item.location}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                    {item.assignedOfficer && (
                      <>
                        <span>•</span>
                        <span>Officer: <strong className="text-slate-700">{item.assignedOfficer}</strong></span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                  <span className="text-xs font-semibold text-teal-700 group-hover:underline flex items-center gap-1">
                    Inspect Timeline <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
