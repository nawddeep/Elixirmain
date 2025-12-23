import { http, HttpResponse } from 'msw'

const API_URL = 'http://localhost:5000/api'

// Mock data
const mockUser = {
  _id: '1',
  email: 'admin@elixir.com',
  role: 'admin',
  name: 'Admin User',
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
}

const mockInquiries = [
  {
    _id: '1',
    name: 'John Doe',
    phone: '+91-9876543210',
    email: 'john@example.com',
    brand: 'institute',
    course: 'jee',
    status: 'new',
    message: 'Interested in JEE coaching',
    createdAt: '2024-12-20T10:00:00.000Z',
    updatedAt: '2024-12-20T10:00:00.000Z',
  },
  {
    _id: '2',
    name: 'Jane Smith',
    phone: '+91-9876543211',
    email: 'jane@example.com',
    brand: 'school',
    course: 'cbse',
    status: 'contacted',
    message: 'Looking for CBSE admission',
    createdAt: '2024-12-19T10:00:00.000Z',
    updatedAt: '2024-12-19T10:00:00.000Z',
  },
]

const mockDashboardStats = {
  totalInquiries: 150,
  newInquiries: 25,
  contactedInquiries: 45,
  enrolledStudents: 80,
  conversionRate: 53.3,
  recentInquiries: mockInquiries.slice(0, 5),
}

export const handlers = [
  // Auth handlers
  http.post(`${API_URL}/auth/login`, async ({ request }) => {
    const body = await request.json() as { email: string; password: string }
    
    if (body.email === 'admin@elixir.com' && body.password === 'admin123') {
      return HttpResponse.json({
        success: true,
        data: {
          user: mockUser,
          token: 'mock-jwt-token-12345',
        },
      })
    }
    
    return HttpResponse.json(
      { success: false, error: 'Invalid credentials' },
      { status: 401 }
    )
  }),

  http.get(`${API_URL}/auth/me`, ({ request }) => {
    const authHeader = request.headers.get('Authorization')
    
    if (authHeader?.includes('mock-jwt-token')) {
      return HttpResponse.json({
        success: true,
        data: mockUser,
      })
    }
    
    return HttpResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    )
  }),

  http.post(`${API_URL}/auth/logout`, () => {
    return HttpResponse.json({ success: true })
  }),

  // Inquiry handlers
  http.get(`${API_URL}/inquiries`, ({ request }) => {
    const url = new URL(request.url)
    const page = parseInt(url.searchParams.get('page') || '1')
    const limit = parseInt(url.searchParams.get('limit') || '20')
    const status = url.searchParams.get('status')
    const brand = url.searchParams.get('brand')

    let filteredInquiries = [...mockInquiries]

    if (status) {
      filteredInquiries = filteredInquiries.filter(i => i.status === status)
    }
    if (brand) {
      filteredInquiries = filteredInquiries.filter(i => i.brand === brand)
    }

    const totalCount = filteredInquiries.length
    const totalPages = Math.ceil(totalCount / limit)
    const startIndex = (page - 1) * limit
    const paginatedData = filteredInquiries.slice(startIndex, startIndex + limit)

    return HttpResponse.json({
      success: true,
      data: paginatedData,
      totalCount,
      totalPages,
      currentPage: page,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    })
  }),

  http.post(`${API_URL}/inquiries`, async ({ request }) => {
    const body = await request.json() as Record<string, unknown>
    
    const newInquiry = {
      _id: Date.now().toString(),
      ...body,
      status: 'new',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    return HttpResponse.json({
      success: true,
      data: newInquiry,
      message: 'Inquiry submitted successfully',
    }, { status: 201 })
  }),

  http.get(`${API_URL}/inquiries/:id`, ({ params }) => {
    const inquiry = mockInquiries.find(i => i._id === params.id)
    
    if (inquiry) {
      return HttpResponse.json({
        success: true,
        data: inquiry,
      })
    }
    
    return HttpResponse.json(
      { success: false, error: 'Inquiry not found' },
      { status: 404 }
    )
  }),

  http.patch(`${API_URL}/inquiries/:id`, async ({ params, request }) => {
    const body = await request.json() as Record<string, unknown>
    const inquiry = mockInquiries.find(i => i._id === params.id)
    
    if (inquiry) {
      const updatedInquiry = {
        ...inquiry,
        ...body,
        updatedAt: new Date().toISOString(),
      }
      
      return HttpResponse.json({
        success: true,
        data: updatedInquiry,
      })
    }
    
    return HttpResponse.json(
      { success: false, error: 'Inquiry not found' },
      { status: 404 }
    )
  }),

  http.delete(`${API_URL}/inquiries/:id`, ({ params }) => {
    const inquiry = mockInquiries.find(i => i._id === params.id)
    
    if (inquiry) {
      return HttpResponse.json({
        success: true,
        message: 'Inquiry deleted successfully',
      })
    }
    
    return HttpResponse.json(
      { success: false, error: 'Inquiry not found' },
      { status: 404 }
    )
  }),

  // Dashboard handlers
  http.get(`${API_URL}/admin/dashboard/stats`, () => {
    return HttpResponse.json({
      success: true,
      data: mockDashboardStats,
    })
  }),

  // Export handler
  http.get(`${API_URL}/admin/inquiries/export`, () => {
    const csvContent = 'name,phone,email,brand,course,status\nJohn Doe,+91-9876543210,john@example.com,institute,jee,new'
    
    return new HttpResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename=inquiries.csv',
      },
    })
  }),

  // Health check
  http.get(`${API_URL.replace('/api', '')}/health`, () => {
    return HttpResponse.json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      environment: 'test',
    })
  }),
]

// Error handlers for testing error scenarios
export const errorHandlers = {
  serverError: http.get(`${API_URL}/inquiries`, () => {
    return HttpResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }),

  networkError: http.get(`${API_URL}/inquiries`, () => {
    return HttpResponse.error()
  }),

  unauthorized: http.get(`${API_URL}/admin/dashboard/stats`, () => {
    return HttpResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    )
  }),

  rateLimited: http.post(`${API_URL}/inquiries`, () => {
    return HttpResponse.json(
      { success: false, error: 'Too many requests' },
      { status: 429 }
    )
  }),
}