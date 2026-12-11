const getApiBase = () => {
  if (import.meta.env.VITE_API_URL) return import.meta.env.VITE_API_URL;
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:8080/api/v1';
  }
  return 'https://api.limitlesshoops.dev/api/v1';
};
const API_BASE = getApiBase();

export const api = {
  getSiteContent: () => fetch(`${API_BASE}/site-content`, { cache: 'no-store' }).then(r => {
    if (!r.ok) throw new Error('Failed to fetch site content');
    return r.json();
  }),
  getReviews: () => fetch(`${API_BASE}/reviews`, { cache: 'no-store' }).then(r => {
    if (!r.ok) throw new Error('Failed to fetch reviews');
    return r.json();
  }),
  getFeaturedReviews: () => fetch(`${API_BASE}/reviews/featured`, { cache: 'no-store' }).then(r => {
    if (!r.ok) throw new Error('Failed to fetch featured reviews');
    return r.json();
  }),
  getServices: () => fetch(`${API_BASE}/services`, { cache: 'no-store' }).then(r => {
    if (!r.ok) throw new Error('Failed to fetch services');
    return r.json();
  }),
  getLegal: () => fetch(`${API_BASE}/legal`, { cache: 'no-store' }).then(r => {
    if (!r.ok) throw new Error('Failed to fetch legal sections');
    return r.json();
  }),
  getLandingStaff: () => fetch(`${API_BASE}/landing-page/staff`, { cache: 'no-store' }).then(r => {
    if (!r.ok) throw new Error('Failed to fetch staff');
    return r.json();
  }),
  getSystemStatus: () => fetch(`${API_BASE}/system-status`, { cache: 'no-store' }).then(r => {
    if (!r.ok) throw new Error('Failed to fetch system status');
    return r.json();
  }),
};
