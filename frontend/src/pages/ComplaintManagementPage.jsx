import React, { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  AlertTriangle,
  RefreshCw,
  Eye,
  Edit3,
  Trash2,
  ChevronDown,
  Layers,
  ArrowUpDown
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import PriorityBadge from '../components/PriorityBadge';
import DepartmentBadge from '../components/DepartmentBadge';
import OverdueIndicator from '../components/OverdueIndicator';

export default function ComplaintManagementPage({
  complaints = [],
  onSelectComplaint,
  onOpenStatusModal,
  onDeleteComplaint,
  loading,
  onRefresh
}) {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('ALL');
  const [status, setStatus] = useState('ALL');
  const [priority, setPriority] = useState('ALL');
  const [showOverdueOnly, setShowOverdueOnly] = useState(false);
  const [sortBy, setSortBy] = useState('createdAt'); // 'createdAt', 'priority', 'status'
  const [sortOrder, setSortOrder] = useState('desc');

  // Filter complaints
  const filtered = complaints.filter((c) => {
    if (showOverdueOnly && !c.overdue) return false;
    if (department !== 'ALL' && c.department !== department) return false;
    if (status !== 'ALL' && c.status !== status) return false;
    if (priority !== 'ALL' && c.priority !== priority) return false;

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      const match =
        (c.title && c.title.toLowerCase().includes(q)) ||
        (c.description && c.description.toLowerCase().includes(q)) ||
        (c.trackingNumber && c.trackingNumber.toLowerCase().includes(q)) ||
        (c.citizenName && c.citizenName.toLowerCase().includes(q)) ||
        (c.location && c.location.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'createdAt') {
      const dateA = new Date(a.createdAt || 0);
      const dateB = new Date(b.createdAt || 0);
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    }
    if (sortBy === 'priority') {
      const pWeights = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
      const weightA = pWeights[a.priority] || 0;
      const weightB = pWeights[b.priority] || 0;
      return sortOrder === 'asc' ? weightA - weightB : weightB - weightA;
    }
    if (sortBy === 'status') {
      return sortOrder === 'asc'
        ? (a.status || '').localeCompare(b.status || '')
        : (b.status || '').localeCompare(a.status || '');
    }
    return 0;
  });

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const handleExportCSV = () => {
    if (sorted.length === 0) {
      alert('No complaints to export');
      return;
    }

    const headers = ['Tracking Number', 'Title', 'Department', 'Priority', 'Status', 'Location', 'Citizen Name', 'SLA Hours', 'Overdue', 'Created At'];
    const rows = sorted.map(c => [
      `"${c.trackingNumber || ''}"`,
      `"${(c.title || '').replace(/"/g, '""')}"`,
      `"${c.department || ''}"`,
      `"${c.priority || ''}"`,
      `"${c.status || ''}"`,
      `"${(c.location || '').replace(/"/g, '""')}"`,
      `"${(c.citizenName || '').replace(/"/g, '""')}"`,
      c.slaHours || '',
      c.overdue ? 'YES' : 'NO',
      `"${c.createdAt || ''}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `civicflow_grievances_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const overdueCount = complaints.filter(c => c.overdue).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Grievance Redressal Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Search, filter, update statuses, and enforce SLA standards across all municipal divisions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onRefresh}
            className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-teal-600' : ''}`} />
            <span>Reload</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-teal-600" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar Container */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
        {/* Search & Overdue Toggle */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Tracking Reference, Title, Citizen, Location, or Keyword..."
              className="w-full pl-10 pr-4 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowOverdueOnly(!showOverdueOnly)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-2 transition-all ${
                showOverdueOnly
                  ? 'bg-rose-50 text-rose-700 border-rose-300 ring-2 ring-rose-500/20'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <AlertTriangle className={`w-3.5 h-3.5 ${showOverdueOnly ? 'text-rose-600' : 'text-slate-400'}`} />
              <span>Overdue Breaches Only</span>
              {overdueCount > 0 && (
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-rose-600 text-white">
                  {overdueCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Dropdown Filters Row */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
          {/* Department Filter */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Department
            </label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="ALL">All Departments</option>
              <option value="WATER">Water Supply &amp; Drainage</option>
              <option value="ELECTRICITY">Electricity &amp; Power Grid</option>
              <option value="ROADS">Roads &amp; Traffic Infrastructure</option>
              <option value="SANITATION">Sanitation &amp; Waste</option>
              <option value="PUBLIC_TRANSPORT">Public Transport</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="SUBMITTED">Submitted</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="RESOLVED">Resolved</option>
              <option value="ESCALATED">Escalated</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

          {/* Priority Filter */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="ALL">All Priorities</option>
              <option value="CRITICAL">Critical (12h SLA)</option>
              <option value="HIGH">High (48h SLA)</option>
              <option value="MEDIUM">Medium (5d SLA)</option>
              <option value="LOW">Low (10d SLA)</option>
            </select>
          </div>

          {/* Reset Filters */}
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearch('');
                setDepartment('ALL');
                setStatus('ALL');
                setPriority('ALL');
                setShowOverdueOnly(false);
              }}
              className="w-full py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      {/* Results Count Banner */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>Showing <strong>{sorted.length}</strong> of <strong>{complaints.length}</strong> grievances</span>
        <span>Click table columns to sort</span>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5">Tracking #</th>
                <th className="px-5 py-3.5">Grievance &amp; Location</th>
                <th className="px-5 py-3.5">Department</th>
                <th
                  onClick={() => toggleSort('priority')}
                  className="px-5 py-3.5 cursor-pointer hover:text-slate-800"
                >
                  <div className="flex items-center gap-1">
                    <span>Priority</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th
                  onClick={() => toggleSort('status')}
                  className="px-5 py-3.5 cursor-pointer hover:text-slate-800"
                >
                  <div className="flex items-center gap-1">
                    <span>Status</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="px-5 py-3.5">SLA / Turnaround</th>
                <th
                  onClick={() => toggleSort('createdAt')}
                  className="px-5 py-3.5 cursor-pointer hover:text-slate-800"
                >
                  <div className="flex items-center gap-1">
                    <span>Date Filed</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={8} className="p-12 text-center text-slate-400">
                    <RefreshCw className="w-6 h-6 animate-spin mx-auto text-teal-600 mb-2" />
                    Fetching complaint records...
                  </td>
                </tr>
              ) : sorted.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-12 text-center text-slate-500">
                    No complaints match current filter selections.
                  </td>
                </tr>
              ) : (
                sorted.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-5 py-3.5 font-mono font-bold text-teal-800 whitespace-nowrap">
                      {item.trackingNumber}
                    </td>

                    <td className="px-5 py-3.5 max-w-xs sm:max-w-sm">
                      <div className="font-semibold text-slate-900 line-clamp-1">{item.title}</div>
                      <div className="text-[11px] text-slate-500 truncate mt-0.5">
                        {item.location} &bull; <span className="text-slate-700">{item.citizenName}</span>
                      </div>
                    </td>

                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <DepartmentBadge department={item.department} size="xs" />
                    </td>

                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <PriorityBadge priority={item.priority} size="xs" />
                    </td>

                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <StatusBadge status={item.status} size="xs" />
                    </td>

                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <OverdueIndicator
                        isOverdue={item.overdue}
                        remainingHours={item.remainingHours}
                        status={item.status}
                      />
                    </td>

                    <td className="px-5 py-3.5 whitespace-nowrap text-slate-500">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>

                    <td className="px-5 py-3.5 text-right whitespace-nowrap space-x-1.5">
                      <button
                        onClick={() => onSelectComplaint(item)}
                        title="View Dossier"
                        className="p-1.5 rounded-lg text-slate-600 hover:text-teal-700 hover:bg-slate-100 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => onOpenStatusModal(item)}
                        title="Update Status"
                        className="p-1.5 rounded-lg text-slate-600 hover:text-amber-700 hover:bg-slate-100 transition-colors"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => {
                          if (window.confirm(`Delete grievance ${item.trackingNumber}?`)) {
                            onDeleteComplaint(item.id);
                          }
                        }}
                        title="Delete Grievance"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
