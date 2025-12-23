import { QueryClient } from '@tanstack/react-query';

// Enhanced React Query configuration
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Stale time - how long data is considered fresh (5 minutes)
      staleTime: 5 * 60 * 1000,
      
      // Cache time - how long data stays in cache when unused (10 minutes)
      gcTime: 10 * 60 * 1000,
      
      // Retry configuration with exponential backoff
      retry: (failureCount, error: any) => {
        // Don't retry on 4xx errors (client errors)
        if (error?.status >= 400 && error?.status < 500) {
          return false;
        }
        
        // Retry up to 3 times for other errors
        return failureCount < 3;
      },
      
      // Exponential backoff delay
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      
      // Don't refetch on window focus in development
      refetchOnWindowFocus: process.env.NODE_ENV === 'production',
      
      // Refetch on reconnect
      refetchOnReconnect: true,
      
      // Refetch on mount if data is stale
      refetchOnMount: true,
      
      // Network mode - fail fast on network errors
      networkMode: 'online',
    },
    mutations: {
      // Retry mutations once
      retry: 1,
      
      // Network mode for mutations
      networkMode: 'online',
      
      // Global error handling for mutations
      onError: (error: any) => {
        console.error('Mutation error:', error);
        
        // You can add global error handling here
        // For example, show a toast notification
        if (error?.status === 401) {
          // Handle unauthorized errors
          console.warn('Unauthorized mutation attempt');
        } else if (error?.status >= 500) {
          // Handle server errors
          console.error('Server error during mutation');
        }
      },
      
      // Global success handling for mutations
      onSuccess: (data: any, variables: any, context: any) => {
        console.log('Mutation successful:', { data, variables, context });
      }
    }
  }
});

// Query key factory for consistent key generation
export const queryKeys = {
  // Auth queries
  auth: {
    user: () => ['auth', 'user'] as const,
    check: () => ['auth', 'check'] as const,
  },
  
  // Inquiry queries
  inquiries: {
    all: () => ['inquiries'] as const,
    lists: () => [...queryKeys.inquiries.all(), 'list'] as const,
    list: (filters: Record<string, any>) => [...queryKeys.inquiries.lists(), filters] as const,
    details: () => [...queryKeys.inquiries.all(), 'detail'] as const,
    detail: (id: string) => [...queryKeys.inquiries.details(), id] as const,
    stats: () => [...queryKeys.inquiries.all(), 'stats'] as const,
  },
  
  // Dashboard queries
  dashboard: {
    all: () => ['dashboard'] as const,
    stats: () => [...queryKeys.dashboard.all(), 'stats'] as const,
    analytics: () => [...queryKeys.dashboard.all(), 'analytics'] as const,
  },
  
  // Course queries
  courses: {
    all: () => ['courses'] as const,
    lists: () => [...queryKeys.courses.all(), 'list'] as const,
    list: (brand?: string) => [...queryKeys.courses.lists(), brand || 'all'] as const,
    details: () => [...queryKeys.courses.all(), 'detail'] as const,
    detail: (id: string) => [...queryKeys.courses.details(), id] as const,
  },
  
  // User queries
  users: {
    all: () => ['users'] as const,
    lists: () => [...queryKeys.users.all(), 'list'] as const,
    list: (filters: Record<string, any>) => [...queryKeys.users.lists(), filters] as const,
    details: () => [...queryKeys.users.all(), 'detail'] as const,
    detail: (id: string) => [...queryKeys.users.details(), id] as const,
    profile: () => [...queryKeys.users.all(), 'profile'] as const,
  }
};

// Prefetch utilities
export const prefetchQueries = {
  // Prefetch dashboard data
  dashboard: async () => {
    await queryClient.prefetchQuery({
      queryKey: queryKeys.dashboard.stats(),
      queryFn: () => fetch('/api/dashboard/stats').then(res => res.json()),
      staleTime: 5 * 60 * 1000, // 5 minutes
    });
  },
  
  // Prefetch inquiries list
  inquiries: async (filters: Record<string, any> = {}) => {
    await queryClient.prefetchQuery({
      queryKey: queryKeys.inquiries.list(filters),
      queryFn: () => {
        const params = new URLSearchParams(filters);
        return fetch(`/api/inquiries?${params}`).then(res => res.json());
      },
      staleTime: 2 * 60 * 1000, // 2 minutes
    });
  },
  
  // Prefetch courses
  courses: async (brand?: string) => {
    await queryClient.prefetchQuery({
      queryKey: queryKeys.courses.list(brand),
      queryFn: () => {
        const url = brand ? `/api/courses?brand=${brand}` : '/api/courses';
        return fetch(url).then(res => res.json());
      },
      staleTime: 30 * 60 * 1000, // 30 minutes
    });
  }
};

// Cache invalidation utilities
export const invalidateQueries = {
  // Invalidate all inquiry-related queries
  inquiries: () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.inquiries.all() });
    queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.stats() });
  },
  
  // Invalidate specific inquiry
  inquiry: (id: string) => {
    queryClient.invalidateQueries({ queryKey: queryKeys.inquiries.detail(id) });
    queryClient.invalidateQueries({ queryKey: queryKeys.inquiries.lists() });
    queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.stats() });
  },
  
  // Invalidate dashboard
  dashboard: () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all() });
  },
  
  // Invalidate auth
  auth: () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.auth.user() });
  },
  
  // Invalidate all queries
  all: () => {
    queryClient.invalidateQueries();
  }
};

// Optimistic update utilities
export const optimisticUpdates = {
  // Optimistically update inquiry status
  updateInquiryStatus: (inquiryId: string, newStatus: string, filters: Record<string, any>) => {
    const queryKey = queryKeys.inquiries.list(filters);
    
    queryClient.setQueryData(queryKey, (old: any) => {
      if (!old?.data) return old;
      
      return {
        ...old,
        data: old.data.map((inquiry: any) =>
          inquiry._id === inquiryId
            ? { ...inquiry, status: newStatus, updatedAt: new Date().toISOString() }
            : inquiry
        )
      };
    });
    
    return () => {
      // Rollback function
      queryClient.invalidateQueries({ queryKey });
    };
  },
  
  // Optimistically add new inquiry
  addInquiry: (newInquiry: any, filters: Record<string, any>) => {
    const queryKey = queryKeys.inquiries.list(filters);
    
    queryClient.setQueryData(queryKey, (old: any) => {
      if (!old?.data) return old;
      
      return {
        ...old,
        data: [newInquiry, ...old.data],
        totalCount: old.totalCount + 1
      };
    });
    
    return () => {
      // Rollback function
      queryClient.invalidateQueries({ queryKey });
    };
  }
};

// Error handling utilities
export const errorHandlers = {
  // Handle query errors
  onQueryError: (error: any, query: any) => {
    console.error('Query error:', { error, queryKey: query.queryKey });
    
    // Handle specific error types
    if (error?.status === 401) {
      // Redirect to login or refresh token
      console.warn('Unauthorized query, redirecting to login');
    } else if (error?.status >= 500) {
      // Show server error message
      console.error('Server error in query');
    }
  },
  
  // Handle mutation errors
  onMutationError: (error: any, variables: any, context: any) => {
    console.error('Mutation error:', { error, variables, context });
    
    // Rollback optimistic updates if context has rollback function
    if (context?.rollback) {
      context.rollback();
    }
  }
};

// Performance monitoring
export const performanceMonitoring = {
  // Log slow queries
  onQuerySuccess: (data: any, query: any) => {
    const duration = Date.now() - (query.state.dataUpdatedAt || 0);
    if (duration > 1000) { // Log queries taking more than 1 second
      console.warn('Slow query detected:', {
        queryKey: query.queryKey,
        duration: `${duration}ms`
      });
    }
  },
  
  // Monitor cache hit rates
  getCacheStats: () => {
    const cache = queryClient.getQueryCache();
    const queries = cache.getAll();
    
    const stats = {
      totalQueries: queries.length,
      staleQueries: queries.filter(q => q.isStale()).length,
      fetchingQueries: queries.filter(q => q.isFetching()).length,
      errorQueries: queries.filter(q => q.state.status === 'error').length,
    };
    
    return stats;
  }
};

export default queryClient;