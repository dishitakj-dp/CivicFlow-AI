import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Download,
  Calendar,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import DepartmentBadge from '../components/DepartmentBadge';

export default function AnalyticsPage({
  stats,
  departmentStats = [],
  onRefresh,
  loading
}) {
  const chartData = departmentStats.map(d => ({
    name: d.displayName ? d.displayName.split('&')[0].trim() : d.department,
    ResolutionRate: d.resolutionRate,
    AvgHours: d.avgResolutionHours,
    Total: d.total,
    Overdue: d.overdue
  }));

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Governance SLA &amp; Department Performance Reports
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Empirical compliance analytics, resolution velocity benchmarks, and departmental workload distribution.
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg shadow-xs transition-colors flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5 text-teal-600" />
          <span>Print / Save PDF Report</span>
        </button>
      </div>

      {/* Top Benchmark Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
            Overall SLA Compliance
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{stats?.slaComplianceRate || 100}%</span>
            <span className="text-xs text-emerald-600 font-semibold flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> High Adherence
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Percentage of total cases resolved or active strictly within citizen charter deadlines.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
            Average Municipal Turnaround
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{stats?.avgResolutionHours || 18.5} hrs</span>
            <span className="text-xs text-teal-600 font-semibold">Field Verified</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Average time from online citizen intake to field technician sign-off.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
            Resolution Velocity
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{stats?.resolutionRate || 0}%</span>
            <span className="text-xs text-slate-500 font-medium">({stats?.resolvedComplaints || 0} of {stats?.totalComplaints || 0})</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Proportion of all grievances permanently resolved and verified.
          </p>
        </div>
      </div>

      {/* Department SLA Comparison Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 bg-slate-50/50">
          <h3 className="text-sm font-bold text-slate-900">
            Municipal Department Resolution Benchmark Matrix
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Breakdown of active workloads, resolution velocity, and overdue SLA breaches per division
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5">Department</th>
                <th className="px-5 py-3.5">Total Intake</th>
                <th className="px-5 py-3.5">Resolved</th>
                <th className="px-5 py-3.5">Under Investigation</th>
                <th className="px-5 py-3.5">Critical Emergency</th>
                <th className="px-5 py-3.5">Overdue Breaches</th>
                <th className="px-5 py-3.5">Resolution Rate</th>
                <th className="px-5 py-3.5">Avg Turnaround</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {departmentStats.map((dept) => (
                <tr key={dept.department} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-3.5 font-semibold text-slate-900 flex items-center gap-2">
                    <DepartmentBadge department={dept.department} size="xs" />
                  </td>
                  <td className="px-5 py-3.5 font-bold text-slate-900">{dept.total}</td>
                  <td className="px-5 py-3.5 text-emerald-700 font-semibold">{dept.resolved}</td>
                  <td className="px-5 py-3.5 text-amber-700 font-semibold">{dept.pending}</td>
                  <td className="px-5 py-3.5 text-rose-700 font-semibold">{dept.critical}</td>
                  <td className="px-5 py-3.5">
                    {dept.overdue > 0 ? (
                      <span className="font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                        {dept.overdue} overdue
                      </span>
                    ) : (
                      <span className="text-emerald-600 font-medium">0</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: `${dept.resolutionRate}%` }}
                        />
                      </div>
                      <span className="font-bold text-slate-800">{dept.resolutionRate}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-600 font-mono">
                    {dept.avgResolutionHours} hrs
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Resolution Rate & Turnaround Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            Department Resolution Rate (%)
          </h3>
          <p className="text-xs text-slate-500 mb-4">Efficiency comparison across divisions</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} interval={0} angle={-10} textAnchor="end" />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} unit="%" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="ResolutionRate" fill="#10b981" radius={[4, 4, 0, 0]} name="Resolution Rate (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            Average Turnaround Time (Hours)
          </h3>
          <p className="text-xs text-slate-500 mb-4">Time from report submission to resolution</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} interval={0} angle={-10} textAnchor="end" />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} unit="h" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="AvgHours" fill="#0ea5e9" radius={[4, 4, 0, 0]} name="Avg Hours to Resolve" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
