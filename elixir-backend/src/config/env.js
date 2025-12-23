const Joi = require('joi');

// Environment variable validation schema
const envSchema = Joi.object({
  // Server Configuration
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  
  PORT: Joi.number()
    .port()
    .default(5000),

  // Database Configuration
  MONGODB_URI: Joi.string()
    .uri()
    .required()
    .description('MongoDB connection string'),

  // Redis Configuration
  REDIS_URL: Joi.string()
    .uri()
    .optional()
    .description('Redis connection URL (optional)'),
  
  REDIS_HOST: Joi.string()
    .hostname()
    .default('localhost'),
  
  REDIS_PORT: Joi.number()
    .port()
    .default(6379),
  
  REDIS_PASSWORD: Joi.string()
    .optional()
    .description('Redis password (optional)'),
  
  REDIS_DB: Joi.number()
    .integer()
    .min(0)
    .max(15)
    .default(0),

  // JWT Configuration
  JWT_SECRET: Joi.string()
    .min(32)
    .required()
    .description('JWT secret key (minimum 32 characters)'),
  
  JWT_EXPIRE: Joi.string()
    .default('30d')
    .description('JWT expiration time'),

  // Session Configuration
  SESSION_SECRET: Joi.string()
    .min(32)
    .required()
    .description('Session secret key (minimum 32 characters)'),

  // Email Configuration
  SMTP_HOST: Joi.string()
    .hostname()
    .required()
    .description('SMTP server hostname'),
  
  SMTP_PORT: Joi.number()
    .port()
    .required()
    .description('SMTP server port'),
  
  SMTP_SECURE: Joi.boolean()
    .default(true)
    .description('Use secure connection (TLS)'),
  
  SMTP_USER: Joi.string()
    .email()
    .required()
    .description('SMTP username (email)'),
  
  SMTP_PASS: Joi.string()
    .required()
    .description('SMTP password'),
  
  FROM_EMAIL: Joi.string()
    .email()
    .required()
    .description('Default from email address'),
  
  FROM_NAME: Joi.string()
    .default('Elixir Education Group')
    .description('Default from name'),

  // Frontend Configuration
  CLIENT_URL: Joi.string()
    .uri()
    .default('http://localhost:3000')
    .description('Frontend application URL'),
  
  FRONTEND_URL: Joi.string()
    .uri()
    .optional()
    .description('Production frontend URL'),

  // File Upload Configuration
  MAX_FILE_SIZE: Joi.number()
    .integer()
    .positive()
    .default(10 * 1024 * 1024) // 10MB
    .description('Maximum file upload size in bytes'),
  
  UPLOAD_PATH: Joi.string()
    .default('./uploads')
    .description('File upload directory'),

  // Rate Limiting Configuration
  RATE_LIMIT_WINDOW_MS: Joi.number()
    .integer()
    .positive()
    .default(15 * 60 * 1000) // 15 minutes
    .description('Rate limit window in milliseconds'),
  
  RATE_LIMIT_MAX_REQUESTS: Joi.number()
    .integer()
    .positive()
    .default(100)
    .description('Maximum requests per window'),

  // Security Configuration
  BCRYPT_ROUNDS: Joi.number()
    .integer()
    .min(10)
    .max(15)
    .default(12)
    .description('Bcrypt hashing rounds'),

  // Logging Configuration
  LOG_LEVEL: Joi.string()
    .valid('error', 'warn', 'info', 'debug')
    .default('info')
    .description('Logging level'),

  // External Services
  TWILIO_ACCOUNT_SID: Joi.string()
    .optional()
    .description('Twilio Account SID for SMS'),
  
  TWILIO_AUTH_TOKEN: Joi.string()
    .optional()
    .description('Twilio Auth Token'),
  
  TWILIO_PHONE_NUMBER: Joi.string()
    .optional()
    .description('Twilio phone number'),

  // Analytics & Monitoring
  GOOGLE_ANALYTICS_ID: Joi.string()
    .optional()
    .description('Google Analytics tracking ID'),
  
  SENTRY_DSN: Joi.string()
    .uri()
    .optional()
    .description('Sentry error tracking DSN'),

  // Feature Flags
  ENABLE_CACHE: Joi.boolean()
    .default(true)
    .description('Enable Redis caching'),
  
  ENABLE_RATE_LIMITING: Joi.boolean()
    .default(true)
    .description('Enable rate limiting'),
  
  ENABLE_CORS: Joi.boolean()
    .default(true)
    .description('Enable CORS'),
  
  ENABLE_COMPRESSION: Joi.boolean()
    .default(true)
    .description('Enable response compression'),

  // Development Configuration
  ENABLE_SWAGGER: Joi.boolean()
    .default(false)
    .description('Enable Swagger API documentation'),
  
  ENABLE_MORGAN_LOGGING: Joi.boolean()
    .default(true)
    .description('Enable Morgan HTTP request logging'),

}).unknown(); // Allow unknown environment variables

/**
 * Validate and parse environment variables
 */
const validateEnv = () => {
  const { error, value: envVars } = envSchema.validate(process.env);

  if (error) {
    throw new Error(`❌ Config validation error: ${error.message}`);
  }

  return envVars;
};

/**
 * Get validated environment configuration
 */
const getConfig = () => {
  const env = validateEnv();

  return {
    // Server
    nodeEnv: env.NODE_ENV,
    port: env.PORT,
    isDevelopment: env.NODE_ENV === 'development',
    isProduction: env.NODE_ENV === 'production',
    isTest: env.NODE_ENV === 'test',

    // Database
    database: {
      uri: env.MONGODB_URI,
      options: {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        maxPoolSize: env.NODE_ENV === 'production' ? 10 : 5,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        bufferCommands: false,
        bufferMaxEntries: 0
      }
    },

    // Redis
    redis: {
      enabled: env.ENABLE_CACHE,
      url: env.REDIS_URL,
      host: env.REDIS_HOST,
      port: env.REDIS_PORT,
      password: env.REDIS_PASSWORD,
      db: env.REDIS_DB
    },

    // JWT
    jwt: {
      secret: env.JWT_SECRET,
      expiresIn: env.JWT_EXPIRE
    },

    // Session
    session: {
      secret: env.SESSION_SECRET,
      name: 'elixir.sid',
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: env.NODE_ENV === 'production',
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
      }
    },

    // Email
    email: {
      smtp: {
        host: env.SMTP_HOST,
        port: env.SMTP_PORT,
        secure: env.SMTP_SECURE,
        auth: {
          user: env.SMTP_USER,
          pass: env.SMTP_PASS
        }
      },
      from: {
        email: env.FROM_EMAIL,
        name: env.FROM_NAME
      }
    },

    // Frontend
    frontend: {
      url: env.CLIENT_URL,
      productionUrl: env.FRONTEND_URL
    },

    // File Upload
    upload: {
      maxSize: env.MAX_FILE_SIZE,
      path: env.UPLOAD_PATH,
      allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/csv']
    },

    // Rate Limiting
    rateLimit: {
      enabled: env.ENABLE_RATE_LIMITING,
      windowMs: env.RATE_LIMIT_WINDOW_MS,
      max: env.RATE_LIMIT_MAX_REQUESTS
    },

    // Security
    security: {
      bcryptRounds: env.BCRYPT_ROUNDS,
      cors: {
        enabled: env.ENABLE_CORS,
        origin: [env.CLIENT_URL, env.FRONTEND_URL].filter(Boolean),
        credentials: true
      }
    },

    // Logging
    logging: {
      level: env.LOG_LEVEL,
      enableMorgan: env.ENABLE_MORGAN_LOGGING
    },

    // External Services
    services: {
      twilio: {
        accountSid: env.TWILIO_ACCOUNT_SID,
        authToken: env.TWILIO_AUTH_TOKEN,
        phoneNumber: env.TWILIO_PHONE_NUMBER,
        enabled: !!(env.TWILIO_ACCOUNT_SID && env.TWILIO_AUTH_TOKEN)
      },
      analytics: {
        googleAnalyticsId: env.GOOGLE_ANALYTICS_ID
      },
      monitoring: {
        sentryDsn: env.SENTRY_DSN
      }
    },

    // Feature Flags
    features: {
      cache: env.ENABLE_CACHE,
      rateLimit: env.ENABLE_RATE_LIMITING,
      cors: env.ENABLE_CORS,
      compression: env.ENABLE_COMPRESSION,
      swagger: env.ENABLE_SWAGGER
    }
  };
};

/**
 * Print configuration summary (without sensitive data)
 */
const printConfigSummary = (config) => {
  console.log('📋 Configuration Summary:');
  console.log(`   Environment: ${config.nodeEnv}`);
  console.log(`   Port: ${config.port}`);
  console.log(`   Database: ${config.database.uri.replace(/\/\/.*@/, '//***:***@')}`);
  console.log(`   Redis: ${config.redis.enabled ? 'enabled' : 'disabled'}`);
  console.log(`   Rate Limiting: ${config.rateLimit.enabled ? 'enabled' : 'disabled'}`);
  console.log(`   CORS: ${config.security.cors.enabled ? 'enabled' : 'disabled'}`);
  console.log(`   Compression: ${config.features.compression ? 'enabled' : 'disabled'}`);
  console.log(`   Swagger: ${config.features.swagger ? 'enabled' : 'disabled'}`);
  console.log(`   Twilio SMS: ${config.services.twilio.enabled ? 'enabled' : 'disabled'}`);
  console.log(`   Sentry: ${config.services.monitoring.sentryDsn ? 'enabled' : 'disabled'}`);
};

// Export configuration
let config;
try {
  config = getConfig();
  if (config.isDevelopment) {
    printConfigSummary(config);
  }
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

module.exports = config;