const Redis = require('ioredis');

class RedisClient {
  constructor() {
    this.client = null;
    this.isConnected = false;
  }

  async connect() {
    try {
      const redisConfig = {
        host: process.env.REDIS_HOST || 'localhost',
        port: process.env.REDIS_PORT || 6379,
        password: process.env.REDIS_PASSWORD || undefined,
        db: process.env.REDIS_DB || 0,
        retryDelayOnFailover: 100,
        maxRetriesPerRequest: 3,
        lazyConnect: true,
        keepAlive: 30000,
        connectTimeout: 10000,
        commandTimeout: 5000,
        retryDelayOnClusterDown: 300,
        retryDelayOnFailover: 100,
        maxRetriesPerRequest: null,
        enableReadyCheck: false,
        showFriendlyErrorStack: true
      };

      // Use Redis URL if provided (for production)
      if (process.env.REDIS_URL) {
        this.client = new Redis(process.env.REDIS_URL, {
          ...redisConfig,
          tls: process.env.NODE_ENV === 'production' ? {} : undefined
        });
      } else {
        this.client = new Redis(redisConfig);
      }

      // Event listeners
      this.client.on('connect', () => {
        console.log('📡 Redis connecting...');
      });

      this.client.on('ready', () => {
        console.log('✅ Redis connected successfully');
        this.isConnected = true;
      });

      this.client.on('error', (error) => {
        console.error('❌ Redis connection error:', error.message);
        this.isConnected = false;
      });

      this.client.on('close', () => {
        console.log('🔌 Redis connection closed');
        this.isConnected = false;
      });

      this.client.on('reconnecting', () => {
        console.log('🔄 Redis reconnecting...');
      });

      // Test connection
      await this.client.ping();
      
    } catch (error) {
      console.error('❌ Failed to connect to Redis:', error.message);
      // Don't throw error - app should work without Redis
      this.client = null;
    }
  }

  async disconnect() {
    if (this.client) {
      await this.client.quit();
      this.client = null;
      this.isConnected = false;
    }
  }

  // Cache operations
  async get(key) {
    if (!this.client || !this.isConnected) return null;
    
    try {
      const value = await this.client.get(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('Redis GET error:', error.message);
      return null;
    }
  }

  async set(key, value, ttl = 3600) {
    if (!this.client || !this.isConnected) return false;
    
    try {
      const serialized = JSON.stringify(value);
      if (ttl) {
        await this.client.setex(key, ttl, serialized);
      } else {
        await this.client.set(key, serialized);
      }
      return true;
    } catch (error) {
      console.error('Redis SET error:', error.message);
      return false;
    }
  }

  async del(key) {
    if (!this.client || !this.isConnected) return false;
    
    try {
      await this.client.del(key);
      return true;
    } catch (error) {
      console.error('Redis DEL error:', error.message);
      return false;
    }
  }

  async exists(key) {
    if (!this.client || !this.isConnected) return false;
    
    try {
      const result = await this.client.exists(key);
      return result === 1;
    } catch (error) {
      console.error('Redis EXISTS error:', error.message);
      return false;
    }
  }

  // Hash operations
  async hget(key, field) {
    if (!this.client || !this.isConnected) return null;
    
    try {
      const value = await this.client.hget(key, field);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('Redis HGET error:', error.message);
      return null;
    }
  }

  async hset(key, field, value, ttl) {
    if (!this.client || !this.isConnected) return false;
    
    try {
      const serialized = JSON.stringify(value);
      await this.client.hset(key, field, serialized);
      
      if (ttl) {
        await this.client.expire(key, ttl);
      }
      
      return true;
    } catch (error) {
      console.error('Redis HSET error:', error.message);
      return false;
    }
  }

  async hgetall(key) {
    if (!this.client || !this.isConnected) return {};
    
    try {
      const hash = await this.client.hgetall(key);
      const result = {};
      
      for (const [field, value] of Object.entries(hash)) {
        try {
          result[field] = JSON.parse(value);
        } catch {
          result[field] = value;
        }
      }
      
      return result;
    } catch (error) {
      console.error('Redis HGETALL error:', error.message);
      return {};
    }
  }

  // List operations
  async lpush(key, value) {
    if (!this.client || !this.isConnected) return false;
    
    try {
      const serialized = JSON.stringify(value);
      await this.client.lpush(key, serialized);
      return true;
    } catch (error) {
      console.error('Redis LPUSH error:', error.message);
      return false;
    }
  }

  async lrange(key, start = 0, stop = -1) {
    if (!this.client || !this.isConnected) return [];
    
    try {
      const values = await this.client.lrange(key, start, stop);
      return values.map(value => {
        try {
          return JSON.parse(value);
        } catch {
          return value;
        }
      });
    } catch (error) {
      console.error('Redis LRANGE error:', error.message);
      return [];
    }
  }

  // Set operations
  async sadd(key, member) {
    if (!this.client || !this.isConnected) return false;
    
    try {
      await this.client.sadd(key, JSON.stringify(member));
      return true;
    } catch (error) {
      console.error('Redis SADD error:', error.message);
      return false;
    }
  }

  async smembers(key) {
    if (!this.client || !this.isConnected) return [];
    
    try {
      const members = await this.client.smembers(key);
      return members.map(member => {
        try {
          return JSON.parse(member);
        } catch {
          return member;
        }
      });
    } catch (error) {
      console.error('Redis SMEMBERS error:', error.message);
      return [];
    }
  }

  // Increment operations
  async incr(key) {
    if (!this.client || !this.isConnected) return 0;
    
    try {
      return await this.client.incr(key);
    } catch (error) {
      console.error('Redis INCR error:', error.message);
      return 0;
    }
  }

  async incrby(key, increment) {
    if (!this.client || !this.isConnected) return 0;
    
    try {
      return await this.client.incrby(key, increment);
    } catch (error) {
      console.error('Redis INCRBY error:', error.message);
      return 0;
    }
  }

  // Expire operations
  async expire(key, seconds) {
    if (!this.client || !this.isConnected) return false;
    
    try {
      await this.client.expire(key, seconds);
      return true;
    } catch (error) {
      console.error('Redis EXPIRE error:', error.message);
      return false;
    }
  }

  async ttl(key) {
    if (!this.client || !this.isConnected) return -1;
    
    try {
      return await this.client.ttl(key);
    } catch (error) {
      console.error('Redis TTL error:', error.message);
      return -1;
    }
  }

  // Flush operations (use with caution)
  async flushdb() {
    if (!this.client || !this.isConnected) return false;
    
    try {
      await this.client.flushdb();
      return true;
    } catch (error) {
      console.error('Redis FLUSHDB error:', error.message);
      return false;
    }
  }

  // Health check
  async ping() {
    if (!this.client || !this.isConnected) return false;
    
    try {
      const result = await this.client.ping();
      return result === 'PONG';
    } catch (error) {
      console.error('Redis PING error:', error.message);
      return false;
    }
  }

  // Get client info
  getInfo() {
    return {
      isConnected: this.isConnected,
      hasClient: !!this.client,
      status: this.client?.status || 'disconnected'
    };
  }
}

// Create singleton instance
const redisClient = new RedisClient();

module.exports = redisClient;