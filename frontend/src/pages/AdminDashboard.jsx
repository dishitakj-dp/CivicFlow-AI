import React from 'react';
import {
  LayoutDashboard,
  ShieldAlert,
  Clock,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Activity,
  ArrowRight,
  Filter,
  RefreshCw,
  Sparkles
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import KpiCard from '../components/KpiCard';
import StatusBadge from '../components/StatusBadge';
import PriorityBadge from '../components/PriorityBadge';
import DepartmentBadge from '../components/DepartmentBadge';
import OverdueIndicator from '../components/OverdueIndicator';

const STATUS_COLORS = {
  SUBMITTED: '#3b82f6',
  IN_PROGRESS: '#f59e0b',
  RESOLVED: '#10b981',
  ESCALATED: '#ef4444',
  REJECTED: '#64748b'
};

const PRIORITY_COLORS = {
  CRITICAL: '#ef4444',
  HIGH: '#f97316',
  MEDIUM: '#0ea5e9',
  LOW: '#10b981'
};

const SENTIMENT_COLORS = {
  NEGATIVE: '#f43f5e',
  NEUTRAL: '#64748b',
  POSITIVE: '#10b981'
};

export default function AdminDashboard({
  stats,
  departmentStats = [],
  complaints = [],
  onSelectComplaint,
  onOpenStatusModal,
  onNavigate,
  loading,
  onRefresh
}) {
  // Format Department Chart Data
  const deptChartData = departmentStats.map(d => ({
    name: d.displayName ? d.displayName.split('&')[0].trim() : d.department,
    Total: d.total,
    Resolved: d.resolved,
    Pending: d.pending,
    Overdue: d.overdue
  }));

  // Format Status Chart Data
  const statusChartData = stats?.statusBreakdown
    ? Object.entries(stats.statusBreakdown).map(([name, value]) => ({
        name,
        value
      })).filter(item => item.value > 0)
    : [];

  // Format Priority Chart Data
  const priorityChartData = stats?.priorityBreakdown
    ? Object.entries(stats.priorityBreakdown).map(([name, value]) => ({
        name,
        value
      })).filter(item => item.value > 0)
    : [];

  // Urgent queue: Critical or Overdue
  const urgentQueue = complaints.filter(c => (c.priority === 'CRITICAL' || c.overdue) && c.status !== 'RESOLVED');

  // Recent complaints
  const recentComplaints = complaints.slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header with Refresh */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Executive Governance Command Center
            </h1>
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 border border-teal-200">
              Live DB
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time municipal grievance triage, SLA enforcement, and inter-departmental performance metrics.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onRefresh}
            disabled={loading}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-teal-600' : ''}`} />
            <span>Refresh Metrics</span>
          </button>
          <button
            onClick={() => onNavigate('management')}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
          >
            <span>Full Grievance Queue</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Total Grievances"
          value={stats?.totalComplaints || 0}
          icon={Activity}
          color="blue"
          subtext="Recorded in database"
          badge={`${stats?.resolutionRate || 0}% Resolved`}
          badgeColor="emerald"
        />
        <KpiCard
          title="Remediated & Verified"
          value={stats?.resolvedComplaints || 0}
          icon={CheckCircle2}
          color="emerald"
          subtext={`Avg resolution: ${stats?.avgResolutionHours || 18.5} hrs`}
        />
        <KpiCard
          title="Active Pending Queue"
          value={stats?.pendingComplaints || 0}
          icon={Clock}
          color="amber"
          subtext={`${stats?.inProgressComplaints || 0} currently dispatched`}
        />
        <KpiCard
          title="SLA Breached / Overdue"
          value={stats?.overdueComplaints || 0}
          icon={AlertTriangle}
          color="rose"
          badge={stats?.overdueComplaints > 0 ? "Action Required" : "Compliant"}
          badgeColor="rose"
          subtext={`SLA Compliance: ${stats?.slaComplianceRate || 100}%`}
        />
      </div>

      {/* Urgent Attention Emergency Queue */}
      {urgentQueue.length > 0 && (
        <div className="bg-rose-50/60 border border-rose-200 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center text-rose-700">
                <ShieldAlert className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-rose-900">
                  Urgent Attention Queue ({urgentQueue.length} items)
                </h3>
                <p className="text-xs text-rose-700">Critical hazards and SLA breached complaints requiring senior officer dispatch</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('management')}
              className="text-xs font-semibold text-rose-700 hover:text-rose-900 underline"
            >
              Filter in Queue &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {urgentQueue.slice(0, 3).map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectComplaint(item)}
                className="bg-white rounded-xl p-4 border border-rose-200 shadow-xs hover:border-rose-400 cursor-pointer transition-all"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-xs font-bold text-rose-800 bg-rose-100 px-2 py-0.5 rounded">
                    {item.trackingNumber}
                  </span>
                  <PriorityBadge priority={item.priority} size="xs" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{item.title}</h4>
                <p className="text-[11px] text-slate-500 mt-1 truncate">{item.location}</p>
                <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between">
                  <OverdueIndicator
                    isOverdue={item.overdue}
                    remainingHours={item.remainingHours}
                    status={item.status}
                  />
                  <span className="text-[11px] font-semibold text-teal-700 hover:underline">
                    Inspect &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Analytics Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Department Volume & Resolution Bar Chart */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Department Performance &amp; Case Volume</h3>
              <p className="text-xs text-slate-500">Live counts calculated from persistent database records</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
              5 Key Divisions
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptChartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} interval={0} angle={-10} textAnchor="end" />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="Total" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Resolved" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Pending" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Donut */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Status Distribution</h3>
            <p className="text-xs text-slate-500">Breakdown of all registered grievances</p>
          </div>

          <div className="h-56 w-full my-auto">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {statusChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name] || '#94a3b8'} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs pt-3 border-t border-slate-100">
            {statusChartData.map((st) => (
              <div key={st.name} className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: STATUS_COLORS[st.name] || '#94a3b8' }}
                />
                <span className="text-slate-600 truncate">{st.name}:</span>
                <span className="font-bold text-slate-900">{st.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Priority & Sentiment Analysis Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Priority Breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-900">Urgency &amp; Priority Triage</h3>
            <span className="text-xs font-semibold text-slate-500">Heuristic Classifier</span>
          </div>
          <div className="space-y-3 pt-2">
            {priorityChartData.map((p) => {
              const maxVal = stats?.totalComplaints || 1;
              const pct = Math.round((p.value / maxVal) * 100);
              return (
                <div key={p.name}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-700">{p.name}</span>
                    <span className="text-slate-500">{p.value} cases ({pct}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: PRIORITY_COLORS[p.name] || '#0ea5e9'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sentiment Analysis Gauge */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-900">Citizen Distress &amp; Sentiment</h3>
            <span className="text-xs font-semibold text-slate-500">NLP Polarity Analyzer</span>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-3">
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-center">
              <span className="text-xl font-bold text-rose-700 block">
                {stats?.sentimentBreakdown?.NEGATIVE || 0}
              </span>
              <span className="text-xs font-semibold text-rose-900">Negative / Distress</span>
              <p className="text-[10px] text-rose-600 mt-0.5">High anger/urgency words</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
              <span className="text-xl font-bold text-slate-700 block">
                {stats?.sentimentBreakdown?.NEUTRAL || 0}
              </span>
              <span className="text-xs font-semibold text-slate-900">Neutral Fact</span>
              <p className="text-[10px] text-slate-500 mt-0.5">Standard civic reports</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
              <span className="text-xl font-bold text-emerald-700 block">
                {stats?.sentimentBreakdown?.POSITIVE || 0}
              </span>
              <span className="text-xs font-semibold text-emerald-900">Positive Feedback</span>
              <p className="text-[10px] text-emerald-600 mt-0.5">Appreciation / praise</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Grievances Table Stream */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Recent Complaints Stream</h3>
            <p className="text-xs text-slate-500">Live incoming grievances from citizen web intake</p>
          </div>
          <button
            onClick={() => onNavigate('management')}
            className="text-xs font-semibold text-teal-700 hover:text-teal-800"
          >
            View All ({complaints.length}) &rarr;
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Tracking Reference</th>
                <th className="px-5 py-3">Title &amp; Location</th>
                <th className="px-5 py-3">Department</th>
                <th className="px-5 py-3">Priority</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">SLA Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentComplaints.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-3.5 font-mono font-bold text-teal-800">
                    {c.trackingNumber}
                  </td>
                  <td className="px-5 py-3.5 max-w-xs">
                    <p className="font-semibold text-slate-900 truncate">{c.title}</p>
                    <p className="text-slate-400 text-[11px] truncate">{c.location}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <DepartmentBadge department={c.department} size="xs" />
                  </td>
                  <td className="px-5 py-3.5">
                    <PriorityBadge priority={c.priority} size="xs" />
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={c.status} size="xs" />
                  </td>
                  <td className="px-5 py-3.5">
                    <OverdueIndicator
                      isOverdue={c.overdue}
                      remainingHours={c.remainingHours}
                      status={c.status}
                    />
                  </td>
                  <td className="px-5 py-3.5 text-right space-x-2">
                    <button
                      onClick={() => onSelectComplaint(c)}
                      className="text-xs text-teal-700 hover:text-teal-800 font-semibold"
                    >
                      Dossier
                    </button>
                    <button
                      onClick={() => onOpenStatusModal(c)}
                      className="text-xs text-slate-600 hover:text-slate-900 font-semibold"
                    >
                      Update
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
