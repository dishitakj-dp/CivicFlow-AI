import React, { useState } from 'react';
import { X, RefreshCw, CheckCircle, AlertTriangle, ShieldCheck, User } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function StatusUpdateModal({
  isOpen,
  onClose,
  complaint,
  onUpdateStatus,
  loading
}) {
  if (!isOpen || !complaint) return null;

  const [status, setStatus] = useState(complaint.status || 'IN_PROGRESS');
  const [officerName, setOfficerName] = useState(complaint.assignedOfficer || 'Municipal Field Officer');
  const [remarks, setRemarks] = useState('');
  const [resolutionNotes, setResolutionNotes] = useState(complaint.resolutionNotes || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateStatus(complaint.id, {
      status,
      officerName: officerName.trim(),
      remarks: remarks.trim() || `Status updated to ${status}`,
      resolutionNotes: status === 'RESOLVED' ? resolutionNotes.trim() : null
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono font-medium text-teal-400 block">
              {complaint.trackingNumber}
            </span>
            <h3 className="text-base font-semibold text-white">Update Grievance Status</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Target Status
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {['SUBMITTED', 'IN_PROGRESS', 'RESOLVED', 'ESCALATED', 'REJECTED'].map((st) => (
                <button
                  type="button"
                  key={st}
                  onClick={() => setStatus(st)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold border flex items-center justify-center gap-1.5 transition-all ${
                    status === st
                      ? 'border-teal-500 bg-teal-50 text-teal-800 ring-2 ring-teal-500/20 shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <StatusBadge status={st} size="xs" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Assigned Field Officer / Desk
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={officerName}
                onChange={(e) => setOfficerName(e.target.value)}
                placeholder="e.g. Er. Suresh Kumar"
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Internal Officer Remarks / Action Taken
            </label>
            <textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="e.g. Work crew dispatched to location with replacement cables."
              rows={3}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              required
            />
          </div>

          {status === 'RESOLVED' && (
            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 space-y-2">
              <label className="block text-xs font-semibold text-emerald-800 uppercase tracking-wider">
                Official Citizen Resolution Notes
              </label>
              <textarea
                value={resolutionNotes}
                onChange={(e) => setResolutionNotes(e.target.value)}
                placeholder="Describe remediation steps completed and test verification conducted for the citizen..."
                rows={2}
                className="w-full px-3 py-2 text-sm border border-emerald-300 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-sm transition-all flex items-center gap-1.5 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" /> Save Status Update
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
