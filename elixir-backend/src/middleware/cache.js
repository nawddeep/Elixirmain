const redisClient = require('../config/redis');

/**
 * Cache middleware for API responses
 * @param {number} ttl - Time to live in seconds (default: 300 = 5 minutes)
 * @param {function} keyGenerator - Function to generate cache key
 */
const cache = (ttl = 300, keyGenerator = null) => {
  return async (req, res, next) => {
    // Skip caching if Redis is not available
    if (!redisClient.isConnected) {
      return next();
    }

    // Generate cache key
    let cacheKey;
    if (keyGenerator && typeof keyGenerator === 'function') {
      cacheKey = keyGenerator(req);
    } else {
      // Default key generation
      const { method, originalUrl, user } = req;
      const userId = user?.id || 'anonymous';
      cacheKey = `cache:${method}:${originalUrl}:${userId}`;
    }

    try {
      // Try to get cached response
      const cachedResponse = await redisClient.get(cacheKey);
      
      if (cachedResponse) {
        console.log(`📦 Cache HIT: ${cacheKey}`);
        return res.json(cachedResponse);
      }

      console.log(`📭 Cache MISS: ${cacheKey}`);

      // Store original res.json method
      const originalJson = res.json;

      // Override res.json to cache the response
      res.json = function(data) {
        // Only cache successful responses
        if (res.statusCode >= 200 && res.statusCode < 300) {
          redisClient.set(cacheKey, data, ttl).catch(error => {
            console.error('Cache SET error:', error.message);
          });
        }

        // Call original json method
        return originalJson.call(this, data);
      };

      next();
    } catch (error) {
      console.error('Cache middleware error:', error.message);
      next();
    }
  };
};

/**
 * Cache invalidation middleware
 * @param {string|array} patterns - Cache key patterns to invalidate
 */
const invalidateCache = (patterns) => {
  return async (req, res, next) => {
    if (!redisClient.isConnected) {
      return next();
    }

    const patternsArray = Array.isArray(patterns) ? patterns : [patterns];

    try {
      for (const pattern of patternsArray) {
        // Generate pattern based on request if it's a function
        const cachePattern = typeof pattern === 'function' ? pattern(req) : pattern;
        
        // For now, we'll use a simple approach - in production, use Redis SCAN
        // This is a simplified version - in production, implement proper pattern matching
        await redisClient.del(cachePattern);
        console.log(`🗑️ Cache invalidated: ${cachePattern}`);
      }
    } catch (error) {
      console.error('Cache invalidation error:', error.message);
    }

    next();
  };
};

/**
 * Specific cache configurations for different endpoints
 */
const cacheConfigs = {
  // Dashboard stats - cache for 5 minutes
  dashboardStats: cache(300, (req) => `dashboard:stats:${req.user?.id}`),
  
  // Inquiries list - cache for 2 minutes
  inquiriesList: cache(120, (req) => {
    const { page = 1, limit = 20, status, brand, course, search } = req.query;
    return `inquiries:list:${page}:${limit}:${status || 'all'}:${brand || 'all'}:${course || 'all'}:${search || 'none'}`;
  }),
  
  // Course data - cache for 1 hour
  courses: cache(3600, () => 'courses:all'),
  
  // User profile - cache for 10 minutes
  userProfile: cache(600, (req) => `user:profile:${req.user?.id}`),
  
  // Public data - cache for 30 minutes
  publicData: cache(1800, (req) => `public:${req.originalUrl}`),
};

/**
 * Cache invalidation patterns for different operations
 */
const invalidationPatterns = {
  // Invalidate inquiry-related caches
  inquiryCreated: [
    'inquiries:list:*',
    'dashboard:stats:*'
  ],
  
  inquiryUpdated: [
    'inquiries:list:*',
    'dashboard:stats:*'
  ],
  
  inquiryDeleted: [
    'inquiries:list:*',
    'dashboard:stats:*'
  ],
  
  // Invalidate user-related caches
  userUpdated: (req) => [`user:profile:${req.user?.id}`],
  
  // Invalidate course-related caches
  courseUpdated: ['courses:all', 'public:*']
};

/**
 * Warm up cache with frequently accessed data
 */
const warmUpCache = async () => {
  if (!redisClient.isConnected) {
    console.log('⚠️ Redis not connected, skipping cache warm-up');
    return;
  }

  try {
    console.log('🔥 Warming up cache...');
    
    // Warm up dashboard stats for admin users
    // This would typically be done with actual data
    const adminUsers = ['admin']; // In real app, get from database
    
    for (const userId of adminUsers) {
      const cacheKey = `dashboard:stats:${userId}`;
      const exists = await redisClient.exists(cacheKey);
      
      if (!exists) {
        // In real implementation, fetch actual stats
        const mockStats = {
          totalInquiries: 0,
          newInquiries: 0,
          contactedInquiries: 0,
          enrolledStudents: 0,
          conversionRate: 0
        };
        
        await redisClient.set(cacheKey, mockStats, 300);
      }
    }
    
    console.log('✅ Cache warm-up completed');
  } catch (error) {
    console.error('❌ Cache warm-up failed:', error.message);
  }
};

/**
 * Clear all cache
 */
const clearAllCache = async () => {
  if (!redisClient.isConnected) {
    return false;
  }

  try {
    await redisClient.flushdb();
    console.log('🗑️ All cache cleared');
    return true;
  } catch (error) {
    console.error('Cache clear error:', error.message);
    return false;
  }
};

/**
 * Get cache statistics
 */
const getCacheStats = async () => {
  if (!redisClient.isConnected) {
    return { connected: false };
  }

  try {
    const info = redisClient.getInfo();
    const ping = await redisClient.ping();
    
    return {
      connected: info.isConnected,
      status: info.status,
      ping: ping ? 'PONG' : 'FAILED'
    };
  } catch (error) {
    return {
      connected: false,
      error: error.message
    };
  }
};

/**
 * Cache health check middleware
 */
const cacheHealthCheck = async (req, res, next) => {
  const stats = await getCacheStats();
  req.cacheHealth = stats;
  next();
};

module.exports = {
  cache,
  invalidateCache,
  cacheConfigs,
  invalidationPatterns,
  warmUpCache,
  clearAllCache,
  getCacheStats,
  cacheHealthCheck
};