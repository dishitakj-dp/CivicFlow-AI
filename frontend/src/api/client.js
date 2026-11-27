// CivicFlow AI - Enterprise REST Client
// API_BASE reads from env var in production builds (set by Netlify)
// Falls back to '/api' for local dev (proxied by Vite)

const API_BASE = import.meta.env.VITE_API_URL || '/api';

/**
 * Handle API responses with robust error parsing
 */
async function handleResponse(response) {
  if (!response.ok) {
    let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
    try {
      const errorJson = await response.json();
      errorMessage = errorJson.message || errorJson.error || errorMessage;
      if (errorJson.details && Array.isArray(errorJson.details)) {
        errorMessage += ` (${errorJson.details.join(', ')})`;
      }
    } catch (e) {
      // Non-JSON response
    }
    throw new Error(errorMessage);
  }
  return response.json();
}

export const api = {
  // Complaints API
  async getComplaints(filters = {}) {
    const params = new URLSearchParams();
    if (filters.status && filters.status !== 'ALL') params.append('status', filters.status);
    if (filters.department && filters.department !== 'ALL') params.append('department', filters.department);
    if (filters.priority && filters.priority !== 'ALL') params.append('priority', filters.priority);
    if (filters.search) params.append('search', filters.search);
    if (filters.overdue) params.append('overdue', 'true');

    const query = params.toString() ? `?${params.toString()}` : '';
    const res = await fetch(`${API_BASE}/complaints${query}`);
    return handleResponse(res);
  },

  async getComplaintById(id) {
    const res = await fetch(`${API_BASE}/complaints/${id}`);
    return handleResponse(res);
  },

  async getComplaintByTracking(trackingNumber) {
    const res = await fetch(`${API_BASE}/complaints/track/${encodeURIComponent(trackingNumber)}`);
    return handleResponse(res);
  },

  async createComplaint(payload) {
    const res = await fetch(`${API_BASE}/complaints`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async updateComplaintStatus(id, updatePayload) {
    const res = await fetch(`${API_BASE}/complaints/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatePayload),
    });
    return handleResponse(res);
  },

  async deleteComplaint(id) {
    const res = await fetch(`${API_BASE}/complaints/${id}`, {
      method: 'DELETE',
    });
    return handleResponse(res);
  },

  async previewClassification(title, description) {
    const res = await fetch(`${API_BASE}/complaints/classify-preview`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description }),
    });
    return handleResponse(res);
  },

  // Dashboard & Analytics API
  async getDashboardStats() {
    const res = await fetch(`${API_BASE}/dashboard/stats`);
    return handleResponse(res);
  },

  async getDepartmentStats() {
    const res = await fetch(`${API_BASE}/dashboard/departments`);
    return handleResponse(res);
  },
};
