/**
 * Customer Store (Zustand)
 * Centralized state management for customer operations
 */

import { create } from 'zustand';
import { 
  getCustomers, 
  getCustomerById, 
  updateCustomer,
  getCustomerActivities,
  getCustomerStorage 
} from '@/api/services/customerService';

export const useCustomerStore = create((set, get) => ({
  // State
  customers: [],
  selectedCustomer: null,
  customerActivities: [],
  customerStorage: null,
  pagination: {
    page: 1,
    pageSize: 25,
    totalCount: 0,
  },
  filters: {
    searchText: '',
    accountStatus: null,
    createdFrom: null,
    createdTo: null,
    sortBy: 'createddate',
    sortDir: 'desc',
  },
  loading: false,
  error: null,

  // Actions
  /**
   * Fetch customers list with filters and pagination
   */
  fetchCustomers: async (params = {}) => {
    set({ loading: true, error: null });
    try {
      const currentFilters = get().filters;
      const currentPagination = get().pagination;
      
      const response = await getCustomers({
        ...currentFilters,
        ...params,
        page: params.page || currentPagination.page,
        pageSize: params.pageSize || currentPagination.pageSize,
      });

      set({
        customers: response.items,
        pagination: {
          page: response.page,
          pageSize: response.pageSize,
          totalCount: response.totalCount,
        },
        loading: false,
        error: null,
      });

      return { success: true, data: response };
    } catch (error) {
      set({ 
        loading: false, 
        error: error.message || 'Failed to fetch customers',
        customers: [],
      });
      return { success: false, error: error.message || 'Failed to fetch customers' };
    }
  },

  /**
   * Fetch customer by ID
   */
  fetchCustomerById: async (id) => {
    set({ loading: true, error: null });
    try {
      const customer = await getCustomerById(id);
      set({ 
        selectedCustomer: customer, 
        loading: false, 
        error: null 
      });
      return { success: true, data: customer };
    } catch (error) {
      set({ 
        loading: false, 
        error: error.message || 'Failed to fetch customer',
        selectedCustomer: null,
      });
      return { success: false, error: error.message || 'Failed to fetch customer' };
    }
  },

  /**
   * Update customer
   */
  updateCustomer: async (id, data) => {
    set({ loading: true, error: null });
    try {
      const response = await updateCustomer(id, data);
      
      // Refresh customer list and selected customer
      await get().fetchCustomers();
      if (get().selectedCustomer?.id === parseInt(id)) {
        await get().fetchCustomerById(id);
      }

      set({ loading: false, error: null });
      return { success: true, data: response };
    } catch (error) {
      set({ 
        loading: false, 
        error: error.message || 'Failed to update customer',
      });
      return { 
        success: false, 
        error: error.message || 'Failed to update customer',
        modelState: error.modelState,
      };
    }
  },

  /**
   * Fetch customer activities
   */
  fetchCustomerActivities: async (id, params = {}) => {
    set({ loading: true, error: null });
    try {
      const response = await getCustomerActivities(id, params);
      set({ 
        customerActivities: response.items, 
        loading: false, 
        error: null 
      });
      return { success: true, data: response };
    } catch (error) {
      set({ 
        loading: false, 
        error: error.message || 'Failed to fetch activities',
        customerActivities: [],
      });
      return { success: false, error: error.message || 'Failed to fetch activities' };
    }
  },

  /**
   * Fetch customer storage
   */
  fetchCustomerStorage: async (id) => {
    set({ loading: true, error: null });
    try {
      const storage = await getCustomerStorage(id);
      set({ 
        customerStorage: storage, 
        loading: false, 
        error: null 
      });
      return { success: true, data: storage };
    } catch (error) {
      set({ 
        loading: false, 
        error: error.message || 'Failed to fetch storage',
        customerStorage: null,
      });
      return { success: false, error: error.message || 'Failed to fetch storage' };
    }
  },

  /**
   * Set filters
   */
  setFilters: (filters) => {
    set((state) => ({
      filters: { ...state.filters, ...filters },
    }));
  },

  /**
   * Reset filters
   */
  resetFilters: () => {
    set({
      filters: {
        searchText: '',
        accountStatus: null,
        createdFrom: null,
        createdTo: null,
        sortBy: 'createddate',
        sortDir: 'desc',
      },
    });
  },

  /**
   * Clear selected customer
   */
  clearSelectedCustomer: () => {
    set({ selectedCustomer: null, customerActivities: [], customerStorage: null });
  },

  /**
   * Set pagination
   */
  setPagination: (pagination) => {
    set((state) => ({
      pagination: { ...state.pagination, ...pagination },
    }));
  },
}));



