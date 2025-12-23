const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Elixir Education API',
      version: '1.0.0',
      description: `
        API documentation for Elixir Education Group platform.
        
        This API provides endpoints for:
        - User authentication and authorization
        - Inquiry management (CRUD operations)
        - Admin dashboard statistics
        - File uploads
        
        ## Authentication
        Most endpoints require JWT authentication. Include the token in the Authorization header:
        \`Authorization: Bearer <token>\`
        
        ## Rate Limiting
        - General API: 100 requests per 15 minutes
        - Auth endpoints: 5 requests per 15 minutes
        - Inquiry submissions: 3 requests per minute
      `,
      contact: {
        name: 'Elixir Education Support',
        email: 'support@elixir-education.com',
        url: 'https://elixir-education.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server'
      },
      {
        url: 'https://api.elixir-education.com',
        description: 'Production server'
      }
    ],
    tags: [
      {
        name: 'Authentication',
        description: 'User authentication and authorization endpoints'
      },
      {
        name: 'Inquiries',
        description: 'Inquiry management endpoints'
      },
      {
        name: 'Admin',
        description: 'Admin dashboard and management endpoints'
      },
      {
        name: 'Upload',
        description: 'File upload endpoints'
      },
      {
        name: 'Health',
        description: 'Health check endpoints'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'User ID',
              example: '507f1f77bcf86cd799439011'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email address',
              example: 'admin@elixir.com'
            },
            role: {
              type: 'string',
              enum: ['admin', 'user'],
              description: 'User role',
              example: 'admin'
            },
            name: {
              type: 'string',
              description: 'User full name',
              example: 'Admin User'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Account creation timestamp'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp'
            }
          }
        },
        Inquiry: {
          type: 'object',
          required: ['name', 'phone', 'brand', 'course'],
          properties: {
            _id: {
              type: 'string',
              description: 'Inquiry ID',
              example: '507f1f77bcf86cd799439011'
            },
            name: {
              type: 'string',
              description: 'Student name',
              example: 'John Doe',
              minLength: 2,
              maxLength: 100
            },
            phone: {
              type: 'string',
              description: 'Contact phone number',
              example: '+91-9876543210',
              pattern: '^[+]?[0-9\\-\\s]+$'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email address (optional)',
              example: 'john@example.com'
            },
            brand: {
              type: 'string',
              enum: ['institute', 'school'],
              description: 'Brand/division',
              example: 'institute'
            },
            course: {
              type: 'string',
              enum: ['jee', 'neet', 'foundation', 'cbse', 'ib', 'igcse'],
              description: 'Course of interest',
              example: 'jee'
            },
            status: {
              type: 'string',
              enum: ['new', 'contacted', 'interested', 'enrolled', 'not_interested', 'invalid'],
              description: 'Inquiry status',
              default: 'new',
              example: 'new'
            },
            message: {
              type: 'string',
              description: 'Additional message',
              example: 'Interested in JEE coaching for 2025',
              maxLength: 1000
            },
            requestCallback: {
              type: 'boolean',
              description: 'Whether callback is requested',
              default: false
            },
            preferredTime: {
              type: 'string',
              description: 'Preferred callback time',
              example: 'Morning (9 AM - 12 PM)'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Inquiry submission timestamp'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp'
            }
          }
        },
        InquiryInput: {
          type: 'object',
          required: ['name', 'phone', 'brand', 'course'],
          properties: {
            name: {
              type: 'string',
              description: 'Student name',
              example: 'John Doe'
            },
            phone: {
              type: 'string',
              description: 'Contact phone number',
              example: '+91-9876543210'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email address',
              example: 'john@example.com'
            },
            brand: {
              type: 'string',
              enum: ['institute', 'school'],
              description: 'Brand/division'
            },
            course: {
              type: 'string',
              enum: ['jee', 'neet', 'foundation', 'cbse', 'ib', 'igcse'],
              description: 'Course of interest'
            },
            message: {
              type: 'string',
              description: 'Additional message'
            },
            requestCallback: {
              type: 'boolean',
              description: 'Request callback'
            },
            preferredTime: {
              type: 'string',
              description: 'Preferred callback time'
            }
          }
        },
        DashboardStats: {
          type: 'object',
          properties: {
            totalInquiries: {
              type: 'integer',
              description: 'Total number of inquiries',
              example: 150
            },
            newInquiries: {
              type: 'integer',
              description: 'Number of new inquiries',
              example: 25
            },
            contactedInquiries: {
              type: 'integer',
              description: 'Number of contacted inquiries',
              example: 45
            },
            enrolledStudents: {
              type: 'integer',
              description: 'Number of enrolled students',
              example: 80
            },
            conversionRate: {
              type: 'number',
              format: 'float',
              description: 'Conversion rate percentage',
              example: 53.3
            },
            recentInquiries: {
              type: 'array',
              items: {
                $ref: '#/components/schemas/Inquiry'
              },
              description: 'Recent inquiries list'
            }
          }
        },
        LoginInput: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              description: 'User email',
              example: 'admin@elixir.com'
            },
            password: {
              type: 'string',
              format: 'password',
              description: 'User password',
              example: 'admin123'
            }
          }
        },
        AuthResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            data: {
              type: 'object',
              properties: {
                user: {
                  $ref: '#/components/schemas/User'
                },
                token: {
                  type: 'string',
                  description: 'JWT token',
                  example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
                }
              }
            }
          }
        },
        PaginatedResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            data: {
              type: 'array',
              items: {
                $ref: '#/components/schemas/Inquiry'
              }
            },
            totalCount: {
              type: 'integer',
              example: 150
            },
            totalPages: {
              type: 'integer',
              example: 8
            },
            currentPage: {
              type: 'integer',
              example: 1
            },
            hasNextPage: {
              type: 'boolean',
              example: true
            },
            hasPrevPage: {
              type: 'boolean',
              example: false
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            error: {
              type: 'string',
              description: 'Error message',
              example: 'Invalid credentials'
            },
            details: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  field: {
                    type: 'string'
                  },
                  message: {
                    type: 'string'
                  }
                }
              },
              description: 'Validation error details'
            }
          }
        },
        HealthCheck: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              example: 'OK'
            },
            timestamp: {
              type: 'string',
              format: 'date-time'
            },
            environment: {
              type: 'string',
              example: 'development'
            },
            uptime: {
              type: 'number',
              description: 'Server uptime in seconds'
            },
            database: {
              type: 'object',
              properties: {
                status: {
                  type: 'string',
                  example: 'connected'
                }
              }
            },
            cache: {
              type: 'object',
              properties: {
                connected: {
                  type: 'boolean'
                }
              }
            }
          }
        }
      },
      responses: {
        UnauthorizedError: {
          description: 'Access token is missing or invalid',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error'
              },
              example: {
                success: false,
                error: 'Unauthorized - Invalid or expired token'
              }
            }
          }
        },
        NotFoundError: {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error'
              },
              example: {
                success: false,
                error: 'Resource not found'
              }
            }
          }
        },
        ValidationError: {
          description: 'Validation error',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error'
              },
              example: {
                success: false,
                error: 'Validation error',
                details: [
                  { field: 'email', message: 'Invalid email format' }
                ]
              }
            }
          }
        },
        RateLimitError: {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error'
              },
              example: {
                success: false,
                error: 'Too many requests, please try again later',
                retryAfter: 900
              }
            }
          }
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: [
    './src/routes/*.js',
    './src/controllers/*.js'
  ]
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

const setupSwagger = (app) => {
  // Swagger UI options
  const swaggerUiOptions = {
    explorer: true,
    customCss: `
      .swagger-ui .topbar { display: none }
      .swagger-ui .info { margin: 20px 0 }
      .swagger-ui .info .title { color: #0a192f }
    `,
    customSiteTitle: 'Elixir Education API Docs',
    customfavIcon: '/favicon.ico'
  };

  // Serve Swagger UI
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));

  // Serve raw OpenAPI spec
  app.get('/api-docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });

  console.log('📚 API Documentation available at /api-docs');
};

module.exports = { setupSwagger, swaggerSpec };