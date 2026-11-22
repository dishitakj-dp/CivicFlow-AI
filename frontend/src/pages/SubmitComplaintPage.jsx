import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Send,
  MapPin,
  User,
  Mail,
  Phone,
  UploadCloud,
  CheckCircle2,
  Copy,
  ArrowRight,
  RefreshCw,
  Info
} from 'lucide-react';
import { api } from '../api/client';
import ClassificationCard from '../components/ClassificationCard';

const SAMPLE_PRESETS = [
  {
    label: 'No water supply for 3 days',
    title: 'Drinking water supply completely stopped for three days',
    desc: 'There has been no water supply for three days in our building complex. Overhead sumps are bone dry and residents are forced to buy expensive private tankers.'
  },
  {
    label: 'Fallen electricity pole & live wire',
    title: 'Fallen electricity pole with sparking live wire',
    desc: 'Heavy thunderstorm caused an electric pole to collapse. A live wire is lying on the pavement and sparking vigorously. Immediate life-threatening hazard!'
  },
  {
    label: 'Garbage not collected for a week',
    title: 'Solid waste and garbage not collected for a week',
    desc: 'Municipal sanitation vehicle has not visited our street for 8 days. Garbage not collected for a week is rotting with unbearable foul smell and flies near residential homes.'
  },
  {
    label: 'Deep potholes on main junction',
    title: 'Massive crater-like potholes on main junction',
    desc: 'Deep road potholes spanning both lanes near the signal intersection. Two-wheeler riders are falling daily and heavy traffic congestion is building up.'
  }
];

const WARD_PRESETS = [
  'Ward 84, Indiranagar 100 Feet Rd, Bengaluru',
  'Ward 150, Bellandur Lake Road, Bengaluru',
  'Ward 65, Rajajinagar 3rd Stage, Bengaluru',
  'Sector 4, HSR Layout Main Road, Bengaluru',
  'Koramangala 4th Block, 80 Feet Road, Bengaluru',
  'Malleshwaram 8th Cross Road, Bengaluru',
  'Whitefield ITPL Main Road, Bengaluru'
];

export default function SubmitComplaintPage({ onComplaintCreated, onNavigate }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState(WARD_PRESETS[0]);
  const [citizenName, setCitizenName] = useState('');
  const [citizenEmail, setCitizenEmail] = useState('');
  const [citizenPhone, setCitizenPhone] = useState('');
  const [category, setCategory] = useState('');
  const [overrideDept, setOverrideDept] = useState('AUTO');
  const [overridePriority, setOverridePriority] = useState('AUTO');

  const [classification, setClassification] = useState(null);
  const [classifying, setClassifying] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [successData, setSuccessData] = useState(null);
  const [copied, setCopied] = useState(false);

  // Debounced AI classification call
  const timerRef = useRef(null);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);

    const combinedText = `${title} ${description}`.trim();
    if (combinedText.length < 8) {
      setClassification(null);
      return;
    }

    setClassifying(true);
    timerRef.current = setTimeout(async () => {
      try {
        const result = await api.previewClassification(title, description);
        setClassification(result);
        if (result.category && !category) {
          setCategory(result.category);
        }
      } catch (err) {
        console.error('Classification preview error:', err);
      } finally {
        setClassifying(false);
      }
    }, 450);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [title, description]);

  const applyPreset = (preset) => {
    setTitle(preset.title);
    setDescription(preset.desc);
    if (!citizenName) setCitizenName('Resident Citizen');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const payload = {
        title: title.trim(),
        description: description.trim(),
        location: location.trim(),
        citizenName: citizenName.trim(),
        citizenEmail: citizenEmail.trim() || null,
        citizenPhone: citizenPhone.trim() || null,
        category: category.trim() || null,
        department: overrideDept !== 'AUTO' ? overrideDept : null,
        priority: overridePriority !== 'AUTO' ? overridePriority : null,
      };

      const created = await api.createComplaint(payload);
      setSuccessData(created);
      if (onComplaintCreated) onComplaintCreated(created);
    } catch (err) {
      setError(err.message || 'Failed to submit grievance. Please review the inputs.');
    } finally {
      setSubmitting(false);
    }
  };

  const copyTracking = () => {
    if (successData?.trackingNumber) {
      navigator.clipboard.writeText(successData.trackingNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Reset Form for New Submission
  const handleReset = () => {
    setTitle('');
    setDescription('');
    setCategory('');
    setClassification(null);
    setSuccessData(null);
    setOverrideDept('AUTO');
    setOverridePriority('AUTO');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5" /> AI-Assisted Civic Redressal
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Register Citizen Grievance
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Type your grievance naturally. Our NLP classifier identifies the municipal department, calculates priority SLA, and alerts field teams.
        </p>
      </div>

      {/* Preset Example Chips */}
      <div className="mb-6 p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-2.5">
          <Info className="w-3.5 h-3.5 text-teal-600" />
          Click a realistic scenario to auto-fill:
        </span>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_PRESETS.map((p, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => applyPreset(p)}
              className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-teal-50 hover:border-teal-300 text-slate-700 hover:text-teal-800 transition-colors font-medium text-left"
            >
              &ldquo;{p.label}&rdquo;
            </button>
          ))}
        </div>
      </div>

      {/* Success Modal / Banner */}
      {successData ? (
        <div className="bg-white rounded-2xl border border-teal-200 p-8 shadow-xl text-center max-w-xl mx-auto space-y-5 animate-in fade-in zoom-in-95">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">Grievance Successfully Registered!</h2>
            <p className="text-xs text-slate-500 mt-1">
              Your issue has been logged into the municipal database and dispatched to the field department.
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 inline-block w-full">
            <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider block mb-1">
              Your Official Tracking Reference
            </span>
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl font-mono font-extrabold text-teal-700 tracking-wider">
                {successData.trackingNumber}
              </span>
              <button
                onClick={copyTracking}
                title="Copy Reference"
                className="p-1.5 rounded-md hover:bg-slate-200 text-slate-600 transition-colors"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
            {copied && <span className="text-[11px] text-emerald-600 font-semibold block mt-1">Copied to clipboard!</span>}
          </div>

          <div className="text-xs text-slate-600 bg-teal-50/60 p-3.5 rounded-lg border border-teal-200 text-left space-y-1">
            <p><strong>Department:</strong> {successData.departmentName || successData.department}</p>
            <p><strong>Priority SLA:</strong> {successData.priority} ({successData.slaHours || 48} Hours Turnaround)</p>
            <p><strong>Field Officer:</strong> {successData.assignedOfficer}</p>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={handleReset}
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Submit Another Grievance
            </button>
            <button
              onClick={() => onNavigate('citizen')}
              className="px-5 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-sm transition-all flex items-center gap-1.5"
            >
              <span>View in My Grievances</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* Grievance Submission Form */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
            {error && (
              <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                {error}
              </div>
            )}

            {/* Grievance Title */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Grievance Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. No water supply for three days in Indiranagar 4th Block"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                required
              />
            </div>

            {/* Grievance Description */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Detailed Description <span className="text-rose-500">*</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                placeholder="Describe what occurred, duration, severity, and any hazards (e.g. raw sewage overflowing near school gate since Monday morning)..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                required
                minLength={10}
              />
              <p className="mt-1 text-[11px] text-slate-400">
                Minimum 10 characters. As you write, our AI automatically extracts keywords to route your ticket.
              </p>
            </div>

            {/* Incident Location */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Incident Location / Ward <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Street, Landmark, Ward, City"
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="text-[11px] text-slate-400">Quick Wards:</span>
                {WARD_PRESETS.slice(0, 3).map((w, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setLocation(w)}
                    className="text-[11px] text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 px-2 py-0.5 rounded transition-colors"
                  >
                    {w.split(',')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Citizen Contact Dossier */}
            <div className="pt-2 border-t border-slate-100 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 block">
                Citizen Contact Information
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-500 mb-1">Your Full Name *</label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={citizenName}
                      onChange={(e) => setCitizenName(e.target.value)}
                      placeholder="e.g. Ramesh Varma"
                      className="w-full pl-8 pr-2.5 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-500 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      value={citizenEmail}
                      onChange={(e) => setCitizenEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full pl-8 pr-2.5 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-500 mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      value={citizenPhone}
                      onChange={(e) => setCitizenPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full pl-8 pr-2.5 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Optional Manual Overrides */}
            <div className="pt-2 border-t border-slate-100">
              <details className="text-xs text-slate-600">
                <summary className="font-semibold cursor-pointer text-slate-700 hover:text-teal-700">
                  Optional: Manual Department or Priority Preference
                </summary>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Department</label>
                    <select
                      value={overrideDept}
                      onChange={(e) => setOverrideDept(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-md"
                    >
                      <option value="AUTO">Auto-Detect via AI Engine</option>
                      <option value="WATER">Water Supply &amp; Drainage</option>
                      <option value="ELECTRICITY">Electricity &amp; Power Grid</option>
                      <option value="ROADS">Roads &amp; Traffic Infrastructure</option>
                      <option value="SANITATION">Sanitation &amp; Waste Management</option>
                      <option value="PUBLIC_TRANSPORT">Public Transport &amp; Transit</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Priority</label>
                    <select
                      value={overridePriority}
                      onChange={(e) => setOverridePriority(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-md"
                    >
                      <option value="AUTO">Auto-Detect via Severity Heuristic</option>
                      <option value="CRITICAL">Critical Emergency (12h SLA)</option>
                      <option value="HIGH">High Priority (48h SLA)</option>
                      <option value="MEDIUM">Medium Priority (5d SLA)</option>
                      <option value="LOW">Low Priority (10d SLA)</option>
                    </select>
                  </div>
                </div>
              </details>
            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 rounded-xl shadow-md shadow-teal-600/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Registering with GovCloud...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Grievance</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Right Column: Live AI Diagnostic Card */}
          <div className="lg:col-span-5 space-y-4">
            <ClassificationCard
              classification={classification}
              loading={classifying}
            />

            {/* Photo / Document Upload Simulation */}
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-6 text-center hover:border-teal-400 transition-colors">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-500 mb-2">
                <UploadCloud className="w-5 h-5 text-teal-600" />
              </div>
              <span className="text-xs font-semibold text-slate-800 block">
                Attach Photographic Proof / Geo-Tag
              </span>
              <p className="text-[11px] text-slate-400 mt-1">
                JPEG, PNG, or PDF up to 10MB. Field teams inspect attached photos before dispatching machinery.
              </p>
              <button
                type="button"
                onClick={() => alert('Photo attachment simulated: In municipal production, files are uploaded to S3/GCS bucket and hashed for chain-of-custody.')}
                className="mt-3 text-xs font-medium text-teal-700 hover:underline"
              >
                Choose Local File
              </button>
            </div>

            {/* SLA Commitment Card */}
            <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-2">
                Citizen Charter SLA Commitment
              </h4>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                <li><strong className="text-rose-400">Critical:</strong> 12 Hours (Live wire, toxic leaks, collapsed roads)</li>
                <li><strong className="text-amber-400">High:</strong> 48 Hours (Water supply cuts, uncollected garbage)</li>
                <li><strong className="text-sky-400">Medium:</strong> 5 Days (Streetlights, potholes, bus schedule)</li>
                <li><strong className="text-emerald-400">Low:</strong> 10 Days (Painting, cosmetic repair, signage)</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
