/**
 * Centralized HTTP Client
 * Handles all API requests with consistent error handling and response formatting
 */

import { useAuthStore } from '@/store/authStore';

/**
 * Get authorization header
 */
const getAuthHeaders = () => {
  const token = useAuthStore.getState().getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

/**
 * Build query string from params
 */
const buildQueryString = (params) => {
  const queryParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      queryParams.append(key, value.toString());
    }
  });
  const queryString = queryParams.toString();
  return queryString ? `?${queryString}` : '';
};

/**
 * Handle API response
 */
const handleResponse = async (response) => {
  const contentType = response.headers.get('content-type');
  const isJson = contentType && contentType.includes('application/json');
  
  const data = isJson ? await response.json() : await response.text();
  
  if (!response.ok) {
    const error = {
      status: response.status,
      statusText: response.statusText,
      message: data?.message || 'An error occurred',
      data: data,
    };
    throw error;
  }
  
  return data;
};

/**
 * GET request
 */
export const get = async (url, params = {}) => {
  try {
    const queryString = buildQueryString(params);
    const fullUrl = `${url}${queryString}`;
    
    const response = await fetch(fullUrl, {
      method: 'GET',
      headers: {
        ...getAuthHeaders(),
      },
    });
    
    return handleResponse(response);
  } catch (error) {
    console.error('GET request failed:', error);
    throw error;
  }
};

/**
 * POST request
 */
export const post = async (url, data = {}) => {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify(data),
    });
    
    return handleResponse(response);
  } catch (error) {
    console.error('POST request failed:', error);
    throw error;
  }
};

/**
 * PUT request
 */
export const put = async (url, data = {}) => {
  try {
    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify(data),
    });
    
    return handleResponse(response);
  } catch (error) {
    console.error('PUT request failed:', error);
    throw error;
  }
};

/**
 * DELETE request
 */
export const del = async (url) => {
  try {
    const response = await fetch(url, {
      method: 'DELETE',
      headers: {
        ...getAuthHeaders(),
      },
    });
    
    return handleResponse(response);
  } catch (error) {
    console.error('DELETE request failed:', error);
    throw error;
  }
};

/**
 * PATCH request
 */
export const patch = async (url, data = {}) => {
  try {
    const response = await fetch(url, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify(data),
    });
    
    return handleResponse(response);
  } catch (error) {
    console.error('PATCH request failed:', error);
    throw error;
  }
};

export default {
  get,
  post,
  put,
  delete: del,
  patch,
};



