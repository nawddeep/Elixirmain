const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const morgan = require('morgan');
const compression = require('compression');
require('dotenv').config();

// Import custom middleware
const { setupSecurity } = require('./src/middleware/security');
const { warmUpCache, cacheHealthCheck } = require('./src/middleware/cache');
const redisClient = require('./src/config/redis');

const app = express();

// ============================================
// TRUST PROXY (Important for rate limiting behind reverse proxy)
// ============================================
app.set('trust proxy', 1);

// ============================================
// SESSION CONFIGURATION
// ============================================
app.use(session({
  secret: process.env.SESSION_SECRET || 'elixir-education-secret-key',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    touchAfter: 24 * 3600 // lazy session update
  }),
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24 // 24 hours
  }
}));

// ============================================
// BASIC MIDDLEWARE
// ============================================
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(compression());

// Enhanced logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// ============================================
// SECURITY MIDDLEWARE
// ============================================
setupSecurity(app);

// ============================================
// DATABASE CONNECTION
// ============================================
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    maxPoolSize: 10, // Maintain up to 10 socket connections
    serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
    socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
    bufferCommands: false, // Disable mongoose buffering
    bufferMaxEntries: 0 // Disable mongoose buffering
})
.then(() => {
    console.log('✅ MongoDB Connected');
    // Create indexes after connection
    require('./src/scripts/createIndexes');
})
.catch(err => console.error('❌ MongoDB Connection Error:', err));

// ============================================
// REDIS CONNECTION
// ============================================
redisClient.connect().then(() => {
    // Warm up cache after Redis connection
    warmUpCache();
}).catch(err => {
    console.warn('⚠️ Redis connection failed, continuing without cache:', err.message);
});

// ============================================
// HEALTH CHECK MIDDLEWARE
// ============================================
app.use('/api/*', cacheHealthCheck);

// ============================================
// ROUTES
// ============================================
app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/inquiries', require('./src/routes/publicRoutes'));
app.use('/api/admin', require('./src/middleware/auth'), require('./src/routes/adminRoutes'));
app.use('/api/upload', require('./src/middleware/auth'), require('./src/routes/uploadRoutes'));

// Health check with detailed information
app.get('/health', async (req, res) => {
    const health = {
        status: 'OK',
        timestamp: new Date(),
        environment: process.env.NODE_ENV,
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        database: {
            status: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
            host: mongoose.connection.host,
            name: mongoose.connection.name
        },
        cache: req.cacheHealth || { connected: false }
    };

    // Check if all systems are healthy
    const isHealthy = health.database.status === 'connected';
    
    res.status(isHealthy ? 200 : 503).json(health);
});

// API documentation endpoint
app.get('/api', (req, res) => {
    res.json({
        name: 'Elixir Education API',
        version: '1.0.0',
        description: 'API for Elixir Education Group platform',
        endpoints: {
            auth: '/api/auth',
            inquiries: '/api/inquiries',
            admin: '/api/admin',
            upload: '/api/upload',
            health: '/health'
        },
        documentation: '/api-docs'
    });
});

// ============================================
// ERROR HANDLING
// ============================================
app.use(require('./src/middleware/errorHandler'));

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route not found',
        path: req.originalUrl,
        method: req.method
    });
});

// ============================================
// GRACEFUL SHUTDOWN
// ============================================
const gracefulShutdown = async (signal) => {
    console.log(`\n🛑 Received ${signal}. Starting graceful shutdown...`);
    
    try {
        // Close server
        server.close(() => {
            console.log('✅ HTTP server closed');
        });

        // Close database connection
        await mongoose.connection.close();
        console.log('✅ MongoDB connection closed');

        // Close Redis connection
        await redisClient.disconnect();
        console.log('✅ Redis connection closed');

        console.log('✅ Graceful shutdown completed');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error during shutdown:', error);
        process.exit(1);
    }
};

// Handle shutdown signals
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    console.error('❌ Uncaught Exception:', error);
    gracefulShutdown('uncaughtException');
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
    gracefulShutdown('unhandledRejection');
});

// ============================================
// START SERVER
// ============================================
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📊 Environment: ${process.env.NODE_ENV}`);
    console.log(`🔒 Security middleware enabled`);
    console.log(`📦 Cache system: ${redisClient.isConnected ? 'enabled' : 'disabled'}`);
    console.log(`🏥 Health check: http://localhost:${PORT}/health`);
});

module.exports = app;