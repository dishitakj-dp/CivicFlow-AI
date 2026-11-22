import React from 'react';
import { Sparkles, Cpu, Clock, CheckCircle, Tag, ShieldAlert } from 'lucide-react';
import DepartmentBadge from './DepartmentBadge';
import PriorityBadge from './PriorityBadge';

export default function ClassificationCard({ classification, loading }) {
  if (loading) {
    return (
      <div className="bg-gradient-to-br from-teal-50/70 via-white to-slate-50 border border-teal-200/80 rounded-xl p-5 shadow-xs animate-pulse">
        <div className="flex items-center gap-2 text-teal-700 font-semibold text-sm">
          <Cpu className="w-4 h-4 animate-spin text-teal-600" />
          <span>AI Engine analyzing grievance semantics...</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="h-8 bg-teal-100/60 rounded-md"></div>
          <div className="h-8 bg-teal-100/60 rounded-md"></div>
        </div>
      </div>
    );
  }

  if (!classification) return null;

  const confidencePct = Math.round((classification.confidenceScore || 0.85) * 100);

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 border border-teal-500/30 rounded-xl p-5 shadow-lg text-white">
      {/* Background glow */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-36 h-36 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-300">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-100 flex items-center gap-1.5">
              Intelligent Grievance Triage
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                Live NLP
              </span>
            </h4>
            <p className="text-xs text-slate-400">Classified using keyword extraction and severity heuristics</p>
          </div>
        </div>

        {/* Confidence Meter */}
        <div className="text-right">
          <span className="text-xs text-slate-400 block">AI Confidence</span>
          <span className="text-base font-bold text-teal-300">{confidencePct}%</span>
        </div>
      </div>

      {/* Grid of Results */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Department */}
        <div className="bg-slate-800/80 border border-slate-700/60 rounded-lg p-3">
          <span className="text-[11px] font-medium text-slate-400 block mb-1">Assigned Department</span>
          <div className="flex items-center">
            <DepartmentBadge department={classification.department} size="sm" />
          </div>
          {classification.category && (
            <span className="text-xs text-slate-300 mt-1 block truncate">
              {classification.category}
            </span>
          )}
        </div>

        {/* Priority & SLA */}
        <div className="bg-slate-800/80 border border-slate-700/60 rounded-lg p-3">
          <span className="text-[11px] font-medium text-slate-400 block mb-1">Priority & SLA</span>
          <div className="flex items-center">
            <PriorityBadge priority={classification.priority} showSla={true} size="sm" />
          </div>
          <span className="text-xs text-slate-300 mt-1 flex items-center gap-1">
            <Clock className="w-3 h-3 text-teal-400" />
            <span>Target: {classification.slaHours} hours resolution</span>
          </span>
        </div>

        {/* Sentiment Analysis */}
        <div className="bg-slate-800/80 border border-slate-700/60 rounded-lg p-3">
          <span className="text-[11px] font-medium text-slate-400 block mb-1">Citizen Sentiment</span>
          <div className="flex items-center gap-1.5">
            <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${
              classification.sentiment === 'NEGATIVE'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                : classification.sentiment === 'POSITIVE'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-slate-700 text-slate-300 border border-slate-600'
            }`}>
              {classification.sentiment === 'NEGATIVE' && <ShieldAlert className="w-3.5 h-3.5" />}
              {classification.sentiment === 'POSITIVE' && <CheckCircle className="w-3.5 h-3.5" />}
              <span>{classification.sentiment}</span>
            </span>
          </div>
          <span className="text-xs text-slate-400 mt-1 block">Emotional distress gauge</span>
        </div>
      </div>

      {/* Matched Keywords */}
      {classification.matchedKeywords && classification.matchedKeywords.length > 0 && (
        <div className="mt-3.5 pt-3 border-t border-slate-800">
          <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1 mb-1.5">
            <Tag className="w-3 h-3 text-teal-400" />
            Detected Signals & Keywords:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {classification.matchedKeywords.map((kw, i) => (
              <span
                key={i}
                className="text-xs bg-teal-950/80 text-teal-200 border border-teal-500/30 px-2 py-0.5 rounded-md"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Reasoning */}
      {classification.reasoning && (
        <p className="mt-3 text-xs text-slate-400 italic bg-slate-950/50 p-2.5 rounded-lg border border-slate-800/80">
          "{classification.reasoning}"
        </p>
      )}
    </div>
  );
}
