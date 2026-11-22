import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ComplaintDetailModal from './components/ComplaintDetailModal';
import StatusUpdateModal from './components/StatusUpdateModal';
import TrackComplaintModal from './components/TrackComplaintModal';

import LandingPage from './pages/LandingPage';
import CitizenDashboard from './pages/CitizenDashboard';
import SubmitComplaintPage from './pages/SubmitComplaintPage';
import AdminDashboard from './pages/AdminDashboard';
import ComplaintManagementPage from './pages/ComplaintManagementPage';
import AnalyticsPage from './pages/AnalyticsPage';

import { api } from './api/client';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function App() {
  const getInitialTab = () => {
    const hash = window.location.hash.replace('#', '');
    if (['landing', 'citizen', 'submit', 'admin', 'management', 'analytics'].includes(hash)) {
      return hash;
    }
    return 'landing';
  };

  const [activeTab, setActiveTabState] = useState(getInitialTab);
  const [activeRole, setActiveRole] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    return ['admin', 'management', 'analytics'].includes(hash) ? 'admin' : 'citizen';
  });

  const setActiveTab = (tab) => {
    setActiveTabState(tab);
    window.location.hash = tab;
    if (['admin', 'management', 'analytics'].includes(tab)) {
      setActiveRole('admin');
    }
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['landing', 'citizen', 'submit', 'admin', 'management', 'analytics'].includes(hash)) {
        setActiveTabState(hash);
        if (['admin', 'management', 'analytics'].includes(hash)) {
          setActiveRole('admin');
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState(null);
  const [departmentStats, setDepartmentStats] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [statusModalComplaint, setStatusModalComplaint] = useState(null);
  const [trackModalOpen, setTrackModalOpen] = useState(false);
  const [statusUpdating, setStatusUpdating] = useState(false);

  // Global Toast
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Fetch all core data from actual backend
  const loadData = async () => {
    setLoading(true);
    try {
      const [complaintsData, statsData, deptData] = await Promise.all([
        api.getComplaints(),
        api.getDashboardStats(),
        api.getDepartmentStats()
      ]);

      setComplaints(complaintsData || []);
      setStats(statsData);
      setDepartmentStats(deptData || []);
    } catch (err) {
      console.error('Failed to load initial data:', err);
      showToast('Could not reach backend API. Ensure Spring Boot is running on port 8080.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Handle status update
  const handleUpdateStatus = async (id, payload) => {
    setStatusUpdating(true);
    try {
      const updated = await api.updateComplaintStatus(id, payload);
      showToast(`Grievance ${updated.trackingNumber} status updated to ${updated.status}!`);
      setStatusModalComplaint(null);

      // Update selected dossier if currently open
      if (selectedComplaint && selectedComplaint.id === id) {
        setSelectedComplaint(updated);
      }

      // Reload fresh metrics
      await loadData();
    } catch (err) {
      showToast(err.message || 'Failed to update status', 'error');
    } finally {
      setStatusUpdating(false);
    }
  };

  // Handle delete complaint
  const handleDeleteComplaint = async (id) => {
    try {
      await api.deleteComplaint(id);
      showToast('Complaint removed successfully from municipal database.');
      if (selectedComplaint && selectedComplaint.id === id) {
        setSelectedComplaint(null);
      }
      await loadData();
    } catch (err) {
      showToast(err.message || 'Failed to delete complaint', 'error');
    }
  };

  // Handle new complaint created
  const handleComplaintCreated = async (newComplaint) => {
    showToast(`Registered successfully! Tracking Reference: ${newComplaint.trackingNumber}`);
    await loadData();
  };

  // Inspect complaint in detail
  const handleSelectComplaint = async (item) => {
    try {
      // Fetch full details with complete audit trail
      const full = await api.getComplaintById(item.id);
      setSelectedComplaint(full);
    } catch {
      setSelectedComplaint(item);
    }
  };

  const counts = {
    citizenCount: complaints.length,
    pendingCount: complaints.filter(c => c.status !== 'RESOLVED' && c.status !== 'REJECTED').length,
    criticalCount: complaints.filter(c => c.priority === 'CRITICAL' && c.status !== 'RESOLVED').length,
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-teal-500 selection:text-white">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 right-6 z-50 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className={`flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-xs font-semibold ${
            toast.type === 'error'
              ? 'bg-rose-900 text-white border-rose-700'
              : 'bg-slate-900 text-white border-teal-500/40'
          }`}>
            {toast.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
            )}
            <span>{toast.message}</span>
            <button
              onClick={() => setToast(null)}
              className="ml-2 text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Global Navbar */}
      <Navbar
        activeRole={activeRole}
        setActiveRole={setActiveRole}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenTrackModal={() => setTrackModalOpen(true)}
        onOpenSubmitModal={() => setActiveTab('submit')}
      />

      {/* Main View Area */}
      {activeTab === 'landing' ? (
        <main className="flex-1">
          <LandingPage
            stats={stats}
            departmentStats={departmentStats}
            onOpenSubmit={() => setActiveTab('submit')}
            onOpenTrack={() => setTrackModalOpen(true)}
            onSwitchRole={(role) => setActiveRole(role)}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        </main>
      ) : (
        <div className="flex-1 flex overflow-hidden">
          {/* Collapsible/Persistent Sidebar */}
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            activeRole={activeRole}
            counts={counts}
          />

          {/* Dynamic Content */}
          <main className="flex-1 overflow-y-auto">
            {activeTab === 'citizen' && (
              <CitizenDashboard
                complaints={complaints}
                onOpenSubmit={() => setActiveTab('submit')}
                onSelectComplaint={handleSelectComplaint}
                loading={loading}
              />
            )}

            {activeTab === 'submit' && (
              <SubmitComplaintPage
                onComplaintCreated={handleComplaintCreated}
                onNavigate={(tab) => setActiveTab(tab)}
              />
            )}

            {activeTab === 'admin' && (
              <AdminDashboard
                stats={stats}
                departmentStats={departmentStats}
                complaints={complaints}
                onSelectComplaint={handleSelectComplaint}
                onOpenStatusModal={(c) => setStatusModalComplaint(c)}
                onNavigate={(tab) => setActiveTab(tab)}
                loading={loading}
                onRefresh={loadData}
              />
            )}

            {activeTab === 'management' && (
              <ComplaintManagementPage
                complaints={complaints}
                onSelectComplaint={handleSelectComplaint}
                onOpenStatusModal={(c) => setStatusModalComplaint(c)}
                onDeleteComplaint={handleDeleteComplaint}
                loading={loading}
                onRefresh={loadData}
              />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsPage
                stats={stats}
                departmentStats={departmentStats}
                onRefresh={loadData}
                loading={loading}
              />
            )}
          </main>
        </div>
      )}

      {/* Dossier Detail Modal */}
      <ComplaintDetailModal
        isOpen={!!selectedComplaint}
        complaint={selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
        onOpenStatusModal={(c) => setStatusModalComplaint(c)}
        onDelete={handleDeleteComplaint}
        activeRole={activeRole}
      />

      {/* Status Update Modal */}
      <StatusUpdateModal
        isOpen={!!statusModalComplaint}
        complaint={statusModalComplaint}
        onClose={() => setStatusModalComplaint(null)}
        onUpdateStatus={handleUpdateStatus}
        loading={statusUpdating}
      />

      {/* Quick Track Modal */}
      <TrackComplaintModal
        isOpen={trackModalOpen}
        onClose={() => setTrackModalOpen(false)}
        onSelectComplaint={handleSelectComplaint}
      />
    </div>
  );
}
