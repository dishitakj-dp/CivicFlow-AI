import React from 'react';
import { ShieldCheck, Search, PlusCircle, User, UserCog, Building2, Bell } from 'lucide-react';

export default function Navbar({
  activeRole,
  setActiveRole,
  onOpenTrackModal,
  onOpenSubmitModal,
  activeTab,
  setActiveTab
}) {
  return (
    <header className="sticky top-0 z-30 bg-slate-900 border-b border-slate-800 text-white shadow-md backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div
              onClick={() => setActiveTab('landing')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 p-0.5 shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-teal-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-lg tracking-tight text-white">CIVICFLOW</span>
                  <span className="text-[10px] uppercase font-extrabold tracking-widest px-1.5 py-0.5 rounded-sm bg-teal-500/20 text-teal-300 border border-teal-500/30">
                    AI GOV
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-medium tracking-wide">Intelligent Grievance Platform</p>
              </div>
            </div>

            {/* GovCloud Connection Indicator */}
            <div className="hidden md:flex items-center gap-1.5 ml-6 pl-4 border-l border-slate-800 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>GovCloud H2 Active</span>
            </div>
          </div>

          {/* Action & Role Controls */}
          <div className="flex items-center gap-3">
            {/* Quick Track Button */}
            <button
              onClick={onOpenTrackModal}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-lg transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-teal-400" />
              <span>Track Grievance</span>
            </button>

            {/* Quick Submit CTA */}
            <button
              onClick={onOpenSubmitModal}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 px-3.5 py-1.5 rounded-lg shadow-sm transition-all shadow-teal-500/20"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>File Complaint</span>
            </button>

            {/* Role Switcher Pill */}
            <div className="bg-slate-950/80 p-0.5 rounded-lg border border-slate-800 flex items-center text-xs">
              <button
                onClick={() => {
                  setActiveRole('citizen');
                  if (activeTab === 'admin' || activeTab === 'management') {
                    setActiveTab('citizen');
                  }
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-all ${
                  activeRole === 'citizen'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Citizen</span>
              </button>
              <button
                onClick={() => {
                  setActiveRole('admin');
                  if (activeTab === 'citizen') {
                    setActiveTab('admin');
                  }
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-all ${
                  activeRole === 'admin'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <UserCog className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Officer / Admin</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
