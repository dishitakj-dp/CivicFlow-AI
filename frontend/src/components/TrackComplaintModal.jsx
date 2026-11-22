import React, { useState } from 'react';
import { X, Search, AlertCircle, ArrowRight } from 'lucide-react';
import { api } from '../api/client';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';
import DepartmentBadge from './DepartmentBadge';
import OverdueIndicator from './OverdueIndicator';

export default function TrackComplaintModal({ isOpen, onClose, onSelectComplaint }) {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  if (!isOpen) return null;

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await api.getComplaintByTracking(trackingNumber.trim().toUpperCase());
      setResult(data);
    } catch (err) {
      setError(err.message || 'Grievance record not found. Please verify tracking reference.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLookup = (code) => {
    setTrackingNumber(code);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Search className="w-5 h-5 text-teal-400" />
            <h3 className="text-base font-semibold text-white">Track Grievance Status</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <form onSubmit={handleSearch} className="space-y-3">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Enter Tracking Reference
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="e.g. CF-2026-10114"
                className="flex-1 px-3.5 py-2.5 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 uppercase tracking-wider"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-sm transition-all disabled:opacity-50"
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <span>Try demo:</span>
              <button
                type="button"
                onClick={() => handleQuickLookup('CF-2026-10114')}
                className="text-teal-600 font-mono hover:underline"
              >
                CF-2026-10114
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => handleQuickLookup('CF-2026-10221')}
                className="text-teal-600 font-mono hover:underline"
              >
                CF-2026-10221
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => handleQuickLookup('CF-2026-10334')}
                className="text-teal-600 font-mono hover:underline"
              >
                CF-2026-10334
              </button>
            </div>
          </form>

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {result && (
            <div className="mt-4 p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-800">
                  {result.trackingNumber}
                </span>
                <StatusBadge status={result.status} size="xs" />
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-900">{result.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5 truncate">{result.location}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200">
                <DepartmentBadge department={result.department} size="xs" />
                <PriorityBadge priority={result.priority} size="xs" />
                <OverdueIndicator
                  isOverdue={result.overdue}
                  remainingHours={result.remainingHours}
                  status={result.status}
                />
              </div>

              <button
                onClick={() => {
                  onSelectComplaint(result);
                  onClose();
                }}
                className="w-full mt-2 py-2 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>View Full Grievance File &amp; Timeline</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
