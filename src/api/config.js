/**
 * API Configuration
 * Centralized configuration for all API endpoints
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export const API_CONFIG = {
  BASE_URL: API_BASE_URL,
  ENDPOINTS: {
    // Customer Management
    CUSTOMERS: {
      BASE: '/api/admin/customers',
      LIST: '/api/admin/customers',
      GET_BY_ID: (id) => `/api/admin/customers/${id}`,
      UPDATE: (id) => `/api/admin/customers/${id}`,
      ACTIVITIES: (id) => `/api/admin/customers/${id}/activities`,
      STORAGE: (id) => `/api/admin/customers/${id}/storage`,
    },
  },
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
  },
};

export default API_CONFIG;



