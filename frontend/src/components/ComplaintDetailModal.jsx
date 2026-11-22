import React from 'react';
import {
  X,
  MapPin,
  User,
  Mail,
  Phone,
  Clock,
  Sparkles,
  Tag,
  ShieldAlert,
  CheckCircle2,
  Calendar,
  Edit3,
  Trash2
} from 'lucide-react';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';
import DepartmentBadge from './DepartmentBadge';
import OverdueIndicator from './OverdueIndicator';

export default function ComplaintDetailModal({
  isOpen,
  onClose,
  complaint,
  onOpenStatusModal,
  onDelete,
  activeRole
}) {
  if (!isOpen || !complaint) return null;

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    try {
      const d = new Date(dateStr);
      return d.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150 my-6">
        {/* Header */}
        <div className="px-6 py-5 bg-slate-900 text-white flex items-start justify-between border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30">
                {complaint.trackingNumber}
              </span>
              <DepartmentBadge department={complaint.department} size="xs" />
              <PriorityBadge priority={complaint.priority} size="xs" />
            </div>
            <h2 className="text-lg font-bold text-white leading-snug">{complaint.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Status & SLA Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-500">Current Status:</span>
              <StatusBadge status={complaint.status} size="md" />
            </div>
            <div className="flex items-center gap-3">
              <OverdueIndicator
                isOverdue={complaint.overdue}
                remainingHours={complaint.remainingHours}
                status={complaint.status}
              />
              {activeRole === 'admin' && (
                <button
                  onClick={() => onOpenStatusModal(complaint)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-300 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Update Status</span>
                </button>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Citizen Description
            </h4>
            <p className="text-sm text-slate-800 leading-relaxed bg-slate-50/50 p-4 rounded-xl border border-slate-200 whitespace-pre-wrap">
              {complaint.description}
            </p>
          </div>

          {/* Location & Citizen Dossier Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-2">
                <MapPin className="w-4 h-4 text-rose-500" /> Incident Location
              </span>
              <p className="text-sm font-medium text-slate-900">{complaint.location}</p>
              <div className="mt-2 text-xs text-slate-500">
                Assigned Desk: <span className="font-medium text-slate-700">{complaint.assignedOfficer || 'General Municipal Queue'}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-2">
                <User className="w-4 h-4 text-teal-600" /> Citizen Details
              </span>
              <p className="text-sm font-medium text-slate-900">{complaint.citizenName}</p>
              <div className="mt-1 space-y-0.5 text-xs text-slate-600">
                {complaint.citizenEmail && (
                  <p className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400" /> {complaint.citizenEmail}
                  </p>
                )}
                {complaint.citizenPhone && (
                  <p className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" /> {complaint.citizenPhone}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* AI Classification Report */}
          <div className="p-4 rounded-xl border border-teal-200 bg-teal-50/40">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-teal-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-teal-600" /> AI Classification Diagnostics
              </span>
              <span className="text-xs font-bold text-teal-800">
                {Math.round((complaint.confidenceScore || 0.85) * 100)}% Match Confidence
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-slate-700 mb-2">
              <div>
                <span className="text-slate-500 block text-[11px]">Sentiment:</span>
                <span className="font-semibold text-slate-800">{complaint.sentiment || 'Neutral'}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">SLA Duration:</span>
                <span className="font-semibold text-slate-800">{complaint.slaHours || 48} Hours</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">SLA Deadline:</span>
                <span className="font-semibold text-slate-800">{formatDate(complaint.slaDeadline)}</span>
              </div>
            </div>
            {complaint.extractedKeywords && (
              <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-teal-200/60">
                <Tag className="w-3 h-3 text-teal-600 shrink-0" />
                <span className="text-[11px] text-teal-800 font-medium">Keywords:</span>
                {complaint.extractedKeywords.split(',').map((kw, i) => (
                  <span key={i} className="text-[11px] bg-white border border-teal-300 text-teal-800 px-1.5 py-0.5 rounded">
                    {kw.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Resolution Notes if resolved */}
          {complaint.resolutionNotes && (
            <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 mb-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Official Resolution Notes
              </span>
              <p className="text-sm text-emerald-950 whitespace-pre-wrap">{complaint.resolutionNotes}</p>
              {complaint.resolvedAt && (
                <span className="text-xs text-emerald-700 mt-2 block">
                  Resolved on: {formatDate(complaint.resolvedAt)}
                </span>
              )}
            </div>
          )}

          {/* Chronological Audit Trail */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" /> Grievance Lifecycle &amp; Audit Trail
            </h4>
            <div className="space-y-3 relative pl-4 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {complaint.auditLogs && complaint.auditLogs.length > 0 ? (
                complaint.auditLogs.map((log, index) => (
                  <div key={index} className="relative flex items-start gap-3 text-xs">
                    <span className="w-3 h-3 rounded-full bg-teal-500 ring-4 ring-white shrink-0 mt-0.5 -ml-[19px]" />
                    <div className="flex-1 bg-slate-50 p-3 rounded-lg border border-slate-200/80">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-slate-900">{log.changedBy || 'System'}</span>
                        <span className="text-slate-500 text-[11px]">{formatDate(log.timestamp)}</span>
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        {log.fromStatus && (
                          <span className="text-[11px] text-slate-500">
                            {log.fromStatus} &rarr;
                          </span>
                        )}
                        <StatusBadge status={log.toStatus} size="xs" />
                      </div>
                      <p className="text-slate-600 text-xs mt-1">{log.remarks}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500 italic">Created on {formatDate(complaint.createdAt)}</p>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <div>
            {activeRole === 'admin' && (
              <button
                onClick={() => {
                  if (window.confirm(`Are you sure you want to delete complaint ${complaint.trackingNumber}?`)) {
                    onDelete(complaint.id);
                    onClose();
                  }
                }}
                className="text-xs text-rose-600 hover:text-rose-700 flex items-center gap-1 font-medium"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete Grievance
              </button>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors"
          >
            Close Dossier
          </button>
        </div>
      </div>
    </div>
  );
}
