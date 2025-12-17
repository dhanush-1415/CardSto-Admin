/**
 * Customer Service
 * Service functions for customer management API
 * Returns static data instead of making actual API calls
 */

import { mockCustomersData, mockActivitiesData, mockStorageData } from '@/data/customers';
import { API_CONFIG } from '@/api/config';

/**
 * Simulate API delay
 */
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Filter customers based on search and filters
 */
const filterCustomers = (customers, filters) => {
  let filtered = [...customers];

  // Search filter
  if (filters.searchText) {
    const searchLower = filters.searchText.toLowerCase();
    filtered = filtered.filter(customer => 
      customer.firstName?.toLowerCase().includes(searchLower) ||
      customer.lastName?.toLowerCase().includes(searchLower) ||
      customer.email?.toLowerCase().includes(searchLower) ||
      customer.mobileNo?.includes(searchLower)
    );
  }

  // Account status filter
  if (filters.accountStatus) {
    filtered = filtered.filter(customer => 
      customer.accountStatus === filters.accountStatus
    );
  }

  // Date range filters
  if (filters.createdFrom) {
    const fromDate = new Date(filters.createdFrom);
    filtered = filtered.filter(customer => 
      new Date(customer.createdDate) >= fromDate
    );
  }

  if (filters.createdTo) {
    const toDate = new Date(filters.createdTo);
    filtered = filtered.filter(customer => 
      new Date(customer.createdDate) <= toDate
    );
  }

  return filtered;
};

/**
 * Sort customers
 */
const sortCustomers = (customers, sortBy, sortDir) => {
  const sorted = [...customers];
  const direction = sortDir === 'asc' ? 1 : -1;

  sorted.sort((a, b) => {
    let aVal, bVal;

    switch (sortBy) {
      case 'firstname':
        aVal = a.firstName || '';
        bVal = b.firstName || '';
        break;
      case 'lastname':
        aVal = a.lastName || '';
        bVal = b.lastName || '';
        break;
      case 'email':
        aVal = a.email || '';
        bVal = b.email || '';
        break;
      case 'accountstatus':
        aVal = a.accountStatus || '';
        bVal = b.accountStatus || '';
        break;
      case 'lastlogindate':
        aVal = new Date(a.lastLoginDate || 0);
        bVal = new Date(b.lastLoginDate || 0);
        break;
      case 'createddate':
      default:
        aVal = new Date(a.createdDate || 0);
        bVal = new Date(b.createdDate || 0);
        break;
    }

    if (aVal < bVal) return -1 * direction;
    if (aVal > bVal) return 1 * direction;
    return 0;
  });

  return sorted;
};

/**
 * Get Customers List
 * GET /api/admin/customers
 */
export const getCustomers = async (params = {}) => {
  await delay(500);

  const {
    searchText = null,
    accountStatus = null,
    createdFrom = null,
    createdTo = null,
    page = 1,
    pageSize = 25,
    sortBy = 'createddate',
    sortDir = 'desc',
  } = params;

  // Filter customers
  let filtered = filterCustomers(mockCustomersData, {
    searchText,
    accountStatus,
    createdFrom,
    createdTo,
  });

  // Sort customers
  filtered = sortCustomers(filtered, sortBy, sortDir);

  // Paginate
  const totalCount = filtered.length;
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const items = filtered.slice(startIndex, endIndex);

  return {
    items,
    totalCount,
    page: parseInt(page),
    pageSize: parseInt(pageSize),
  };
};

/**
 * Get Customer by ID
 * GET /api/admin/customers/{id}
 */
export const getCustomerById = async (id) => {
  await delay(300);

  const customer = mockCustomersData.find(c => c.id === parseInt(id));

  if (!customer) {
    throw {
      status: 404,
      message: 'The requested resource was not found.',
    };
  }

  return customer;
};

/**
 * Update Customer
 * PUT /api/admin/customers/{id}
 */
export const updateCustomer = async (id, data) => {
  await delay(500);

  const customerIndex = mockCustomersData.findIndex(c => c.id === parseInt(id));

  if (customerIndex === -1) {
    throw {
      status: 404,
      message: 'The requested resource was not found.',
    };
  }

  // Validate required fields
  if (!data.userId || data.userId !== parseInt(id)) {
    throw {
      status: 400,
      message: 'The request is invalid.',
      modelState: {
        'dto.UserId': ['UserId must match the customer ID in the URL.']
      }
    };
  }

  // Validate email format if provided
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw {
      status: 400,
      message: 'The request is invalid.',
      modelState: {
        'dto.Email': ['The Email field is not a valid e-mail address.']
      }
    };
  }

  // Update customer (in real app, this would update the database)
  const updatedCustomer = {
    ...mockCustomersData[customerIndex],
    ...data,
    updatedDate: new Date().toISOString(),
  };

  // In a real app, you would update the database here
  // For now, we just return success
  return {
    success: true,
  };
};

/**
 * Get Customer Activities
 * GET /api/admin/customers/{id}/activities
 */
export const getCustomerActivities = async (id, params = {}) => {
  await delay(400);

  const { page = 1, pageSize = 25 } = params;

  const activities = mockActivitiesData[parseInt(id)] || [];

  // Paginate
  const totalCount = activities.length;
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const items = activities.slice(startIndex, endIndex);

  return {
    items,
    totalCount,
    page: parseInt(page),
    pageSize: parseInt(pageSize),
  };
};

/**
 * Get Customer Storage
 * GET /api/admin/customers/{id}/storage
 */
export const getCustomerStorage = async (id) => {
  await delay(300);

  const storage = mockStorageData[parseInt(id)];

  if (!storage) {
    throw {
      status: 404,
      message: 'The requested resource was not found.',
    };
  }

  return storage;
};

export default {
  getCustomers,
  getCustomerById,
  updateCustomer,
  getCustomerActivities,
  getCustomerStorage,
};



